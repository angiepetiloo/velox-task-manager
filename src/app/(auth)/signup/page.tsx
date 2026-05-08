import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { SignUpForm } from "@/components/auth/signup-form";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create your account — Velox",
  description: "Sign up to start organizing your work with Velox.",
};

export default function SignUpPage() {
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
            Create account
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Start organizing your work in minutes.
          </p>
        </div>

        {/* Google — fast path */}
        <div className="flex flex-col gap-2">
          <GoogleSignInButton label="Sign up with Google" redirectTo="/dashboard" />
          <p className="text-center text-[11px] font-semibold tracking-widest
                        text-gray-400 uppercase">
            Fastest — no password needed
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
          <span className="text-xs text-gray-400">or sign up with email</span>
          <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
        </div>

        {/* Email form */}
        <SignUpForm />

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <Link href="/login"
                className="font-semibold text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>

      </div>
    </main>
  );
}
