"use server";

import { createClient } from "@/lib/supabase/server";
import { boardSchema } from "@/lib/validations/schemas";
import { revalidatePath, revalidateTag } from "next/cache";
import { Board } from "@/types/app.types";

export async function createBoard(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const name = formData.get("name") as string;
  const parsed = boardSchema.parse({ name });

  const { data, error } = await supabase
    .from("boards")
    .insert({
      name: parsed.name,
      user_id: user.id,
    })
    .select("id, name, created_at")
    .single();

  if (error) throw new Error(error.message);

  // Default columns
  await supabase.from("columns").insert([
    { board_id: data.id, name: "To Do", position: 0 },
    { board_id: data.id, name: "In Progress", position: 1 },
    { board_id: data.id, name: "Done", position: 2 },
  ]);

  revalidateTag(`boards-${user.id}`);
  revalidatePath("/dashboard");
  return data as Board;
}

export async function deleteBoard(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase.from("boards").delete().eq("id", id).eq("user_id", user.id);
  if (error) throw new Error(error.message);

  revalidateTag(`boards-${user.id}`);
  revalidateTag(`columns-${user.id}`);
  revalidateTag(`tasks-${user.id}`);
  revalidatePath("/dashboard");
}
