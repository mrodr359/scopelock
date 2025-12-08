"use client";

/**
 * Stripe Checkout Page
 * SPEC.md Feature 1: Agency Onboarding → Stripe Checkout
 * Redirects to Stripe Checkout Session for subscription
 * Week 1: Implement full Stripe integration
 */

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getBrowserClient } from "@/lib/supabase-client";
import { Button } from "@/components/Button";
import { Card, CardBody, CardHeader } from "@/components/Card";
import { formatCents } from "@/lib/utils";
import { PRICING } from "@/lib/constants";

export default function CheckoutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);

    try {
      const supabase = getBrowserClient();
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        throw new Error("Not authenticated");
      }

      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      
      const response = await fetch(
        `${supabaseUrl}/functions/v1/create-checkout-session`,
        {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID,
          }),
        }
      );

      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(error || "Failed to create checkout session");
      }

      const { sessionUrl } = await response.json();
      window.location.href = sessionUrl;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An error occurred during checkout"
      );
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-slate-900">ScopeLock</h1>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-slate-900">
              Choose Your Plan
            </h2>
          </CardHeader>
          <CardBody className="space-y-6">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                {error}
              </div>
            )}

            <div className="rounded-lg border border-blue-200 bg-blue-50 p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Growth</h3>
                <p className="mt-1 text-slate-600">
                  Unlimited projects & scope protection
                </p>
              </div>

              <div className="mb-6">
                <div className="text-4xl font-bold text-slate-900">
                  {formatCents(PRICING.GROWTH_MONTHLY_CENTS)}
                </div>
                <p className="mt-1 text-slate-600">/month, billed monthly</p>
              </div>

              <ul className="mb-6 space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span> Unlimited projects
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span> AI proposal generator
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span> Scope protection
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span> PM integrations
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span> Change orders
                </li>
              </ul>

              <Button
                variant="primary"
                size="md"
                loading={loading}
                onClick={handleCheckout}
                className="w-full"
              >
                {loading ? "Redirecting to Stripe..." : "Start Free Trial"}
              </Button>

              <p className="mt-4 text-center text-xs text-slate-500">
                Free 14-day trial, cancel anytime
              </p>
            </div>
          </CardBody>
        </Card>

        <p className="mt-6 text-center text-sm text-slate-600">
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Back to signup
          </button>
        </p>
      </main>
    </div>
  );
}
