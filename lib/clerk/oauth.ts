import { upsertProfile } from "@/lib/supabase/mutations/profile";
import { useOAuth } from "@clerk/clerk-expo";
import * as AuthSession from "expo-auth-session";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useCallback, useEffect } from "react";

export const useWarmUpBrowser = () => {
  useEffect(() => {
    void WebBrowser.warmUpAsync();
    return () => {
      void WebBrowser.coolDownAsync();
    };
  }, []);
};

WebBrowser.maybeCompleteAuthSession();

export const useGoogleOAuth = () => {
  const { startOAuthFlow } = useOAuth({ strategy: "oauth_google" });
  const router = useRouter();

  const onGooglePress = useCallback(async () => {
    try {
      const redirectUrl = AuthSession.makeRedirectUri({
        path: "/(auth)/sign-in",
      });

      const { createdSessionId, setActive, signUp } = await startOAuthFlow({
        redirectUrl,
      });

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });

        // Check if this is a new user (just signed up via OAuth)
        const isNewUser =
          signUp?.createdUserId != null && !signUp?.unsafeMetadata?.onboarded;

        if (isNewUser && signUp?.createdUserId) {
          // Save profile to Supabase
          await upsertProfile({
            id: signUp.createdUserId,
            firstName: signUp.firstName ?? "User",
            photoUrl: signUp.imageUrl ?? undefined,
          });
          router.replace("/(auth)/select-interests");
        } else {
          router.replace("/(tabs)");
        }
      }
    } catch (err) {
      console.error("OAuth error:", err);
    }
  }, [startOAuthFlow, router]);

  return { onGooglePress };
};
