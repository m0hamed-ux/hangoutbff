import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
// import { useAuth } from '@clerk/clerk-expo';
import { HangoutBox } from "@/components/hangoutBox";
import { PersonCard } from "@/components/PersonCard";
import { PopularHangoutCard } from "@/components/PopularHangoutCard";
import { UpcomingHangoutCard } from "@/components/UpcomingHangoutCard";
import { styles } from "@/const/style";
import hangouts from "@/lib/supabase/queries/getHangouts";
import interests from "@/lib/supabase/queries/getInterests";
import popularHangouts from "@/lib/supabase/queries/getPopularHangouts";
import suggestedPeople from "@/lib/supabase/queries/getSuggestedPeople";
import upcomingHangouts from "@/lib/supabase/queries/getUpcomingHangouts";
import {
  Bell,
  CalendarDays,
  MapPin,
  Search,
  TrendingUp,
  Users,
} from "lucide-react-native";
import { useState } from "react";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeInterest, setActiveInterest] = useState<string | null>(null);

  const filteredHangouts = activeInterest
    ? hangouts.filter((h) => h.interests.includes(activeInterest))
    : hangouts;

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={[styles.fullWidthContainer, styles.bottomBorder]}>
        <Text style={[styles.mainTitle, { flex: 1 }]}>
          {getGreeting()}, Mohamed
        </Text>
        <TouchableOpacity>
          <Bell size={24} color={styles.mainTitle.color} />
        </TouchableOpacity>
      </View>

      {/* Search & Interests */}
      <View
        style={[
          styles.fullWidthContainer,
          { flexDirection: "column", alignItems: "flex-start" },
        ]}
      >
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#f5f5f5",
            borderRadius: 8,
            paddingHorizontal: 12,
          }}
        >
          <Search size={16} color="#999" />
          <TextInput
            style={[styles.input, { flex: 1, backgroundColor: "transparent" }]}
            placeholder="Search hangouts, people, or interests"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
        >
          <TouchableOpacity onPress={() => setActiveInterest(null)}>
            <Text
              style={[
                styles.tags,
                { marginRight: 8 },
                activeInterest === null && styles.activeTag,
              ]}
            >
              <Text
                style={
                  activeInterest === null ? styles.activeTagText : undefined
                }
              >
                All
              </Text>
            </Text>
          </TouchableOpacity>
          {interests.map((interest) => (
            <TouchableOpacity
              key={interest}
              onPress={() =>
                setActiveInterest(interest === activeInterest ? null : interest)
              }
            >
              <Text
                style={[
                  styles.tags,
                  { marginRight: 8 },
                  activeInterest === interest && styles.activeTag,
                ]}
              >
                <Text
                  style={
                    activeInterest === interest
                      ? styles.activeTagText
                      : undefined
                  }
                >
                  {interest}
                </Text>
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      {/* Your Upcoming Hangouts */}
      {upcomingHangouts.length > 0 && (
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
              <CalendarDays size={18} color="#007AFF" />
              <Text style={styles.heading}>Your Upcoming</Text>
            </View>
            <Text style={styles.link}>See all</Text>
          </View>
          {upcomingHangouts.map((hangout) => (
            <UpcomingHangoutCard key={hangout.id} {...hangout} />
          ))}
        </View>
      )}

      {/* Popular Near You */}
      <View
        style={[
          styles.fullWidthContainer,
          { flexDirection: "column", alignItems: "flex-start" },
        ]}
      >
        <View style={styles.sectionHeader}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <TrendingUp size={18} color="#007AFF" />
            <Text style={styles.heading}>Popular Near You</Text>
          </View>
          <Text style={styles.link}>See all</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 8 }}
        >
          {popularHangouts.map((hangout) => (
            <PopularHangoutCard key={hangout.id} {...hangout} />
          ))}
        </ScrollView>
      </View>
      {/* Hangouts for you */}
      <View
        style={[
          styles.fullWidthContainer,
          { flexDirection: "column", alignItems: "flex-start" },
        ]}
      >
        <View style={styles.sectionHeader}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <MapPin size={18} color="#007AFF" />
            <Text style={styles.heading}>Hangouts for You</Text>
          </View>
          <Text style={styles.link}>See all</Text>
        </View>
        {filteredHangouts.length > 0 ? (
          filteredHangouts.map((hangout) => (
            <HangoutBox
              key={hangout.id}
              id={hangout.id}
              title={hangout.title}
              imageUrl={hangout.imageUrl}
              time={hangout.time}
              location={hangout.location}
              members={hangout.members}
              mainMembers={hangout.mainMembers}
              interests={hangout.interests}
            />
          ))
        ) : (
          <View
            style={{ width: "100%", alignItems: "center", paddingVertical: 24 }}
          >
            <Text style={[styles.infoText, { fontSize: 14 }]}>
              No hangouts found for "{activeInterest}"
            </Text>
            <TouchableOpacity
              onPress={() => setActiveInterest(null)}
              style={{ marginTop: 8 }}
            >
              <Text style={styles.link}>Clear filter</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Bottom spacer */}
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}
