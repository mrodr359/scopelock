/**
 * Client Portal (Stub)
 * SPEC.md Feature 6: Out-of-Scope Detection & Change Orders
 * Public client view of proposal scope
 * Route: /p/[projectId]
 */

interface ClientPortalProps {
  params: {
    projectId: string;
  };
}

export default function ClientPortal({ params }: ClientPortalProps) {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-200">
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-slate-900">Project Scope</h1>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-slate-600">
            Client portal for project {params.projectId}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Week 4 delivery: View scope + "Request Addition" button
          </p>
        </div>
      </main>
    </div>
  );
}
