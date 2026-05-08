"use server";

import { createClient } from "@/lib/supabase/server";
import { signupSchema, loginSchema } from "@/lib/validations/schemas";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function login(formData: FormData, redirectTo?: string) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const parsed = loginSchema.parse({ email, password });

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.email,
    password: parsed.password,
  });

  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  redirect(redirectTo || "/dashboard");
}

export async function signUp(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const displayName = formData.get("displayName") as string;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { 
        full_name: displayName,
        display_name: displayName
      },
    },
  });

  if (error) throw new Error(error.message);
  if (!data.user) throw new Error("Signup failed. Please try again.");

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signInWithGoogle(redirectTo?: string) {
  const supabase = await createClient();
  const origin = process.env.NEXT_PUBLIC_SITE_URL!;
  
  // Use a clean callback URL for Supabase redirect
  const callbackUrl = `${origin}/api/auth/callback`;
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: callbackUrl,
    },
  });

  if (error) throw new Error(error.message);
  if (data.url) redirect(data.url);
}

export async function logout() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    // Clear all user-scoped cache before signing out
    revalidateTag(`boards-${user.id}`);
    revalidateTag(`columns-${user.id}`);
    revalidateTag(`tasks-${user.id}`);
    revalidateTag(`profile-${user.id}`);
  }

  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
