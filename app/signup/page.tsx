import { SignupForm } from "@/components/SignupForm";

/**
 * Public Signup Page
 * SPEC.md Feature 1: Agency Onboarding → Supabase Auth + Stripe Checkout
 * Week 1: Implement full signup + subscription flow
 */

export const metadata = {
  title: "Sign Up - ScopeLock",
  description: "Create your agency account and start protecting your scope",
};

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">ScopeLock</h1>
          <p className="mt-2 text-slate-600">
            Create your agency account to get started
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <SignupForm />
        </div>

        <div className="mt-4 text-center text-xs text-slate-500">
          By signing up, you agree to our Terms & Conditions
        </div>
      </div>
    </div>
  );
}
