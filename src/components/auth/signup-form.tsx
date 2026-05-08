"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { signUp } from "@/app/actions/auth.actions";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  displayName: z.string().min(2, "Name must be at least 2 characters"),
});

type FormData = z.infer<typeof schema>;

export function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    const formData = new FormData();
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("displayName", data.displayName);
    try {
      await signUp(formData);
    } catch (err: unknown) {
      setError("root", { message: (err as Error).message });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3" noValidate>
      <div className="flex flex-col gap-[6px]">
        <label htmlFor="displayName" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Display name
        </label>
        <input
          id="displayName"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          className="w-full h-[56px] rounded-xl border border-gray-200
                     bg-white dark:bg-gray-800 dark:border-gray-700
                     px-4 text-base text-gray-900 dark:text-white
                     placeholder:text-gray-400
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition-colors"
          {...register("displayName")}
        />
        {errors.displayName && (
          <p className="text-xs text-red-600">{errors.displayName.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-[6px]">
        <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full h-[56px] rounded-xl border border-gray-200
                     bg-white dark:bg-gray-800 dark:border-gray-700
                     px-4 text-base text-gray-900 dark:text-white
                     placeholder:text-gray-400
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition-colors"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-[6px]">
        <label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          placeholder="Min. 8 characters"
          className="w-full h-[56px] rounded-xl border border-gray-200
                     bg-white dark:bg-gray-800 dark:border-gray-700
                     px-4 text-base text-gray-900 dark:text-white
                     placeholder:text-gray-400
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition-colors"
          {...register("password")}
        />
        {errors.password && (
          <p className="text-xs text-red-600">{errors.password.message}</p>
        )}
      </div>

      {errors.root && (
        <p className="rounded-lg bg-red-50 dark:bg-red-900/20 px-4 py-3 text-sm text-red-700 dark:text-red-400">
          {errors.root.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-[52px] rounded-xl bg-gray-900 dark:bg-white
                   px-4 text-base font-semibold
                   text-white dark:text-gray-900
                   hover:bg-gray-700 dark:hover:bg-gray-100
                   disabled:opacity-50 disabled:cursor-not-allowed
                   active:scale-[0.98] transition-all duration-150
                   focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 shadow-lg"
      >
        {isSubmitting ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
