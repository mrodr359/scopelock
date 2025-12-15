"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

interface WelcomeBannerProps {
  agencyName: string;
}

export function WelcomeBanner({ agencyName }: WelcomeBannerProps) {
  const searchParams = useSearchParams();
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Show banner if redirected from checkout (payment success)
    const fromCheckout = searchParams.get("from") === "checkout";
    if (fromCheckout) {
      setShow(true);
      // Auto-hide after 10 seconds
      const timer = setTimeout(() => setShow(false), 10000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  if (!show) return null;

  return (
    <div className="rounded-lg border border-green-200 bg-green-50 p-6">
      <div className="flex items-start gap-4">
        <span className="text-4xl">🎉</span>
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-green-900">
            Welcome to ScopeLock, {agencyName}! 🎉
          </h2>
          <p className="mt-2 text-green-800">
            Your subscription is active. You're now protected against scope creep forever.
          </p>
          <button
            onClick={() => setShow(false)}
            className="mt-4 text-sm font-medium text-green-700 hover:text-green-900"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
