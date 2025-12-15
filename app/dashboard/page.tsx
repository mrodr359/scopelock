import { createClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import { DashboardHeader } from "@/components/DashboardHeader";
import { WelcomeBanner } from "@/components/WelcomeBanner";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: agency } = await supabase
    .from("agency")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader agencyName={agency?.name || "Dashboard"} />
      
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <WelcomeBanner agencyName={agency?.name || ""} />
        
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-600">Total $ Protected</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">$0.00</p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-600">Active Projects</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">0</p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-600">Avg Scope Complete</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">0%</p>
          </div>
        </div>
      </main>
    </div>
  );
}
