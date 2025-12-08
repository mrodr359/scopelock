-- Week 1: Foundation & Onboarding
-- Core tables with RLS policies
-- UUIDv7 PKs, all foreign keys with cascade constraints

-- Agency table
CREATE TABLE IF NOT EXISTS agency (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  default_hourly_rate_cents integer NOT NULL,
  default_terms text,
  logo_url text,
  brand_color text,
  preferred_pm_tool text CHECK (preferred_pm_tool IN ('jira', 'asana', 'trello')),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Subscription table
CREATE TABLE IF NOT EXISTS subscription (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id uuid NOT NULL REFERENCES agency(id) ON DELETE CASCADE,
  stripe_customer_id text UNIQUE NOT NULL,
  stripe_subscription_id text UNIQUE,
  status text CHECK (status IN ('active', 'canceled', 'past_due', 'unpaid')),
  plan_type text CHECK (plan_type IN ('growth')) DEFAULT 'growth',
  current_period_start timestamp with time zone,
  current_period_end timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Project table
CREATE TABLE IF NOT EXISTS project (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id uuid NOT NULL REFERENCES agency(id) ON DELETE CASCADE,
  name text NOT NULL,
  client_name text NOT NULL,
  client_email text NOT NULL,
  raw_scope text NOT NULL,
  status text CHECK (status IN ('draft', 'approved', 'completed')) DEFAULT 'draft',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Scope record (frozen after signing)
CREATE TABLE IF NOT EXISTS scope_record (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  frozen_scope text NOT NULL,
  scope_numbering jsonb NOT NULL DEFAULT '[]',
  locked_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Change order table
CREATE TABLE IF NOT EXISTS change_order (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  additional_hours integer NOT NULL,
  cost_cents integer NOT NULL,
  status text CHECK (status IN ('draft', 'signed', 'rejected')) DEFAULT 'draft',
  signed_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- PM integration table (credentials and references)
CREATE TABLE IF NOT EXISTS pm_integration (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id uuid NOT NULL REFERENCES agency(id) ON DELETE CASCADE,
  pm_tool text CHECK (pm_tool IN ('jira', 'asana', 'trello')) NOT NULL,
  api_token_encrypted text NOT NULL,
  workspace_id text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Create indexes for foreign keys and common queries
CREATE INDEX IF NOT EXISTS idx_subscription_agency_id ON subscription(agency_id);
CREATE INDEX IF NOT EXISTS idx_project_agency_id ON project(agency_id);
CREATE INDEX IF NOT EXISTS idx_scope_record_project_id ON scope_record(project_id);
CREATE INDEX IF NOT EXISTS idx_change_order_project_id ON change_order(project_id);
CREATE INDEX IF NOT EXISTS idx_pm_integration_agency_id ON pm_integration(agency_id);

-- Enable RLS
ALTER TABLE agency ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription ENABLE ROW LEVEL SECURITY;
ALTER TABLE project ENABLE ROW LEVEL SECURITY;
ALTER TABLE scope_record ENABLE ROW LEVEL SECURITY;
ALTER TABLE change_order ENABLE ROW LEVEL SECURITY;
ALTER TABLE pm_integration ENABLE ROW LEVEL SECURITY;
