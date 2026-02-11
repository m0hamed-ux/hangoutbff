import { styles } from "@/const/style";
import { useAlert } from "@/context/AlertContext";
import { useGoogleOAuth, useWarmUpBrowser } from "@/lib/clerk/oauth";
import { useSignIn } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function SignIn() {
  useWarmUpBrowser();
  const { isLoaded, signIn, setActive } = useSignIn();
  const { onGooglePress } = useGoogleOAuth();
  const router = useRouter();
  const { showAlert } = useAlert();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSignIn = async () => {
    if (!isLoaded) return;
    setLoading(true);
    try {
      const result = await signIn.create({
        identifier: email,
        password,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });

        // Ensure profile exists in Supabase
        if (result.createdSessionId) {
          const name = email.split("@")[0];
          // We'll get the real user ID from Clerk after session is active
          // The AuthGate in _layout will handle syncing
        }

        router.replace("/(tabs)");
      } else {
        showAlert("Error", "Sign in incomplete. Please try again.");
      }
    } catch (err: any) {
      showAlert("Error", err.errors?.[0]?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 24,
          paddingVertical: 40,
          backgroundColor: "#fff",
        }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back */}
        <TouchableOpacity
          style={{ position: "absolute", top: 16, left: 24 }}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color="#007AFF" />
        </TouchableOpacity>

        <Text style={[styles.mainTitle, { fontSize: 28, marginBottom: 4 }]}>
          Welcome Back
        </Text>
        <Text
          style={[
            styles.InterFontRegular,
            { fontSize: 15, color: "#666", marginBottom: 32 },
          ]}
        >
          Sign in to continue your hangout journey
        </Text>

        {/* Email */}
        <Text
          style={[
            styles.InterFontSemiBold,
            { fontSize: 14, color: "#333", marginBottom: 6 },
          ]}
        >
          Email
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#f5f5f5",
            borderRadius: 8,
            paddingHorizontal: 12,
            marginBottom: 16,
          }}
        >
          <Mail size={18} color="#999" />
          <TextInput
            style={[styles.input, { flex: 1, backgroundColor: "transparent" }]}
            placeholder="Enter your email"
            placeholderTextColor={"#999"}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password */}
        <Text
          style={[
            styles.InterFontSemiBold,
            { fontSize: 14, color: "#333", marginBottom: 6 },
          ]}
        >
          Password
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#f5f5f5",
            borderRadius: 8,
            paddingHorizontal: 12,
            marginBottom: 24,
          }}
        >
          <Lock size={18} color="#999" />
          <TextInput
            style={[styles.input, { flex: 1, backgroundColor: "transparent" }]}
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            placeholderTextColor={"#999"}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            {showPassword ? (
              <EyeOff size={18} color="#999" />
            ) : (
              <Eye size={18} color="#999" />
            )}
          </TouchableOpacity>
        </View>

        {/* Sign In Button */}
        <TouchableOpacity
          style={[styles.button, { width: "100%", opacity: loading ? 0.7 : 1 }]}
          onPress={onSignIn}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Sign In</Text>
          )}
        </TouchableOpacity>

        {/* Divider */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginVertical: 24,
          }}
        >
          <View style={{ flex: 1, height: 1, backgroundColor: "#e0e0e0" }} />
          <Text
            style={[
              styles.InterFontRegular,
              { marginHorizontal: 12, color: "#999", fontSize: 13 },
            ]}
          >
            or continue with
          </Text>
          <View style={{ flex: 1, height: 1, backgroundColor: "#e0e0e0" }} />
        </View>

        {/* Google OAuth */}
        <TouchableOpacity
          style={{
            width: "100%",
            paddingVertical: 14,
            paddingHorizontal: 16,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#e0e0e0",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
          onPress={onGooglePress}
        >
          <Text style={{ fontSize: 18 }}>G</Text>
          <Text
            style={[styles.InterFontSemiBold, { fontSize: 14, color: "#333" }]}
          >
            Sign in with Google
          </Text>
        </TouchableOpacity>

        {/* Sign Up Link */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 24,
          }}
        >
          <Text
            style={[styles.InterFontRegular, { fontSize: 14, color: "#666" }]}
          >
            Don't have an account?{" "}
          </Text>
          <TouchableOpacity onPress={() => router.replace("/(auth)/sign-up")}>
            <Text style={styles.link}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
