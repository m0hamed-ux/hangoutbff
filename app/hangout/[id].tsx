import { styles } from "@/const/style";
import { getHangoutById } from "@/lib/supabase/queries/getHangoutById";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
    ArrowLeft,
    Calendar,
    Clock,
    Heart,
    MapPin,
    MessageCircle,
    Share2,
    Users,
} from "lucide-react-native";
import { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function HangoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const hangout = getHangoutById(id);
  const [joined, setJoined] = useState(false);
  const [liked, setLiked] = useState(false);

  if (!hangout) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text style={styles.heading}>Hangout not found</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginTop: 16 }}
        >
          <Text style={styles.link}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView style={styles.container}>
        {/* Hero Image */}
        <View style={{ position: "relative" }}>
          <Image
            source={{ uri: hangout.imageUrl }}
            style={{ width: "100%", height: 260 }}
            resizeMode="cover"
          />
          {/* Back button overlay */}
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: "rgba(0,0,0,0.4)",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ArrowLeft size={20} color="#fff" />
          </TouchableOpacity>
          {/* Action buttons overlay */}
          <View
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              flexDirection: "row",
              gap: 8,
            }}
          >
            <TouchableOpacity
              onPress={() => setLiked(!liked)}
              activeOpacity={0.7}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: "rgba(0,0,0,0.4)",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Heart
                size={18}
                color={liked ? "#FF3B30" : "#fff"}
                fill={liked ? "#FF3B30" : "none"}
              />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.7}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: "rgba(0,0,0,0.4)",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Share2 size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={{ padding: 16 }}>
          {/* Title */}
          <Text
            style={{
              fontSize: 24,
              fontFamily: "Inter_600SemiBold",
              color: "#000",
              marginBottom: 12,
            }}
          >
            {hangout.title}
          </Text>

          {/* Info rows */}
          <View style={{ gap: 10, marginBottom: 16 }}>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: "#EBF3FF",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Calendar size={18} color="#007AFF" />
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "Inter_600SemiBold",
                    color: "#000",
                  }}
                >
                  {hangout.time}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: "Inter_400Regular",
                    color: "#666",
                  }}
                >
                  Add to calendar
                </Text>
              </View>
            </View>

            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: "#EBF3FF",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <MapPin size={18} color="#007AFF" />
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "Inter_600SemiBold",
                    color: "#000",
                  }}
                >
                  {hangout.location}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: "Inter_400Regular",
                    color: "#666",
                  }}
                >
                  View on map
                </Text>
              </View>
            </View>

            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: "#EBF3FF",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Clock size={18} color="#007AFF" />
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "Inter_600SemiBold",
                    color: "#000",
                  }}
                >
                  ~2 hours
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: "Inter_400Regular",
                    color: "#666",
                  }}
                >
                  Estimated duration
                </Text>
              </View>
            </View>
          </View>

          {/* Divider */}
          <View
            style={{
              height: 1,
              backgroundColor: "#e0e0e0",
              marginVertical: 8,
            }}
          />

          {/* About */}
          <Text
            style={{
              fontSize: 18,
              fontFamily: "Inter_600SemiBold",
              color: "#000",
              marginBottom: 8,
              marginTop: 4,
            }}
          >
            About
          </Text>
          <Text
            style={{
              fontSize: 14,
              fontFamily: "Inter_400Regular",
              color: "#444",
              lineHeight: 22,
              marginBottom: 16,
            }}
          >
            Join us for an amazing {hangout.title.toLowerCase()} session!
            Whether you're a beginner or experienced, everyone is welcome. Come
            meet new people, have fun, and enjoy a great time together at{" "}
            {hangout.location}. Don't forget to bring water and a positive
            attitude!
          </Text>

          {/* Interests */}
          <Text
            style={{
              fontSize: 18,
              fontFamily: "Inter_600SemiBold",
              color: "#000",
              marginBottom: 10,
            }}
          >
            Interests
          </Text>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 20,
            }}
          >
            {hangout.interests.map((interest, index) => (
              <Text key={index} style={[styles.infoText, styles.tags]}>
                {interest}
              </Text>
            ))}
          </View>

          {/* Divider */}
          <View
            style={{
              height: 1,
              backgroundColor: "#e0e0e0",
              marginVertical: 8,
            }}
          />

          {/* Members going */}
          <Text
            style={{
              fontSize: 18,
              fontFamily: "Inter_600SemiBold",
              color: "#000",
              marginBottom: 12,
              marginTop: 4,
            }}
          >
            Who's Going
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
            >
              <Users size={16} color="#007AFF" />
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Inter_600SemiBold",
                  color: "#007AFF",
                }}
              >
                {joined ? hangout.members + 1 : hangout.members} going
              </Text>
            </View>
            <Text
              style={{
                fontSize: 12,
                fontFamily: "Inter_400Regular",
                color: "#666",
              }}
            >
              {10 - hangout.members} spots left
            </Text>
          </View>

          {/* Member avatars */}
          {hangout.mainMembers.map((member, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                marginBottom: 12,
                paddingVertical: 4,
              }}
            >
              <Image
                source={{ uri: member.avatarUrl }}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: "#e0e0e0",
                }}
              />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "Inter_600SemiBold",
                    color: "#000",
                  }}
                >
                  {member.name}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: "Inter_400Regular",
                    color: "#666",
                  }}
                >
                  Member
                </Text>
              </View>
              <TouchableOpacity>
                <MessageCircle size={18} color="#007AFF" />
              </TouchableOpacity>
            </View>
          ))}

          {hangout.members > hangout.mainMembers.length && (
            <TouchableOpacity style={{ marginBottom: 12 }}>
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: "Inter_600SemiBold",
                  color: "#007AFF",
                  textAlign: "center",
                }}
              >
                +{hangout.members - hangout.mainMembers.length} more people
              </Text>
            </TouchableOpacity>
          )}

          {/* Bottom spacer for button */}
          <View style={{ height: 80 }} />
        </View>
      </ScrollView>

      {/* Fixed bottom Join bar */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: "#fff",
          borderTopWidth: 1,
          borderTopColor: "#e0e0e0",
          paddingHorizontal: 16,
          paddingVertical: 12,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 12,
              fontFamily: "Inter_400Regular",
              color: "#666",
            }}
          >
            {joined ? "You're going!" : "Free to join"}
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontFamily: "Inter_600SemiBold",
              color: "#000",
            }}
          >
            {hangout.time}
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.button,
            {
              flex: 1,
              backgroundColor: joined ? "#e0e0e0" : "#007AFF",
            },
          ]}
          onPress={() => setJoined(!joined)}
          activeOpacity={0.8}
        >
          <Text
            style={[styles.buttonText, { color: joined ? "#666" : "#fff" }]}
          >
            {joined ? "Leave" : "Join Hangout"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
