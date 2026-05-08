import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { LoginForm } from "@/components/auth/login-form";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in — Velox",
  description: "Sign in to your Velox workspace.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string; error?: string }>;
}) {
  const { redirectTo = "/dashboard", error } = await searchParams;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center
                     px-4 py-10 bg-gray-50 dark:bg-gray-950">
      <div className="w-full max-w-sm flex flex-col gap-5
                      bg-white dark:bg-gray-900
                      rounded-2xl border border-gray-100 dark:border-gray-800
                      px-6 py-8 shadow-sm">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-[22px] font-bold text-gray-900 dark:text-white leading-tight">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Sign in to your workspace.
          </p>
        </div>

        {/* OAuth error */}
        {error === "oauth_failed" && (
          <p className="rounded-xl bg-red-50 dark:bg-red-900/20 px-4 py-3
                        text-sm text-red-700 dark:text-red-400 font-medium">
            Google sign-in failed. Please try again.
          </p>
        )}

        {/* Google */}
        <GoogleSignInButton redirectTo={redirectTo} label="Continue with Google" />

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
          <span className="text-xs text-gray-400">or sign in with email</span>
          <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
        </div>

        {/* Email form */}
        <LoginForm redirectTo={redirectTo} />

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          No account?{" "}
          <Link href="/signup"
                className="font-semibold text-blue-600 hover:underline">
            Sign up free
          </Link>
        </p>

      </div>
    </main>
  );
}
