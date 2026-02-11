import { Message } from "@/const/types";
import { supabase } from "../supabase";

const getMessages = async (
  groupId: string,
  currentUserId: string,
): Promise<Message[]> => {
  const { data, error } = await supabase
    .from("messages")
    .select(
      `
      id, group_id, content, message_type, created_at,
      sender:sender_id (id, first_name, photo_url)
    `,
    )
    .eq("group_id", groupId)
    .eq("is_deleted", false)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Error fetching messages:", error);
    return [];
  }

  // Mark messages as read
  const unreadIds = (data ?? [])
    .filter((m: any) => m.sender?.id !== currentUserId)
    .map((m: any) => m.id);

  if (unreadIds.length > 0) {
    await supabase.from("message_read_status").upsert(
      unreadIds.map((messageId: string) => ({
        message_id: messageId,
        user_id: currentUserId,
      })),
      { onConflict: "message_id,user_id", ignoreDuplicates: true },
    );
  }

  return (data ?? []).map((m: any) => ({
    id: m.id,
    conversationId: m.group_id,
    text: m.content,
    sentBy:
      m.sender?.id === currentUserId ? "You" : (m.sender?.first_name ?? ""),
    avatarUrl: m.sender?.photo_url ?? "",
    time: new Date(m.created_at).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
    isMe: m.sender?.id === currentUserId,
  }));
};

export default getMessages;

/** Mark all unread messages in a group as read for the given user. */
export async function markMessagesAsRead(groupId: string, userId: string) {
  // Get all message IDs from the group that the user hasn't read yet
  const { data: messages } = await supabase
    .from("messages")
    .select("id, sender_id")
    .eq("group_id", groupId)
    .eq("is_deleted", false)
    .neq("sender_id", userId);

  if (!messages?.length) return;

  const messageIds = messages.map((m) => m.id);

  // Check which ones are already read
  const { data: alreadyRead } = await supabase
    .from("message_read_status")
    .select("message_id")
    .eq("user_id", userId)
    .in("message_id", messageIds);

  const readSet = new Set(alreadyRead?.map((r) => r.message_id) ?? []);
  const unreadIds = messageIds.filter((id) => !readSet.has(id));

  if (unreadIds.length === 0) return;

  await supabase.from("message_read_status").upsert(
    unreadIds.map((messageId) => ({
      message_id: messageId,
      user_id: userId,
    })),
    { onConflict: "message_id,user_id", ignoreDuplicates: true },
  );
}
