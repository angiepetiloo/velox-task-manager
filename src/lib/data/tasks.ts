import { unstable_cache } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export function getCachedColumnTasks(userId: string, columnId: string) {
  return unstable_cache(
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("tasks")
        .select("id, title, description, priority, position, column_id, due_date")
        .eq("column_id", columnId)
        .order("position", { ascending: true });
      if (error) throw new Error(error.message);
      return data ?? [];
    },
    ["tasks", userId, columnId],
    {
      tags: [`tasks-${userId}`],
      revalidate: 30, // Safety net TTL
    }
  );
}
