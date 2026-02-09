import { styles } from "@/const/style";
import { useAuth, useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import {
    Calendar,
    ChevronRight,
    Heart,
    LogOut,
    MapPin,
    Settings,
    Shield,
    Star,
    User,
} from "lucide-react-native";
import {
    Alert,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Profile() {
  const { user } = useUser();
  const { signOut } = useAuth();
  const router = useRouter();

  const interests = (user?.unsafeMetadata?.interests as string[]) || [];
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "";

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          await signOut();
          router.replace("/(auth)/get-started");
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View
        style={[
          styles.fullWidthContainer,
          styles.bottomBorder,
          { justifyContent: "space-between" },
        ]}
      >
        <Text style={styles.mainTitle}>Profile</Text>
        <TouchableOpacity>
          <Settings size={22} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* User Info Card */}
      <View
        style={[
          styles.fullWidthContainer,
          {
            flexDirection: "column",
            alignItems: "center",
            paddingVertical: 24,
          },
        ]}
      >
        {user?.imageUrl ? (
          <Image
            source={{ uri: user.imageUrl }}
            style={{
              width: 88,
              height: 88,
              borderRadius: 44,
              marginBottom: 12,
              borderWidth: 3,
              borderColor: "#007AFF",
            }}
          />
        ) : (
          <View
            style={{
              width: 88,
              height: 88,
              borderRadius: 44,
              backgroundColor: "#E8F2FF",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 12,
              borderWidth: 3,
              borderColor: "#007AFF",
            }}
          >
            <User size={40} color="#007AFF" />
          </View>
        )}
        <Text style={[styles.heading, { fontSize: 22, marginBottom: 4 }]}>
          {user?.fullName || "User"}
        </Text>
        <Text
          style={[styles.InterFontRegular, { fontSize: 14, color: "#666" }]}
        >
          {user?.primaryEmailAddress?.emailAddress || ""}
        </Text>
        {joinedDate ? (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
              marginTop: 6,
            }}
          >
            <Calendar size={14} color="#999" />
            <Text
              style={[styles.InterFontRegular, { fontSize: 12, color: "#999" }]}
            >
              Joined {joinedDate}
            </Text>
          </View>
        ) : null}
      </View>

      {/* Stats */}
      <View style={[styles.fullWidthContainer, { paddingHorizontal: 16 }]}>
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Hangouts</Text>
          </View>
          <View style={{ width: 1, height: 30, backgroundColor: "#e0e0e0" }} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Friends</Text>
          </View>
          <View style={{ width: 1, height: 30, backgroundColor: "#e0e0e0" }} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Reviews</Text>
          </View>
        </View>
      </View>

      {/* Interests */}
      {interests.length > 0 && (
        <View
          style={[
            styles.fullWidthContainer,
            { flexDirection: "column", alignItems: "flex-start" },
          ]}
        >
          <View style={styles.sectionHeader}>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
            >
              <Heart size={18} color="#007AFF" />
              <Text style={styles.heading}>Interests</Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 8,
              marginTop: 10,
            }}
          >
            {interests.map((interest: string) => (
              <Text key={interest} style={styles.tags}>
                {interest}
              </Text>
            ))}
          </View>
        </View>
      )}

      {/* Menu Items */}
      <View
        style={[
          styles.fullWidthContainer,
          {
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 4,
            marginTop: 8,
          },
        ]}
      >
        <TouchableOpacity
          style={{
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 14,
            borderBottomWidth: 1,
            borderBottomColor: "#f0f0f0",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: "#E8F2FF",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <MapPin size={18} color="#007AFF" />
            </View>
            <Text
              style={[
                styles.InterFontSemiBold,
                { fontSize: 15, color: "#333" },
              ]}
            >
              My Hangouts
            </Text>
          </View>
          <ChevronRight size={18} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 14,
            borderBottomWidth: 1,
            borderBottomColor: "#f0f0f0",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: "#E8F2FF",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Star size={18} color="#007AFF" />
            </View>
            <Text
              style={[
                styles.InterFontSemiBold,
                { fontSize: 15, color: "#333" },
              ]}
            >
              Saved
            </Text>
          </View>
          <ChevronRight size={18} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 14,
            borderBottomWidth: 1,
            borderBottomColor: "#f0f0f0",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: "#E8F2FF",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Shield size={18} color="#007AFF" />
            </View>
            <Text
              style={[
                styles.InterFontSemiBold,
                { fontSize: 15, color: "#333" },
              ]}
            >
              Privacy & Security
            </Text>
          </View>
          <ChevronRight size={18} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* Sign Out */}
      <View
        style={[styles.fullWidthContainer, { marginTop: 8, marginBottom: 32 }]}
      >
        <TouchableOpacity
          style={{
            width: "100%",
            paddingVertical: 14,
            paddingHorizontal: 16,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#FF3B30",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
          onPress={handleSignOut}
        >
          <LogOut size={18} color="#FF3B30" />
          <Text
            style={[
              styles.InterFontSemiBold,
              { fontSize: 14, color: "#FF3B30" },
            ]}
          >
            Sign Out
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}
