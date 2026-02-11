import { supabase } from "../supabase";

/** Send a message to a group chat. Returns the new message or null. */
export async function sendMessage(params: {
  groupId: string;
  senderId: string;
  content: string;
  messageType?: string;
}) {
  const { data, error } = await supabase
    .from("messages")
    .insert({
      group_id: params.groupId,
      sender_id: params.senderId,
      content: params.content,
      message_type: params.messageType ?? "text",
    })
    .select(
      `
      id, group_id, content, message_type, created_at,
      sender:sender_id (id, first_name, photo_url)
    `,
    )
    .single();

  if (error) {
    console.error("sendMessage error:", error);
    return null;
  }

  return data;
}

/** Mark messages as read for a given user. */
export async function markAsRead(messageIds: string[], userId: string) {
  if (messageIds.length === 0) return;

  const rows = messageIds.map((messageId) => ({
    message_id: messageId,
    user_id: userId,
  }));

  const { error } = await supabase
    .from("message_read_status")
    .upsert(rows, { onConflict: "message_id,user_id", ignoreDuplicates: true });

  if (error) {
    console.error("markAsRead error:", error);
  }
}
