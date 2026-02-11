import LoadingScreen from "@/components/LoadingScreen";
import { AlertProvider } from "@/context/AlertContext";
import { tokenCache } from "@/lib/clerk/tokenCache";
import { upsertProfile } from "@/lib/supabase/mutations/profile";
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
import { SafeAreaView } from "react-native-safe-area-context";

import { usePushNotifications } from "@/hooks/usePushNotifications";

const CLERK_PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

function AuthGate() {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const segments = useSegments();
  const router = useRouter();

  usePushNotifications(user?.id);

  useEffect(() => {
    if (!isLoaded) return;

    const inAuthGroup = segments[0] === "(auth)";
    const currentScreen = segments[1];

    // Sync Clerk user to Supabase on sign-in
    if (isSignedIn && user?.id) {
      upsertProfile({
        id: user.id,
        firstName: user.firstName ?? "User",
        photoUrl: user.imageUrl ?? undefined,
      });
    }

    if (!isSignedIn && !inAuthGroup) {
      router.replace("/(auth)/get-started");
    } else if (isSignedIn) {
      // Determine onboarding state from metadata
      const profileCompleted =
        user?.unsafeMetadata?.profileCompleted === true;
      const isOnboarded = user?.unsafeMetadata?.onboarded === true;

      if (isOnboarded) {
        // Fully onboarded → go to tabs (unless already there)
        if (inAuthGroup) {
          router.replace("/(tabs)");
        }
      } else if (profileCompleted) {
        // Profile done, still needs interests
        if (currentScreen !== "select-interests") {
          router.replace("/(auth)/select-interests");
        }
      } else {
        // Needs to complete profile first
        if (currentScreen !== "complete-profile") {
          router.replace("/(auth)/complete-profile");
        }
      }
    }
  }, [isLoaded, isSignedIn, segments, user]);


  if (!isLoaded) {
    return <LoadingScreen />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="conversation/[id]" />
      <Stack.Screen name="hangout/[id]" />
      <Stack.Screen name="see-all/upcoming" />
      <Stack.Screen name="see-all/popular" />
      <Stack.Screen name="see-all/for-you" />
      <Stack.Screen name="saved-hangouts" />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return <LoadingScreen />;
  }

  return (
    <ClerkProvider
      publishableKey={CLERK_PUBLISHABLE_KEY}
      tokenCache={tokenCache}
    >
      <AlertProvider>
        <ClerkLoaded>
          <SafeAreaView style={{ flex: 1 }}>
            <AuthGate />
          </SafeAreaView>
        </ClerkLoaded>
      </AlertProvider>
    </ClerkProvider>
  );
}
