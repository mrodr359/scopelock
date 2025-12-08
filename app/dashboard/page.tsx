import { createClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";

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
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          {agency?.name || "Dashboard"}
        </h1>
        <p className="mt-2 text-lg text-slate-600">
          Manage your scope and protect your margins
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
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
    </div>
  );
}
