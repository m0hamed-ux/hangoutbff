import { tokenCache } from "@/lib/clerk/tokenCache";
import {
  ClerkLoaded,
  ClerkProvider,
  useAuth,
  useUser,
} from "@clerk/clerk-expo";
import {
  Inter_400Regular,
  Inter_600SemiBold,
  useFonts,
} from "@expo-google-fonts/inter";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CLERK_PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

function AuthGate() {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!isSignedIn && !inAuthGroup) {
      router.replace("/(auth)/get-started");
    } else if (isSignedIn && inAuthGroup) {
      const isSelectingInterests = segments[1] === "select-interests";
      if (!isSelectingInterests) {
        // Check if user has completed onboarding
        const isOnboarded = user?.unsafeMetadata?.onboarded === true;
        if (!isOnboarded) {
          router.replace("/(auth)/select-interests");
        } else {
          router.replace("/(tabs)");
        }
      }
    } else if (isSignedIn && !inAuthGroup) {
      // Already signed in and on a non-auth page — check onboarding
      const isOnboarded = user?.unsafeMetadata?.onboarded === true;
      if (!isOnboarded) {
        router.replace("/(auth)/select-interests");
      }
    }
  }, [isLoaded, isSignedIn, segments, user]);

  if (!isLoaded) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#fff",
        }}
      >
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="conversation/[id]" />
      <Stack.Screen name="hangout/[id]" />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ClerkProvider
      publishableKey={CLERK_PUBLISHABLE_KEY}
      tokenCache={tokenCache}
    >
      <ClerkLoaded>
        <SafeAreaView style={{ flex: 1 }}>
          <AuthGate />
        </SafeAreaView>
      </ClerkLoaded>
    </ClerkProvider>
  );
}
