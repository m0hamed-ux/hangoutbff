import { createClient } from "@supabase/supabase-js";
import "react-native-url-polyfill/auto";

/**
 * Creates a Supabase client authenticated with a Clerk JWT.
 * Call this with the token returned by `getToken({ template: "supabase" })`.
 */
export function createClerkSupabaseClient(token: string) {
  return createClient(
    process.env.EXPO_PUBLIC_SUPABASE_URL!,
    process.env.EXPO_PUBLIC_SUPABASE_KEY!,
    {
      global: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    },
  );
}
