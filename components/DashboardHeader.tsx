"use client";

import { useRouter } from "next/navigation";
import { getBrowserClient } from "@/lib/supabase-client";
import { Button } from "@/components/Button";

interface DashboardHeaderProps {
  agencyName: string;
}

export function DashboardHeader({ agencyName }: DashboardHeaderProps) {
  const router = useRouter();

  async function handleLogout() {
    const supabase = getBrowserClient();
    await supabase.auth.signOut();
    router.push("/");
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">ScopeLock</h1>
            <p className="text-sm text-slate-600">{agencyName}</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
