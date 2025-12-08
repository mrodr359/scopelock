export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            ScopeLock
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            The Proposal → Project bridge that ends scope creep forever.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-8">
          <h2 className="text-xl font-semibold text-slate-900">
            Coming Soon
          </h2>
          <p className="mt-4 text-slate-600">
            Week 1 Foundation & Onboarding in progress. Check back soon.
          </p>
        </div>
      </main>
    </div>
  );
}
