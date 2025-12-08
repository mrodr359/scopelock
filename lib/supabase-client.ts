"use client";

import { createBrowserClient } from "@supabase/ssr";
import { useEffect, useState } from "react";
import type { Database } from "@/lib/database.types";

let browserClient: ReturnType<typeof createBrowserClient<Database>> | null =
  null;

function getBrowserClient() {
  if (browserClient) {
    return browserClient;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY"
    );
  }

  browserClient = createBrowserClient<Database>(url, key);
  return browserClient;
}

/**
 * Hook for client-side Supabase operations
 * Use in client components only (marked with "use client")
 */
export function useSupabase() {
  const [client, setClient] = useState<
    ReturnType<typeof createBrowserClient<Database>> | null
  >(null);

  useEffect(() => {
    setClient(getBrowserClient());
  }, []);

  return client;
}

export { getBrowserClient };
