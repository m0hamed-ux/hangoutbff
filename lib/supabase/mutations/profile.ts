import { supabase } from "../supabase";

/** Upsert a profile row for the Clerk user. Call on sign-up & sign-in. */
export async function upsertProfile(params: {
  id: string;
  firstName: string;
  photoUrl?: string;
}) {
  const { error } = await supabase.from("profiles").upsert(
    {
      id: params.id,
      first_name: params.firstName,
      photo_url: params.photoUrl ?? null,
    },
    { onConflict: "id" },
  );

  if (error) console.error("upsertProfile error:", error);
  return !error;
}

/** Save user interests (delete old + insert new) */
export async function saveUserInterests(
  userId: string,
  interestNames: string[],
) {
  // Delete existing
  await supabase.from("user_interests").delete().eq("user_id", userId);

  if (interestNames.length === 0) return true;

  // Look up interest IDs
  const { data: interests } = await supabase
    .from("interests")
    .select("id, category_name")
    .in("category_name", interestNames);

  if (!interests?.length) {
    console.error("No matching interests found");
    return false;
  }

  const rows = interests.map((i) => ({
    user_id: userId,
    interest_id: i.id,
  }));

  const { error } = await supabase.from("user_interests").insert(rows);
  if (error) console.error("saveUserInterests error:", error);
  return !error;
}

/** Update profile details (bio, gender, city, country). Called during onboarding. */
export async function updateProfileDetails(params: {
  userId: string;
  bio: string;
  gender: string;
  city: string;
  country: string;
}) {
  const { error } = await supabase
    .from("profiles")
    .update({
      bio: params.bio,
      gender: params.gender,
      city: params.city,
      country: params.country,
    })
    .eq("id", params.userId);

  if (error) console.error("updateProfileDetails error:", error);
  return !error;
}

/** Update user's push notification token */
export async function updateNotificationToken(userId: string, token: string) {
  const { error } = await supabase
    .from("profiles")
    .update({ notification_token: token })
    .eq("id", userId);

  if (error) console.error("updateNotificationToken error:", error);
  return !error;
}

/** Update user's profile photo URL */
export async function updateProfilePhoto(userId: string, photoUrl: string) {
  const { error } = await supabase
    .from("profiles")
    .update({ photo_url: photoUrl })
    .eq("id", userId);

  if (error) console.error("updateProfilePhoto error:", error);
  return !error;
}
