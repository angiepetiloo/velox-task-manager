import { unstable_cache } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export function getCachedBoardColumns(userId: string, boardId: string) {
  return unstable_cache(
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("columns")
        .select("id, board_id, name, position")
        .eq("board_id", boardId)
        .order("position", { ascending: true });
      if (error) throw new Error(error.message);
      return data ?? [];
    },
    ["columns", userId, boardId],
    {
      tags: [`columns-${userId}`],
    }
  );
}
