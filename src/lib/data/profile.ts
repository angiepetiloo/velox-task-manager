import { unstable_cache } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export function getCachedUserProfile(userId: string) {
  return unstable_cache(
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("profiles")
        .select("id, display_name, avatar_url, created_at")
        .eq("id", userId)
        .single();
      if (error) throw new Error(error.message);
      return data;
    },
    ["profile", userId],
    {
      tags: [`profile-${userId}`],
    }
  );
}
