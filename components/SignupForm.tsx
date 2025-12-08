"use client";

/**
 * Signup Form Component
 * SPEC.md Feature 1: Agency Onboarding → Sign up + Stripe Checkout
 * CONSTITUTION.md Rule 21: Tests for auth flow required
 */

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getBrowserClient } from "@/lib/supabase-client";
import { Button } from "@/components/Button";
import { cn } from "@/lib/utils";

interface SignupFormProps {
  onSuccess?: () => void;
}

export function SignupForm({ onSuccess }: SignupFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = getBrowserClient();

      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            agencyName,
          },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      if (!data.user) {
        setError("Failed to create user");
        setLoading(false);
        return;
      }

      // Sign in immediately after signup to establish session
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
        setLoading(false);
        return;
      }

      const { error: agencyError } = await supabase
        .from("agency")
        .insert({
          id: data.user.id,
          name: agencyName,
          default_hourly_rate_cents: 12000,
        } as any);

      if (agencyError) {
        setError(agencyError.message);
        setLoading(false);
        return;
      }

      onSuccess?.();
      router.push("/checkout");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An error occurred during signup"
      );
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-900">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={cn(
            "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2",
            "focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
          )}
          placeholder="founder@agency.com"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-slate-900">
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={cn(
            "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2",
            "focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
          )}
          placeholder="••••••••"
        />
      </div>

      <div>
        <label htmlFor="agencyName" className="block text-sm font-medium text-slate-900">
          Agency Name
        </label>
        <input
          id="agencyName"
          type="text"
          required
          value={agencyName}
          onChange={(e) => setAgencyName(e.target.value)}
          className={cn(
            "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2",
            "focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
          )}
          placeholder="Acme Design Co"
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="md"
        loading={loading}
        className="w-full"
      >
        {loading ? "Creating account..." : "Create Account"}
      </Button>

      <p className="text-center text-sm text-slate-600">
        Already have an account?{" "}
        <a href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
          Sign in
        </a>
      </p>
    </form>
  );
}
