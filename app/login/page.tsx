import { LoginForm } from "@/components/LoginForm";

/**
 * Login Page
 * SPEC.md Feature 1: Agency Onboarding → Supabase Auth
 * Week 1: Implement full auth flow
 */

export const metadata = {
  title: "Sign In - ScopeLock",
  description: "Sign in to your ScopeLock account",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">ScopeLock</h1>
          <p className="mt-2 text-slate-600">
            Sign in to your account to continue
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
