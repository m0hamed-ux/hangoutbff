import { styles } from "@/const/style";
import { useAlert } from "@/context/AlertContext";
import { saveUserInterests } from "@/lib/supabase/mutations/profile";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { ArrowRight, Check } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const ALL_INTERESTS = [
  { label: "Sports", emoji: "⚽" },
  { label: "Music", emoji: "🎵" },
  { label: "Art", emoji: "🎨" },
  { label: "Technology", emoji: "💻" },
  { label: "Travel", emoji: "✈️" },
  { label: "Food", emoji: "🍴" },
  { label: "Gaming", emoji: "🎮" },
  { label: "Photography", emoji: "📷" },
  { label: "Fitness", emoji: "💪" },
  { label: "Reading", emoji: "📚" },
  { label: "Movies", emoji: "🎬" },
  { label: "Outdoors", emoji: "🌿" },
  { label: "Cooking", emoji: "👨‍🍳" },
  { label: "Dancing", emoji: "💃" },
  { label: "Yoga", emoji: "🧘" },
  { label: "Board Games", emoji: "🎲" },
  { label: "Volunteering", emoji: "🤝" },
  { label: "Coffee", emoji: "☕" },
];

export default function SelectInterests() {
  const router = useRouter();
  const { user } = useUser();
  const { showAlert } = useAlert();
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleInterest = (interest: string) => {
    setSelected((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest],
    );
  };

  const onContinue = async () => {
    if (selected.length < 3) {
      showAlert(
        "Select Interests",
        "Please select at least 3 interests to continue.",
      );
      return;
    }
    setLoading(true);
    try {
      // Save interests to Supabase
      if (user?.id) {
        await saveUserInterests(user.id, selected);
      }

      // Mark as onboarded in Clerk metadata
      await user?.update({
        unsafeMetadata: {
          ...user.unsafeMetadata,
          interests: selected,
          onboarded: true,
        },
      });
      router.replace("/(tabs)");
    } catch (err) {
      showAlert("Error", "Failed to save interests. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { paddingHorizontal: 24 }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 24, paddingBottom: 100 }}
      >
        <Text style={[styles.mainTitle, { fontSize: 28, marginBottom: 4 }]}>
          Pick Your Interests
        </Text>
        <Text
          style={[
            styles.InterFontRegular,
            { fontSize: 15, color: "#666", marginBottom: 8 },
          ]}
        >
          Choose at least 3 to personalize your experience
        </Text>

        {/* Counter */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <View
            style={{
              backgroundColor: selected.length >= 3 ? "#007AFF" : "#e0e0e0",
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 12,
            }}
          >
            <Text
              style={[
                styles.InterFontSemiBold,
                {
                  fontSize: 13,
                  color: selected.length >= 3 ? "#fff" : "#666",
                },
              ]}
            >
              {selected.length} selected
            </Text>
          </View>
        </View>

        {/* Interests Grid */}
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          {ALL_INTERESTS.map((interest) => {
            const isSelected = selected.includes(interest.label);
            return (
              <TouchableOpacity
                key={interest.label}
                onPress={() => toggleInterest(interest.label)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                  paddingVertical: 10,
                  paddingHorizontal: 16,
                  borderRadius: 50,
                  borderWidth: 1.5,
                  borderColor: isSelected ? "#007AFF" : "#e0e0e0",
                  backgroundColor: isSelected ? "#E8F2FF" : "#fff",
                }}
              >
                <Text style={{ fontSize: 16 }}>{interest.emoji}</Text>
                <Text
                  style={[
                    styles.InterFontSemiBold,
                    {
                      fontSize: 14,
                      color: isSelected ? "#007AFF" : "#333",
                    },
                  ]}
                >
                  {interest.label}
                </Text>
                {isSelected && <Check size={16} color="#007AFF" />}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Floating Continue Button */}
      <View
        style={{
          position: "absolute",
          bottom: 24,
          left: 24,
          right: 24,
        }}
      >
        <TouchableOpacity
          style={[
            styles.button,
            {
              width: "100%",
              opacity: selected.length < 3 || loading ? 0.5 : 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            },
          ]}
          onPress={onContinue}
          disabled={selected.length < 3 || loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Text style={styles.buttonText}>Continue</Text>
              <ArrowRight size={18} color="#fff" />
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
