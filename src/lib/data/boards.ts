import { unstable_cache } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export function getCachedUserBoards(userId: string) {
  return unstable_cache(
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("boards")
        .select("id, name, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return data ?? [];
    },
    ["boards", userId],
    {
      tags: [`boards-${userId}`],
    }
  );
}
