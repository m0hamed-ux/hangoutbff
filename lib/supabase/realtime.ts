import { supabase } from "./supabase";

/**
 * Subscribe to new messages in a specific group conversation.
 * Returns the channel so the caller can clean up with supabase.removeChannel().
 */
export function subscribeToGroupMessages(
    groupId: string,
    onNewMessage: (payload: any) => void,
) {
    const channel = supabase
        .channel(`conversation-${groupId}`)
        .on(
            "postgres_changes",
            {
                event: "INSERT",
                schema: "public",
                table: "messages",
                filter: `group_id=eq.${groupId}`,
            },
            onNewMessage,
        )
        .subscribe();

    return channel;
}

/**
 * Subscribe to all new messages (for the chat list screen).
 * Returns the channel so the caller can clean up with supabase.removeChannel().
 */
export function subscribeToAllMessages(onNewMessage: () => void) {
    const channel = supabase
        .channel("chat-list-realtime")
        .on(
            "postgres_changes",
            { event: "INSERT", schema: "public", table: "messages" },
            onNewMessage,
        )
        .subscribe();

    return channel;
}

/**
 * Remove a realtime channel subscription.
 */
export function removeChannel(channel: ReturnType<typeof supabase.channel>) {
    supabase.removeChannel(channel);
}
