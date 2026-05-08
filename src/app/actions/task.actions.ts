"use server";

import { createClient } from "@/lib/supabase/server";
import { taskSchema } from "@/lib/validations/schemas";
import { revalidatePath, revalidateTag } from "next/cache";
import { Task, Column, Priority } from "@/types/app.types";

export async function createTask(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  
  const title = formData.get("title") as string;
  const columnId = formData.get("columnId") as string;
  const priority = formData.get("priority") as Priority;
  const boardId = formData.get("boardId") as string;

  const parsed = taskSchema.parse({ title, columnId, priority });

  // Get max position
  const { data: currentTasks } = await supabase
    .from("tasks")
    .select("position")
    .eq("column_id", parsed.columnId)
    .order("position", { ascending: false })
    .limit(1);

  const nextPosition = (currentTasks?.[0]?.position ?? -1) + 1;

  const { data, error } = await supabase
    .from("tasks")
    .insert({
      title: parsed.title,
      column_id: parsed.columnId,
      priority: parsed.priority,
      position: nextPosition,
    })
    .select("id, title, description, priority, position, column_id, due_date")
    .single();

  if (error) throw new Error(error.message);

  revalidateTag(`tasks-${user.id}`);
  revalidatePath(`/dashboard/board/${boardId}`);
  return data;
}

export async function updateTaskPosition(
  taskId: string,
  columnId: string,
  position: number,
  boardId: string
) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("tasks")
    .update({ column_id: columnId, position: position })
    .eq("id", taskId);

  if (error) throw new Error(error.message);

  revalidateTag(`tasks-${user.id}`);
  revalidatePath(`/dashboard/board/${boardId}`);
}

export async function deleteTask(id: string, boardId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase.from("tasks").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidateTag(`tasks-${user.id}`);
  revalidatePath(`/dashboard/board/${boardId}`);
}
