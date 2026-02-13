import LoadingScreen from "@/components/LoadingScreen";
import { upsertProfile } from "@/lib/supabase/mutations/profile";
import { useAuth, useUser } from "@clerk/clerk-expo";
import {
    Inter_400Regular,
    Inter_600SemiBold,
    useFonts,
} from "@expo-google-fonts/inter";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function Index() {
    const { isLoaded, isSignedIn } = useAuth();
    const { user } = useUser();
    const router = useRouter();

    const [fontsLoaded] = useFonts({
        Inter_400Regular,
        Inter_600SemiBold,
    });

    useEffect(() => {
        if (!isLoaded || !fontsLoaded) return;

        if (isSignedIn && user) {
            // Sync Clerk user to Supabase on sign-in
            upsertProfile({
                id: user.id,
                firstName: user.firstName ?? "User",
                photoUrl: user.imageUrl ?? undefined,
            });

            const profileCompleted = user.unsafeMetadata?.profileCompleted === true;
            const isOnboarded = user.unsafeMetadata?.onboarded === true;

            if (isOnboarded) {
                router.replace("/(tabs)");
            } else if (profileCompleted) {
                router.replace("/(auth)/select-interests");
            } else {
                router.replace("/(auth)/complete-profile");
            }
        } else if (!isSignedIn) {
            router.replace("/(auth)/get-started");
        }
    }, [isLoaded, isSignedIn, fontsLoaded, user, router]);

    return <LoadingScreen />;
}
