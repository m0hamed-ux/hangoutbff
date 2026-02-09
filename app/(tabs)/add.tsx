import { LocationSearch, PlaceResult } from "@/components/LocationSearch";
import { styles } from "@/const/style";
import interests from "@/lib/supabase/queries/getInterests";
import {
  Calendar,
  Camera,
  Clock,
  ImageIcon,
  MapPin,
  Users,
  X,
} from "lucide-react-native";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Add() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [maxMembers, setMaxMembers] = useState("");
  const [description, setDescription] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [coverSelected, setCoverSelected] = useState(false);

  const handlePlaceSelect = (place: PlaceResult) => {
    setLocation(place.displayName);
    setCoords({ lat: place.lat, lng: place.lng });
  };

  const handlePlaceClear = () => {
    setLocation("");
    setCoords(null);
  };

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : prev.length < 5
          ? [...prev, interest]
          : prev,
    );
  };

  const handleCreate = () => {
    if (!title.trim()) {
      Alert.alert("Missing info", "Please add a title for your hangout.");
      return;
    }
    if (!location.trim()) {
      Alert.alert("Missing info", "Please add a location.");
      return;
    }
    if (!date.trim() || !time.trim()) {
      Alert.alert("Missing info", "Please set a date and time.");
      return;
    }
    Alert.alert(
      "Hangout Created!",
      `"${title}" has been created successfully.`,
    );
    // Reset form
    setTitle("");
    setLocation("");
    setCoords(null);
    setDate("");
    setTime("");
    setMaxMembers("");
    setDescription("");
    setSelectedInterests([]);
    setCoverSelected(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#fff" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={[styles.fullWidthContainer, styles.bottomBorder]}>
          <Text style={[styles.mainTitle, { flex: 1 }]}>Create Hangout</Text>
        </View>

        <View style={{ padding: 16, gap: 20 }}>
          {/* Cover Image Picker */}
          <TouchableOpacity
            onPress={() => setCoverSelected(!coverSelected)}
            activeOpacity={0.7}
            style={{
              width: "100%",
              height: 160,
              borderRadius: 14,
              backgroundColor: coverSelected ? "#EBF3FF" : "#f5f5f5",
              borderWidth: 1,
              borderColor: coverSelected ? "#007AFF" : "#e0e0e0",
              borderStyle: "dashed",
              justifyContent: "center",
              alignItems: "center",
              gap: 8,
            }}
          >
            {coverSelected ? (
              <>
                <ImageIcon size={32} color="#007AFF" />
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "Inter_600SemiBold",
                    color: "#007AFF",
                  }}
                >
                  Cover photo selected
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: "Inter_400Regular",
                    color: "#666",
                  }}
                >
                  Tap to change
                </Text>
              </>
            ) : (
              <>
                <Camera size={32} color="#999" />
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "Inter_600SemiBold",
                    color: "#666",
                  }}
                >
                  Add Cover Photo
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: "Inter_400Regular",
                    color: "#999",
                  }}
                >
                  Tap to upload an image
                </Text>
              </>
            )}
          </TouchableOpacity>

          {/* Title */}
          <View style={{ gap: 6 }}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: "Inter_600SemiBold",
                color: "#000",
              }}
            >
              Title *
            </Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Beach Volleyball, Coffee Chat..."
              placeholderTextColor="#999"
              value={title}
              onChangeText={setTitle}
            />
          </View>

          {/* Description */}
          <View style={{ gap: 6 }}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: "Inter_600SemiBold",
                color: "#000",
              }}
            >
              Description
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  height: 100,
                  textAlignVertical: "top",
                  paddingTop: 12,
                },
              ]}
              placeholder="Tell people what this hangout is about..."
              placeholderTextColor="#999"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Location */}
          <LocationSearch
            value={location}
            onSelect={handlePlaceSelect}
            onClear={handlePlaceClear}
          />
          {coords && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#f5f5f5",
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 8,
                gap: 6,
                marginTop: -12,
              }}
            >
              <MapPin size={12} color="#999" />
              <Text
                style={{
                  fontSize: 11,
                  fontFamily: "Inter_400Regular",
                  color: "#999",
                }}
              >
                {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
              </Text>
            </View>
          )}

          {/* Date & Time row */}
          <View style={{ flexDirection: "row", gap: 12 }}>
            <View style={{ flex: 1, gap: 6 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Inter_600SemiBold",
                  color: "#000",
                }}
              >
                Date *
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#f5f5f5",
                  borderRadius: 8,
                  paddingHorizontal: 12,
                }}
              >
                <Calendar size={16} color="#999" />
                <TextInput
                  style={[
                    styles.input,
                    { flex: 1, backgroundColor: "transparent" },
                  ]}
                  placeholder="MM/DD/YYYY"
                  placeholderTextColor="#999"
                  value={date}
                  onChangeText={setDate}
                />
              </View>
            </View>
            <View style={{ flex: 1, gap: 6 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Inter_600SemiBold",
                  color: "#000",
                }}
              >
                Time *
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#f5f5f5",
                  borderRadius: 8,
                  paddingHorizontal: 12,
                }}
              >
                <Clock size={16} color="#999" />
                <TextInput
                  style={[
                    styles.input,
                    { flex: 1, backgroundColor: "transparent" },
                  ]}
                  placeholder="3:00 PM"
                  placeholderTextColor="#999"
                  value={time}
                  onChangeText={setTime}
                />
              </View>
            </View>
          </View>

          {/* Max Members */}
          <View style={{ gap: 6 }}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: "Inter_600SemiBold",
                color: "#000",
              }}
            >
              Max Members
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#f5f5f5",
                borderRadius: 8,
                paddingHorizontal: 12,
              }}
            >
              <Users size={16} color="#999" />
              <TextInput
                style={[
                  styles.input,
                  { flex: 1, backgroundColor: "transparent" },
                ]}
                placeholder="No limit"
                placeholderTextColor="#999"
                value={maxMembers}
                onChangeText={setMaxMembers}
                keyboardType="number-pad"
              />
            </View>
          </View>

          {/* Interests */}
          <View style={{ gap: 8 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Inter_600SemiBold",
                  color: "#000",
                }}
              >
                Interests
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: "Inter_400Regular",
                  color: "#666",
                }}
              >
                {selectedInterests.length}/5 selected
              </Text>
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {interests.map((interest) => {
                const isSelected = selectedInterests.includes(interest);
                return (
                  <TouchableOpacity
                    key={interest}
                    onPress={() => toggleInterest(interest)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.tags, isSelected && styles.activeTag]}>
                      <Text
                        style={isSelected ? styles.activeTagText : undefined}
                      >
                        {interest}
                      </Text>
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {selectedInterests.length > 0 && (
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: 6,
                  marginTop: 4,
                }}
              >
                {selectedInterests.map((interest) => (
                  <TouchableOpacity
                    key={interest}
                    onPress={() => toggleInterest(interest)}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      backgroundColor: "#EBF3FF",
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      borderRadius: 20,
                      gap: 4,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 12,
                        fontFamily: "Inter_600SemiBold",
                        color: "#007AFF",
                      }}
                    >
                      {interest}
                    </Text>
                    <X size={12} color="#007AFF" />
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Preview summary */}
          {title.trim() !== "" && (
            <View
              style={{
                backgroundColor: "#f5f5f5",
                borderRadius: 14,
                padding: 16,
                gap: 8,
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Inter_600SemiBold",
                  color: "#666",
                  marginBottom: 4,
                }}
              >
                Preview
              </Text>
              <Text
                style={{
                  fontSize: 18,
                  fontFamily: "Inter_600SemiBold",
                  color: "#000",
                }}
              >
                {title}
              </Text>
              {location.trim() !== "" && (
                <View style={{ gap: 2 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <MapPin size={14} color="#666" />
                    <Text style={styles.infoText} numberOfLines={1}>
                      {location.split(", ").slice(0, 2).join(", ")}
                    </Text>
                  </View>
                  {coords && (
                    <Text
                      style={{
                        fontSize: 11,
                        fontFamily: "Inter_400Regular",
                        color: "#999",
                        marginLeft: 20,
                      }}
                    >
                      {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
                    </Text>
                  )}
                </View>
              )}
              {(date.trim() !== "" || time.trim() !== "") && (
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
                >
                  <Calendar size={14} color="#666" />
                  <Text style={styles.infoText}>
                    {[date, time].filter(Boolean).join(" at ")}
                  </Text>
                </View>
              )}
              {maxMembers.trim() !== "" && (
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
                >
                  <Users size={14} color="#666" />
                  <Text style={styles.infoText}>Max {maxMembers} members</Text>
                </View>
              )}
              {selectedInterests.length > 0 && (
                <View
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 6,
                    marginTop: 4,
                  }}
                >
                  {selectedInterests.map((interest) => (
                    <Text key={interest} style={[styles.infoText, styles.tags]}>
                      {interest}
                    </Text>
                  ))}
                </View>
              )}
            </View>
          )}

          {/* Create Button */}
          <TouchableOpacity
            style={[styles.button, !title.trim() && { opacity: 0.5 }]}
            onPress={handleCreate}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Create Hangout</Text>
          </TouchableOpacity>

          {/* Bottom spacer */}
          <View style={{ height: 20 }} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
