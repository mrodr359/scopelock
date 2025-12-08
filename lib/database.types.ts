/**
 * Shared Supabase Database Types
 * Generated from schema and kept in sync with migrations
 * CONSTITUTION.md Rules 4, 6, 7: All monetary values in cents, UUIDs, immutable snapshots
 */

export type UUID = string & { readonly __brand: "UUID" };

export interface Agency {
  id: UUID;
  name: string;
  default_hourly_rate_cents: number; // RULE 4: Always cents
  default_terms: string | null;
  logo_url: string | null;
  brand_color: string | null;
  preferred_pm_tool: "jira" | "asana" | "trello" | null;
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: UUID;
  agency_id: UUID;
  stripe_customer_id: string;
  stripe_subscription_id: string | null;
  status: "active" | "canceled" | "past_due" | "unpaid";
  plan_type: "growth";
  current_period_start: string | null;
  current_period_end: string | null;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: UUID;
  agency_id: UUID;
  name: string;
  client_name: string;
  client_email: string;
  raw_scope: string; // RULE 17: Never stale, always fresh from DB
  status: "draft" | "approved" | "completed";
  created_at: string;
  updated_at: string;
}

export interface ScopeRecord {
  id: UUID;
  project_id: UUID;
  frozen_scope: string; // RULE 5: Immutable after signing
  scope_numbering: Record<string, string>[]; // JSON array of {id, title, status}
  locked_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ChangeOrder {
  id: UUID;
  project_id: UUID;
  additional_hours: number;
  cost_cents: number; // RULE 4: Always cents
  status: "draft" | "signed" | "rejected";
  signed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PMIntegration {
  id: UUID;
  agency_id: UUID;
  pm_tool: "jira" | "asana" | "trello";
  api_token_encrypted: string; // RULE 11: Never in code, in edge config
  workspace_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface PMTask {
  id: UUID;
  project_id: UUID;
  pm_tool: "jira" | "asana" | "trello";
  pm_task_id: string;
  pm_task_url: string;
  scope_ref: string; // e.g., "4.2"
  title: string;
  created_at: string;
}

export type Database = {
  public: {
    Tables: {
      agency: { Row: Agency; Insert: Omit<Agency, "id" | "created_at" | "updated_at">; Update: Partial<Omit<Agency, "id" | "created_at" | "updated_at">> };
      subscription: { Row: Subscription; Insert: Omit<Subscription, "id" | "created_at" | "updated_at">; Update: Partial<Omit<Subscription, "id" | "created_at" | "updated_at">> };
      project: { Row: Project; Insert: Omit<Project, "id" | "created_at" | "updated_at">; Update: Partial<Omit<Project, "id" | "created_at" | "updated_at">> };
      scope_record: { Row: ScopeRecord; Insert: Omit<ScopeRecord, "id" | "created_at" | "updated_at">; Update: Partial<Omit<ScopeRecord, "id" | "created_at" | "updated_at">> };
      change_order: { Row: ChangeOrder; Insert: Omit<ChangeOrder, "id" | "created_at" | "updated_at">; Update: Partial<Omit<ChangeOrder, "id" | "created_at" | "updated_at">> };
      pm_integration: { Row: PMIntegration; Insert: Omit<PMIntegration, "id" | "created_at" | "updated_at">; Update: Partial<Omit<PMIntegration, "id" | "created_at" | "updated_at">> };
      pm_task: { Row: PMTask; Insert: Omit<PMTask, "id" | "created_at">; Update: never };
    };
  };
};
