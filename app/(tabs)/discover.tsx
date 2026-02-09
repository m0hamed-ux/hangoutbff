import { styles } from "@/const/style";
import nearbyHangouts, {
    NearbyHangout,
} from "@/lib/supabase/queries/getNearbyHangouts";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import {
    Clock,
    Heart,
    Locate,
    Navigation,
    Plus,
    Search,
    SlidersHorizontal,
} from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Animated,
    Dimensions,
    Image,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE, Region } from "react-native-maps";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const CATEGORIES = [
  { label: "All", icon: null },
  { label: "Outdoors", icon: "🌿" },
  { label: "Gaming", icon: "🎮" },
  { label: "Food", icon: "🍴" },
  { label: "Sports", icon: "⚽" },
  { label: "Music", icon: "🎵" },
  { label: "Art", icon: "🎨" },
];

const DEFAULT_REGION: Region = {
  latitude: 34.0522,
  longitude: -118.2437,
  latitudeDelta: 0.02,
  longitudeDelta: 0.02,
};

export default function Discover() {
  const router = useRouter();
  const mapRef = useRef<MapView>(null);
  const slideAnim = useRef(new Animated.Value(300)).current;

  const [region, setRegion] = useState<Region>(DEFAULT_REGION);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [locationLoading, setLocationLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedHangout, setSelectedHangout] = useState<NearbyHangout | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [liked, setLiked] = useState<Set<string>>(new Set());

  // Request location permission & get user location
  useEffect(() => {
    (async () => {
      setLocationLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setPermissionDenied(true);
        setLocationLoading(false);
        return;
      }
      try {
        const loc = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        const userCoords = {
          lat: loc.coords.latitude,
          lng: loc.coords.longitude,
        };
        setUserLocation(userCoords);
        setRegion({
          latitude: userCoords.lat,
          longitude: userCoords.lng,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        });
      } catch {
        // Fallback to default region
      } finally {
        setLocationLoading(false);
      }
    })();
  }, []);

  // Animate the bottom card
  useEffect(() => {
    if (selectedHangout) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 60,
        friction: 10,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [selectedHangout, slideAnim]);

  const filteredHangouts =
    activeCategory === "All"
      ? nearbyHangouts
      : nearbyHangouts.filter((h) => h.category === activeCategory);

  const searchedHangouts = searchQuery.trim()
    ? filteredHangouts.filter(
        (h) =>
          h.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          h.location.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : filteredHangouts;

  const handleMarkerPress = (hangout: NearbyHangout) => {
    setSelectedHangout(hangout);
    mapRef.current?.animateToRegion(
      {
        latitude: hangout.lat - 0.003,
        longitude: hangout.lng,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      },
      300,
    );
  };

  const handleRecenter = () => {
    if (userLocation) {
      mapRef.current?.animateToRegion(
        {
          latitude: userLocation.lat,
          longitude: userLocation.lng,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        },
        400,
      );
    }
  };

  const toggleLike = (id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Outdoors":
        return "#34C759";
      case "Gaming":
        return "#5856D6";
      case "Food":
        return "#FF9500";
      case "Sports":
        return "#FF3B30";
      case "Music":
        return "#AF52DE";
      case "Art":
        return "#FF2D55";
      default:
        return "#007AFF";
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Map */}
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={{ flex: 1 }}
        initialRegion={region}
        showsUserLocation={!permissionDenied}
        showsMyLocationButton={false}
        onPress={() => setSelectedHangout(null)}
      >
        {searchedHangouts.map((hangout) => (
          <Marker
            key={hangout.id}
            coordinate={{ latitude: hangout.lat, longitude: hangout.lng }}
            onPress={() => handleMarkerPress(hangout)}
          >
            <View
              style={{
                alignItems: "center",
                overflow: "visible",
              }}
            >
              {/* Category label */}
              <View
                style={{
                  backgroundColor:
                    selectedHangout?.id === hangout.id
                      ? getCategoryColor(hangout.category)
                      : "#fff",
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: getCategoryColor(hangout.category),
                  marginBottom: 2,
                }}
              >
                <Text
                  style={{
                    fontSize: 11,
                    color:
                      selectedHangout?.id === hangout.id
                        ? "#fff"
                        : getCategoryColor(hangout.category),
                    fontWeight: "600",
                  }}
                >
                  {hangout.category}
                </Text>
              </View>
              {/* Pin */}
              <View
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: getCategoryColor(hangout.category),
                  justifyContent: "center",
                  alignItems: "center",
                  borderWidth: 3,
                  borderColor: "#fff",
                }}
              >
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: "#fff",
                  }}
                />
              </View>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Search overlay */}
      <View
        style={{
          position: "absolute",
          top: Platform.OS === "ios" ? 8 : 12,
          left: 16,
          right: 16,
          gap: 10,
        }}
      >
        {/* Search bar */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#fff",
            borderRadius: 14,
            paddingHorizontal: 14,
            gap: 8,
            ...(Platform.OS === "ios"
              ? {
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                }
              : { elevation: 4 }),
          }}
        >
          <Search size={18} color="#999" />
          <TextInput
            style={{
              flex: 1,
              paddingVertical: 14,
              fontSize: 15,
              fontFamily: "Inter_400Regular",
              color: "#000",
            }}
            placeholder="Find your vibe..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity activeOpacity={0.7}>
            <SlidersHorizontal size={18} color="#007AFF" />
          </TouchableOpacity>
        </View>

        {/* Category chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.label;
            return (
              <TouchableOpacity
                key={cat.label}
                onPress={() => {
                  setActiveCategory(cat.label);
                  setSelectedHangout(null);
                }}
                activeOpacity={0.8}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: isActive ? "#007AFF" : "#fff",
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 20,
                  gap: 6,
                  ...(Platform.OS === "ios"
                    ? {
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.08,
                        shadowRadius: 4,
                      }
                    : { elevation: 2 }),
                }}
              >
                {cat.icon && <Text style={{ fontSize: 14 }}>{cat.icon}</Text>}
                <Text
                  style={{
                    fontSize: 13,
                    fontFamily: "Inter_600SemiBold",
                    color: isActive ? "#fff" : "#333",
                  }}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Map control buttons */}
      <View
        style={{
          position: "absolute",
          right: 16,
          top: "45%",
          gap: 10,
        }}
      >
        <TouchableOpacity
          onPress={handleRecenter}
          activeOpacity={0.8}
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: "#fff",
            justifyContent: "center",
            alignItems: "center",
            ...(Platform.OS === "ios"
              ? {
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                }
              : { elevation: 3 }),
          }}
        >
          <Locate size={20} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* FAB - Create hangout */}
      <TouchableOpacity
        onPress={() => router.push("/(tabs)/add" as any)}
        activeOpacity={0.85}
        style={{
          position: "absolute",
          right: 16,
          bottom: selectedHangout ? 210 : 24,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: "#007AFF",
          justifyContent: "center",
          alignItems: "center",
          ...(Platform.OS === "ios"
            ? {
                shadowColor: "#007AFF",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.35,
                shadowRadius: 8,
              }
            : { elevation: 6 }),
        }}
      >
        <Plus size={28} color="#fff" />
      </TouchableOpacity>

      {/* Loading overlay */}
      {locationLoading && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(255,255,255,0.85)",
            justifyContent: "center",
            alignItems: "center",
            gap: 12,
          }}
        >
          <ActivityIndicator size="large" color="#007AFF" />
          <Text
            style={{
              fontSize: 15,
              fontFamily: "Inter_600SemiBold",
              color: "#333",
            }}
          >
            Finding hangouts near you...
          </Text>
        </View>
      )}

      {/* Permission denied banner */}
      {permissionDenied && !locationLoading && (
        <View
          style={{
            position: "absolute",
            bottom: selectedHangout ? 210 : 24,
            left: 16,
            right: 80,
            backgroundColor: "#FFF3CD",
            borderRadius: 12,
            padding: 12,
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            ...(Platform.OS === "ios"
              ? {
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                }
              : { elevation: 3 }),
          }}
        >
          <Navigation size={16} color="#856404" />
          <Text
            style={{
              flex: 1,
              fontSize: 12,
              fontFamily: "Inter_400Regular",
              color: "#856404",
            }}
          >
            Enable location to see hangouts near you
          </Text>
        </View>
      )}

      {/* Selected hangout bottom card */}
      {selectedHangout && (
        <Animated.View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            transform: [{ translateY: slideAnim }],
            backgroundColor: "#fff",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            padding: 16,
            paddingBottom: Platform.OS === "ios" ? 28 : 16,
            ...(Platform.OS === "ios"
              ? {
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: -3 },
                  shadowOpacity: 0.1,
                  shadowRadius: 10,
                }
              : { elevation: 10 }),
          }}
        >
          {/* Handle */}
          <View
            style={{
              width: 36,
              height: 4,
              borderRadius: 2,
              backgroundColor: "#ddd",
              alignSelf: "center",
              marginBottom: 14,
            }}
          />

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => router.push(`/hangout/${selectedHangout.id}` as any)}
            style={{ flexDirection: "row", gap: 12 }}
          >
            {/* Image */}
            <View style={{ position: "relative" }}>
              <Image
                source={{ uri: selectedHangout.imageUrl }}
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 14,
                  backgroundColor: "#e0e0e0",
                }}
              />
              {/* Category badge on image */}
              <View
                style={{
                  position: "absolute",
                  top: 6,
                  left: 6,
                  backgroundColor: "rgba(255,255,255,0.92)",
                  paddingHorizontal: 6,
                  paddingVertical: 2,
                  borderRadius: 6,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 3,
                }}
              >
                <Text style={{ fontSize: 10 }}>
                  {CATEGORIES.find((c) => c.label === selectedHangout.category)
                    ?.icon ?? "📍"}
                </Text>
                <Text
                  style={{
                    fontSize: 10,
                    fontFamily: "Inter_600SemiBold",
                    color: getCategoryColor(selectedHangout.category),
                  }}
                >
                  {selectedHangout.category}
                </Text>
              </View>
            </View>

            {/* Info */}
            <View style={{ flex: 1, justifyContent: "center" }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                }}
              >
                <Text
                  style={{
                    fontSize: 17,
                    fontFamily: "Inter_600SemiBold",
                    color: "#000",
                    flex: 1,
                    marginRight: 8,
                  }}
                  numberOfLines={2}
                >
                  {selectedHangout.title}
                </Text>
                <TouchableOpacity
                  onPress={() => toggleLike(selectedHangout.id)}
                  hitSlop={8}
                >
                  <Heart
                    size={20}
                    color={liked.has(selectedHangout.id) ? "#FF3B30" : "#ccc"}
                    fill={liked.has(selectedHangout.id) ? "#FF3B30" : "none"}
                  />
                </TouchableOpacity>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                  marginTop: 6,
                }}
              >
                <Clock size={13} color="#666" />
                <Text
                  style={{
                    fontSize: 13,
                    fontFamily: "Inter_400Regular",
                    color: "#666",
                  }}
                >
                  {selectedHangout.time}
                </Text>
                <Text style={{ color: "#ccc", marginHorizontal: 4 }}>•</Text>
                <Navigation size={13} color="#666" />
                <Text
                  style={{
                    fontSize: 13,
                    fontFamily: "Inter_400Regular",
                    color: "#666",
                  }}
                >
                  {selectedHangout.distance}
                </Text>
              </View>

              {/* Avatars + Join */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 10,
                }}
              >
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
                >
                  <View style={{ flexDirection: "row" }}>
                    {selectedHangout.mainMembers
                      .slice(0, 2)
                      .map((member, idx) => (
                        <Image
                          key={idx}
                          source={{ uri: member.avatarUrl }}
                          style={[styles.avatar, idx > 0 && { marginLeft: -8 }]}
                        />
                      ))}
                  </View>
                  <Text
                    style={{
                      fontSize: 12,
                      fontFamily: "Inter_600SemiBold",
                      color: "#666",
                      marginLeft: 4,
                    }}
                  >
                    +{selectedHangout.members - 2}
                  </Text>
                </View>
                <TouchableOpacity
                  style={{
                    backgroundColor: "#007AFF",
                    paddingHorizontal: 24,
                    paddingVertical: 10,
                    borderRadius: 10,
                  }}
                  activeOpacity={0.8}
                  onPress={() =>
                    router.push(`/hangout/${selectedHangout.id}` as any)
                  }
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: "Inter_600SemiBold",
                      color: "#fff",
                    }}
                  >
                    Join
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
}
