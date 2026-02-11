import { supabase } from "../supabase";

/** Upload a hangout cover image to Supabase Storage and return the public URL. */
export async function uploadHangoutImage(uri: string): Promise<string | null> {
  try {
    const fileName = `hangout_${Date.now()}.jpg`;

    // Fetch the image as a blob
    const response = await fetch(uri);
    const blob = await response.blob();

    // Convert blob to ArrayBuffer for Supabase upload
    const arrayBuffer = await new Response(blob).arrayBuffer();

    const { error } = await supabase.storage
      .from("hangout-images")
      .upload(fileName, arrayBuffer, {
        contentType: "image/jpeg",
        upsert: false,
      });

    if (error) {
      console.error("uploadHangoutImage error:", error);
      return null;
    }

    const { data: publicUrlData } = supabase.storage
      .from("hangout-images")
      .getPublicUrl(fileName);

    return publicUrlData.publicUrl;
  } catch (err) {
    console.error("uploadHangoutImage exception:", err);
    return null;
  }
}

export interface CreateHangoutParams {
  hostId: string;
  title: string;
  description: string;
  activityType: string;
  locationName: string;
  locationLat: number;
  locationLng: number;
  scheduledAt: string; // ISO string
  maxParticipants: number;
  imageUrl?: string;
  interestNames: string[];
}

/**
 * Create a hangout group.
 * DB triggers automatically handle:
 * - Creating host membership (trigger_create_host_membership)
 * - Incrementing current_participants (trigger_update_group_participant_count)
 * - Incrementing groups_created_count on profile (trigger_update_user_group_counts)
 */
export async function createHangout(params: CreateHangoutParams) {
  // 1. Insert group (triggers handle host membership + counts)
  const { data: group, error: groupErr } = await supabase
    .from("groups")
    .insert({
      host_id: params.hostId,
      title: params.title,
      description: params.description,
      activity_type: params.activityType,
      location_name: params.locationName,
      location_lat: params.locationLat,
      location_lng: params.locationLng,
      scheduled_at: params.scheduledAt,
      max_participants: params.maxParticipants,
      current_participants: 0,
      image_url: params.imageUrl ?? null,
      status: "active",
    })
    .select("id")
    .single();

  if (groupErr || !group) {
    console.error("createHangout error:", groupErr);
    return null;
  }

  // 2. Link interests
  if (params.interestNames.length > 0) {
    const { data: interests } = await supabase
      .from("interests")
      .select("id")
      .in("category_name", params.interestNames);

    if (interests?.length) {
      await supabase.from("group_interests").insert(
        interests.map((i) => ({
          group_id: group.id,
          interest_id: i.id,
        })),
      );
    }
  }

  return group.id as string;
}

/**
 * Join an existing hangout group.
 * DB triggers automatically handle:
 * - Incrementing current_participants (trigger_update_group_participant_count)
 * - Setting group status to 'full' when at capacity
 * - Incrementing groups_joined_count on profile (trigger_update_user_group_counts)
 */
export async function joinHangout(groupId: string, userId: string) {
  // Check if already a member
  const { data: existing } = await supabase
    .from("group_members")
    .select("id, status")
    .eq("group_id", groupId)
    .eq("user_id", userId)
    .maybeSingle();

  if (existing && existing.status === "joined") {
    return { success: true, alreadyJoined: true };
  }

  // Check capacity
  const { data: group } = await supabase
    .from("groups")
    .select("current_participants, max_participants")
    .eq("id", groupId)
    .single();

  if (!group) return { success: false, error: "Group not found" };
  if (group.current_participants >= group.max_participants) {
    return { success: false, error: "Group is full" };
  }

  if (existing) {
    // Re-join (previously left)
    await supabase
      .from("group_members")
      .update({
        status: "joined",
        left_at: null,
        joined_at: new Date().toISOString(),
      })
      .eq("id", existing.id);
  } else {
    // New member
    const { error } = await supabase.from("group_members").insert({
      group_id: groupId,
      user_id: userId,
      role: "member",
      status: "joined",
    });
    if (error) return { success: false, error: error.message };
  }

  return { success: true, alreadyJoined: false };
}

/**
 * Leave a hangout group.
 * DB triggers automatically handle:
 * - Decrementing current_participants (trigger_update_group_participant_count)
 * - Setting group status back to 'active' if was 'full'
 * - Decrementing groups_joined_count on profile (trigger_update_user_group_counts)
 */
export async function leaveHangout(groupId: string, userId: string) {
  const { error } = await supabase
    .from("group_members")
    .update({ status: "left", left_at: new Date().toISOString() })
    .eq("group_id", groupId)
    .eq("user_id", userId);

  if (error) return { success: false, error: error.message };

  return { success: true };
}

/** Check if a user has joined a group */
export async function checkMembership(groupId: string, userId: string) {
  const { data } = await supabase
    .from("group_members")
    .select("id")
    .eq("group_id", groupId)
    .eq("user_id", userId)
    .eq("status", "joined")
    .maybeSingle();

  return !!data;
}

/** Delete a hangout (host only). Cascades handled by DB. */
export async function deleteHangout(groupId: string, hostId: string) {
  // Verify the caller is the host
  const { data: group } = await supabase
    .from("groups")
    .select("host_id")
    .eq("id", groupId)
    .single();

  if (!group || group.host_id !== hostId) {
    return { success: false, error: "Only the host can delete this hangout" };
  }

  // Delete related data first (order matters for FK constraints)
  await supabase.from("messages").delete().eq("group_id", groupId);
  await supabase.from("message_read_status").delete().in(
    "message_id",
    (await supabase.from("messages").select("id").eq("group_id", groupId)).data?.map((m: any) => m.id) ?? [],
  );
  await supabase.from("group_interests").delete().eq("group_id", groupId);
  await supabase.from("group_members").delete().eq("group_id", groupId);
  await supabase.from("group_ratings").delete().eq("group_id", groupId);
  await supabase.from("notifications").delete().eq("related_group_id", groupId);
  await supabase.from("reports").delete().eq("reported_group_id", groupId);

  const { error } = await supabase.from("groups").delete().eq("id", groupId);

  if (error) return { success: false, error: error.message };
  return { success: true };
}

/** Remove a member from a hangout (host only). */
export async function removeMember(
  groupId: string,
  targetUserId: string,
  hostId: string,
) {
  // Verify the caller is the host
  const { data: group } = await supabase
    .from("groups")
    .select("host_id")
    .eq("id", groupId)
    .single();

  if (!group || group.host_id !== hostId) {
    return { success: false, error: "Only the host can remove members" };
  }

  if (targetUserId === hostId) {
    return { success: false, error: "Cannot remove yourself as host" };
  }

  const { error } = await supabase
    .from("group_members")
    .update({ status: "removed", left_at: new Date().toISOString() })
    .eq("group_id", groupId)
    .eq("user_id", targetUserId);

  if (error) return { success: false, error: error.message };
  return { success: true };
}

/** Update a hangout's details (host only). */
export async function updateHangout(
  groupId: string,
  hostId: string,
  updates: {
    title?: string;
    description?: string;
    scheduledAt?: string;
    locationName?: string;
    maxParticipants?: number;
  },
) {
  const { data: group } = await supabase
    .from("groups")
    .select("host_id")
    .eq("id", groupId)
    .single();

  if (!group || group.host_id !== hostId) {
    return { success: false, error: "Only the host can edit this hangout" };
  }

  const updatePayload: any = {};
  if (updates.title) updatePayload.title = updates.title;
  if (updates.description !== undefined)
    updatePayload.description = updates.description;
  if (updates.scheduledAt) updatePayload.scheduled_at = updates.scheduledAt;
  if (updates.locationName) updatePayload.location_name = updates.locationName;
  if (updates.maxParticipants)
    updatePayload.max_participants = updates.maxParticipants;

  const { error } = await supabase
    .from("groups")
    .update(updatePayload)
    .eq("id", groupId);

  if (error) return { success: false, error: error.message };
  return { success: true };
}
