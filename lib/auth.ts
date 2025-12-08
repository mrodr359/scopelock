/**
 * Auth utility functions
 * SPEC.md Feature 1: Supabase Auth with Google + GitHub
 */

import { createClient } from "@/lib/supabase-server";
import type { User } from "@supabase/supabase-js";

/**
 * Get the current authenticated user
 */
export async function getCurrentUser(): Promise<User | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user || null;
}

/**
 * Sign out the current user
 */
export async function signOutUser(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
}

/**
 * Check if user has an agency profile (subscription + full profile)
 * Used for onboarding flow gate
 */
export async function hasAgencyProfile(
  userId: string
): Promise<{ hasProfile: boolean; agencyId: string | null }> {
  const supabase = await createClient();

  // Query auth_user_metadata to see if profile is complete
  // This is a placeholder - actual implementation will check subscription table
  const { data: subscription } = await supabase
    .from("subscription")
    .select("agency_id")
    .eq("agency_id", userId)
    .single();

  return {
    hasProfile: !!subscription,
    agencyId: subscription?.agency_id || null,
  };
}
