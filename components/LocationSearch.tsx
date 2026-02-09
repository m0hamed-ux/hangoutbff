import { styles } from "@/const/style";
import { MapPin, Search, X } from "lucide-react-native";
import { useCallback, useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export interface PlaceResult {
  displayName: string;
  lat: number;
  lng: number;
  type: string;
}

interface LocationSearchProps {
  onSelect: (place: PlaceResult) => void;
  value: string;
  onClear: () => void;
}

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";

export const LocationSearch: React.FC<LocationSearchProps> = ({
  onSelect,
  value,
  onClear,
}) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlaceResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const searchPlaces = useCallback(async (text: string) => {
    if (text.trim().length < 3) {
      setResults([]);
      setShowResults(false);
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({
        q: text,
        format: "json",
        addressdetails: "1",
        limit: "6",
        extratags: "1",
      });

      const response = await fetch(`${NOMINATIM_URL}?${params.toString()}`, {
        headers: {
          "Accept-Language": "en",
          "User-Agent": "HangoutBFF/1.0",
        },
      });

      if (!response.ok) throw new Error("Search failed");

      const data = await response.json();

      const places: PlaceResult[] = data
        .filter((item: any) => {
          // Filter for public places only
          const publicTypes = [
            "amenity",
            "leisure",
            "tourism",
            "shop",
            "sport",
            "building",
            "place",
            "highway",
            "natural",
            "waterway",
            "historic",
            "man_made",
            "boundary",
          ];
          return (
            publicTypes.includes(item.class) ||
            publicTypes.includes(item.type) ||
            item.type === "city" ||
            item.type === "town" ||
            item.type === "village" ||
            item.type === "suburb" ||
            item.type === "neighbourhood" ||
            item.type === "park" ||
            item.type === "beach" ||
            item.type === "cafe" ||
            item.type === "restaurant" ||
            item.type === "bar" ||
            item.type === "stadium" ||
            item.type === "gym" ||
            item.type === "library" ||
            item.type === "museum" ||
            item.type === "theatre" ||
            item.type === "cinema" ||
            item.type === "garden" ||
            item.type === "playground"
          );
        })
        .map((item: any) => ({
          displayName: item.display_name,
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
          type: item.type,
        }));

      setResults(
        places.length > 0
          ? places
          : data.slice(0, 5).map((item: any) => ({
              displayName: item.display_name,
              lat: parseFloat(item.lat),
              lng: parseFloat(item.lon),
              type: item.type,
            })),
      );
      setShowResults(true);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (value) {
      setQuery("");
      setShowResults(false);
    }
  }, [value]);

  const handleChangeText = (text: string) => {
    setQuery(text);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => searchPlaces(text), 400);
  };

  const handleSelect = (place: PlaceResult) => {
    setQuery("");
    setShowResults(false);
    setResults([]);
    onSelect(place);
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setShowResults(false);
    onClear();
  };

  const formatType = (type: string) =>
    type.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const shortenName = (name: string) => {
    const parts = name.split(", ");
    if (parts.length <= 3) return name;
    return parts.slice(0, 3).join(", ");
  };

  return (
    <View style={{ gap: 6 }}>
      <Text
        style={{
          fontSize: 14,
          fontFamily: "Inter_600SemiBold",
          color: "#000",
        }}
      >
        Location *
      </Text>

      {value ? (
        // Selected place display
        <View
          style={{
            backgroundColor: "#EBF3FF",
            borderRadius: 10,
            padding: 12,
            borderWidth: 1,
            borderColor: "#007AFF",
            gap: 4,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "flex-start",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                flex: 1,
                gap: 8,
              }}
            >
              <MapPin size={16} color="#007AFF" style={{ marginTop: 2 }} />
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Inter_600SemiBold",
                  color: "#007AFF",
                  flex: 1,
                }}
              >
                {shortenName(value)}
              </Text>
            </View>
            <TouchableOpacity onPress={handleClear} hitSlop={8}>
              <X size={16} color="#007AFF" />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        // Search input
        <View
          style={{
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
            placeholder="Search for a place..."
            placeholderTextColor="#999"
            value={query}
            onChangeText={handleChangeText}
          />
          {loading && <ActivityIndicator size="small" color="#007AFF" />}
        </View>
      )}

      {/* Results dropdown */}
      {showResults && results.length > 0 && (
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 10,
            borderWidth: 1,
            borderColor: "#e0e0e0",
            overflow: "hidden",
          }}
        >
          {results.map((place, index) => (
            <TouchableOpacity
              key={`${place.lat}-${place.lng}-${index}`}
              onPress={() => handleSelect(place)}
              activeOpacity={0.7}
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                padding: 12,
                gap: 10,
                borderBottomWidth: index < results.length - 1 ? 1 : 0,
                borderBottomColor: "#f0f0f0",
              }}
            >
              <MapPin size={16} color="#007AFF" style={{ marginTop: 2 }} />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 13,
                    fontFamily: "Inter_600SemiBold",
                    color: "#000",
                  }}
                  numberOfLines={2}
                >
                  {shortenName(place.displayName)}
                </Text>
                <Text
                  style={{
                    fontSize: 11,
                    fontFamily: "Inter_400Regular",
                    color: "#999",
                    marginTop: 2,
                  }}
                >
                  {formatType(place.type)}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {showResults && results.length === 0 && !loading && query.length >= 3 && (
        <View
          style={{
            backgroundColor: "#f5f5f5",
            borderRadius: 10,
            padding: 16,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 13,
              fontFamily: "Inter_400Regular",
              color: "#999",
            }}
          >
            No places found. Try a different search.
          </Text>
        </View>
      )}
    </View>
  );
};
