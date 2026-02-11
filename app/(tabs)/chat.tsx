import { styles } from "@/const/style";
import { Conversation } from "@/const/types";
import getConversations from "@/lib/supabase/queries/getCoversations";
import { removeChannel, subscribeToAllMessages } from "@/lib/supabase/realtime";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { Users } from "lucide-react-native";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const router = useRouter();
  const { user } = useUser();
  const [searchQuery, setSearchQuery] = useState("");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchConversations = useCallback(async () => {
    if (!user?.id) return;
    const data = await getConversations(user.id);
    setConversations(data);
    setLoading(false);
  }, [user?.id]);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  // Real-time: refresh conversation list when new messages arrive
  useEffect(() => {
    if (!user?.id) return;

    const channel = subscribeToAllMessages(() => {
      // Re-fetch conversations when any new message arrives
      fetchConversations();
    });

    return () => {
      removeChannel(channel);
    };
  }, [user?.id, fetchConversations]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchConversations();
    setRefreshing(false);
  }, [fetchConversations]);

  const filtered = conversations.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const unreadCount = conversations.filter((c) => !c.isRead).length;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#007AFF"]} tintColor="#007AFF" />
      }
    >
      <View style={[styles.fullWidthContainer, styles.bottomBorder]}>
        <Text style={[styles.mainTitle, { flex: 1 }]}>Messages</Text>
        {unreadCount > 0 && (
          <View
            style={{
              backgroundColor: "#007AFF",
              borderRadius: 12,
              paddingHorizontal: 8,
              paddingVertical: 2,
              minWidth: 24,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: 12,
                fontFamily: "Inter_600SemiBold",
              }}
            >
              {unreadCount}
            </Text>
          </View>
        )}
      </View>
      <View
        style={[
          styles.fullWidthContainer,
          { flexDirection: "column", alignItems: "flex-start" },
        ]}
      >
        <TextInput
          style={styles.input}
          placeholder="Search for chats"
          placeholderTextColor={"#999"}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      <View
        style={[
          styles.fullWidthContainer,
          { flexDirection: "column", alignItems: "flex-start" },
        ]}
      >
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#007AFF"
            style={{ marginTop: 24, alignSelf: "center" }}
          />
        ) : filtered.length === 0 ? (
          <Text
            style={[styles.infoText, { alignSelf: "center", marginTop: 24 }]}
          >
            No conversations found
          </Text>
        ) : (
          filtered.map((conversation) => (
            <TouchableOpacity
              key={conversation.id}
              onPress={() =>
                router.push({
                  pathname: "/conversation/[id]",
                  params: {
                    id: conversation.id,
                    name: conversation.name,
                    avatarUrl: conversation.avatarUrl,
                    members: String(conversation.members),
                  },
                })
              }
              style={{
                width: "100%",
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 12,
                borderBottomWidth: 1,
                borderBottomColor: "#e0e0e0",
              }}
              activeOpacity={0.7}
            >
              <View style={{ position: "relative" }}>
                <Image
                  source={{ uri: conversation.avatarUrl }}
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 26,
                    marginRight: 12,
                    backgroundColor: "#e0e0e0",
                  }}
                />
                {!conversation.isRead && (
                  <View
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 10,
                      width: 12,
                      height: 12,
                      borderRadius: 6,
                      backgroundColor: "#007AFF",
                      borderWidth: 2,
                      borderColor: "#fff",
                    }}
                  />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 2,
                  }}
                >
                  <TouchableOpacity
                    onPress={(e) => {
                      e.stopPropagation();
                      router.push({
                        pathname: "/hangout/[id]",
                        params: { id: conversation.id },
                      });
                    }}
                    activeOpacity={0.6}
                    style={{ flex: 1, marginRight: 8 }}
                  >
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#000",
                        fontFamily: conversation.isRead
                          ? "Inter_400Regular"
                          : "Inter_600SemiBold",
                      }}
                      numberOfLines={1}
                    >
                      {conversation.name}
                    </Text>
                  </TouchableOpacity>
                  <Text
                    style={{
                      fontSize: 12,
                      color: conversation.isRead ? "#666" : "#007AFF",
                      fontFamily: conversation.isRead
                        ? "Inter_400Regular"
                        : "Inter_600SemiBold",
                    }}
                  >
                    {conversation.time}
                  </Text>
                </View>
                <Text
                  style={{
                    fontSize: 13,
                    color: conversation.isRead ? "#666" : "#000",
                    fontFamily: conversation.isRead
                      ? "Inter_400Regular"
                      : "Inter_600SemiBold",
                    marginBottom: 4,
                  }}
                  numberOfLines={1}
                >
                  {conversation.sentBy === "You"
                    ? "You: "
                    : `${conversation.sentBy}: `}
                  {conversation.lastMessage}
                </Text>
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
                >
                  <Users size={12} color="#999" />
                  <Text
                    style={{
                      fontSize: 11,
                      color: "#999",
                      fontFamily: "Inter_400Regular",
                    }}
                  >
                    {conversation.members} members
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>
    </ScrollView>
  );
}
