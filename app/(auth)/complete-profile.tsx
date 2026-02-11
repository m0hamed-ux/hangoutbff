import { CityCountryPicker } from "@/components/CityCountryPicker";
import { styles } from "@/const/style";
import { useAlert } from "@/context/AlertContext";
import { updateProfileDetails } from "@/lib/supabase/mutations/profile";
import { useUser } from "@clerk/clerk-expo";
import DateTimePicker, {
    DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import {
    ArrowRight,
    Calendar,
    ChevronDown,
    Type,
    User,
} from "lucide-react-native";
import { useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const GENDER_OPTIONS = ["Male", "Female"] as const;

export default function CompleteProfile() {
    const router = useRouter();
    const { user } = useUser();
    const { showAlert } = useAlert();

    const [bio, setBio] = useState("");
    const [gender, setGender] = useState<string>("");
    const [birthdate, setBirthdate] = useState<Date | null>(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [city, setCity] = useState("");
    const [country, setCountry] = useState("");
    const [loading, setLoading] = useState(false);

    const getAge = (date: Date): number => {
        const today = new Date();
        let age = today.getFullYear() - date.getFullYear();
        const monthDiff = today.getMonth() - date.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) {
            age--;
        }
        return age;
    };

    const onDateChange = (_event: DateTimePickerEvent, selectedDate?: Date) => {
        setShowDatePicker(Platform.OS === "ios");
        if (selectedDate) {
            setBirthdate(selectedDate);
        }
    };

    const formatDate = (d: Date): string => {
        return d.toLocaleDateString([], {
            month: "long",
            day: "numeric",
            year: "numeric",
        });
    };

    const handleCitySelect = ({ city: selectedCity, country: selectedCountry }: { city: string; country: string }) => {
        setCity(selectedCity);
        setCountry(selectedCountry);
    };

    const onContinue = async () => {
        if (!user?.id) return;

        if (!gender) {
            showAlert("Missing info", "Please select your gender.");
            return;
        }
        if (!birthdate) {
            showAlert("Missing info", "Please enter your birthdate.");
            return;
        }
        if (getAge(birthdate) < 18) {
            showAlert(
                "Age Requirement",
                "You must be at least 18 years old to use HangoutBFF.",
            );
            return;
        }
        if (!city.trim()) {
            showAlert("Missing info", "Please select your city.");
            return;
        }
        if (!country.trim()) {
            showAlert("Missing info", "Please select your country.");
            return;
        }

        setLoading(true);
        try {
            const success = await updateProfileDetails({
                userId: user.id,
                bio: bio.trim(),
                gender: gender.toLowerCase(),
                city: city.trim(),
                country: country.trim(),
            });

            if (success) {
                // Mark profile step as completed in Clerk metadata
                await user.update({
                    unsafeMetadata: {
                        ...user.unsafeMetadata,
                        profileCompleted: true,
                    },
                });
                router.replace("/(auth)/select-interests");
            } else {
                showAlert("Error", "Failed to save profile. Please try again.");
            }
        } catch {
            showAlert("Error", "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: "#fff" }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView
                contentContainerStyle={{
                    flexGrow: 1,
                    paddingHorizontal: 24,
                    paddingTop: 24,
                    paddingBottom: 120,
                }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Text style={[styles.mainTitle, { fontSize: 28, marginBottom: 4 }]}>
                    Complete Your Profile
                </Text>
                <Text
                    style={[
                        styles.InterFontRegular,
                        { fontSize: 15, color: "#666", marginBottom: 32 },
                    ]}
                >
                    Tell us a bit about yourself
                </Text>

                {/* Bio */}
                <Text
                    style={[
                        styles.InterFontSemiBold,
                        { fontSize: 14, color: "#333", marginBottom: 6 },
                    ]}
                >
                    Bio
                </Text>
                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "flex-start",
                        backgroundColor: "#f5f5f5",
                        borderRadius: 8,
                        paddingHorizontal: 12,
                        paddingTop: 4,
                        marginBottom: 16,
                    }}
                >
                    <Type size={18} color="#999" style={{ marginTop: 14 }} />
                    <TextInput
                        style={[
                            styles.input,
                            {
                                flex: 1,
                                backgroundColor: "transparent",
                                height: 80,
                                textAlignVertical: "top",
                                paddingTop: 12,
                            },
                        ]}
                        placeholder="Write a short bio about yourself..."
                        placeholderTextColor="#999"
                        value={bio}
                        onChangeText={setBio}
                        multiline
                        maxLength={200}
                    />
                </View>
                <Text
                    style={[
                        styles.InterFontRegular,
                        {
                            fontSize: 11,
                            color: "#999",
                            textAlign: "right",
                            marginTop: -12,
                            marginBottom: 16,
                        },
                    ]}
                >
                    {bio.length}/200
                </Text>

                {/* Gender */}
                <Text
                    style={[
                        styles.InterFontSemiBold,
                        { fontSize: 14, color: "#333", marginBottom: 8 },
                    ]}
                >
                    Gender *
                </Text>
                <View
                    style={{
                        flexDirection: "row",
                        gap: 10,
                        marginBottom: 20,
                    }}
                >
                    {GENDER_OPTIONS.map((option) => {
                        const isSelected = gender === option;
                        return (
                            <TouchableOpacity
                                key={option}
                                onPress={() => setGender(option)}
                                activeOpacity={0.7}
                                style={{
                                    flex: 1,
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 8,
                                    paddingVertical: 14,
                                    borderRadius: 8,
                                    borderWidth: 1.5,
                                    borderColor: isSelected ? "#007AFF" : "#e0e0e0",
                                    backgroundColor: isSelected ? "#E8F2FF" : "#f5f5f5",
                                }}
                            >
                                <User
                                    size={18}
                                    color={isSelected ? "#007AFF" : "#999"}
                                />
                                <Text
                                    style={[
                                        styles.InterFontSemiBold,
                                        {
                                            fontSize: 14,
                                            color: isSelected ? "#007AFF" : "#666",
                                        },
                                    ]}
                                >
                                    {option}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Birthdate */}
                <Text
                    style={[
                        styles.InterFontSemiBold,
                        { fontSize: 14, color: "#333", marginBottom: 6 },
                    ]}
                >
                    Birthdate *
                </Text>
                <TouchableOpacity
                    onPress={() => setShowDatePicker(true)}
                    activeOpacity={0.7}
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        backgroundColor: "#f5f5f5",
                        borderRadius: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 14,
                        gap: 8,
                        marginBottom: 4,
                    }}
                >
                    <Calendar size={18} color={birthdate ? "#007AFF" : "#999"} />
                    <Text
                        style={{
                            fontSize: 14,
                            fontFamily: birthdate
                                ? "Inter_600SemiBold"
                                : "Inter_400Regular",
                            color: birthdate ? "#000" : "#999",
                            flex: 1,
                        }}
                    >
                        {birthdate ? formatDate(birthdate) : "Select your birthdate"}
                    </Text>
                    <ChevronDown size={16} color="#999" />
                </TouchableOpacity>
                {birthdate && (
                    <Text
                        style={[
                            styles.InterFontRegular,
                            {
                                fontSize: 12,
                                color: getAge(birthdate) >= 18 ? "#34C759" : "#FF3B30",
                                marginBottom: 12,
                                marginLeft: 4,
                            },
                        ]}
                    >
                        {getAge(birthdate) >= 18
                            ? `✓ ${getAge(birthdate)} years old`
                            : `✕ You must be at least 18 years old`}
                    </Text>
                )}
                {!birthdate && <View style={{ height: 16 }} />}

                {showDatePicker && (
                    <DateTimePicker
                        value={birthdate || new Date(2000, 0, 1)}
                        mode="date"
                        display={Platform.OS === "ios" ? "spinner" : "default"}
                        maximumDate={new Date()}
                        minimumDate={new Date(1920, 0, 1)}
                        onChange={onDateChange}
                    />
                )}

                {/* City & Country — Autocomplete Picker */}
                <Text
                    style={[
                        styles.InterFontSemiBold,
                        { fontSize: 14, color: "#333", marginBottom: 6 },
                    ]}
                >
                    Location *
                </Text>
                <CityCountryPicker
                    city={city}
                    country={country}
                    onSelect={handleCitySelect}
                    placeholder="Search for your city..."
                />
                {city && country ? (
                    <Text
                        style={[
                            styles.InterFontRegular,
                            {
                                fontSize: 12,
                                color: "#34C759",
                                marginTop: -12,
                                marginBottom: 16,
                                marginLeft: 4,
                            },
                        ]}
                    >
                        ✓ {city}, {country}
                    </Text>
                ) : (
                    <View style={{ height: 8 }} />
                )}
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
                            opacity: loading ? 0.5 : 1,
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 8,
                        },
                    ]}
                    onPress={onContinue}
                    disabled={loading}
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
        </KeyboardAvoidingView>
    );
}
