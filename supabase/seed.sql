-- Seed data for local development
-- WARNING: This is development data only. Stripe IDs are fake.

-- Insert test agency
INSERT INTO agency (id, name, default_hourly_rate_cents, default_terms, logo_url, brand_color, preferred_pm_tool)
VALUES (
  'f47ac10b-58cc-4372-a567-0e02b2c3d479'::uuid,
  'Test Agency',
  12000,
  'Standard T&Cs apply',
  'https://via.placeholder.com/200',
  '#3b82f6',
  'jira'
) ON CONFLICT DO NOTHING;

-- Insert test subscription
INSERT INTO subscription (id, agency_id, stripe_customer_id, stripe_subscription_id, status, plan_type)
VALUES (
  '9d8e7c6b-5a4f-4e2d-b1c0-e9f8d7c6b5a4'::uuid,
  'f47ac10b-58cc-4372-a567-0e02b2c3d479'::uuid,
  'cus_test_development',
  'sub_test_development',
  'active',
  'growth'
) ON CONFLICT DO NOTHING;

-- Insert test project
INSERT INTO project (id, agency_id, name, client_name, client_email, raw_scope, status)
VALUES (
  '7d9e8c7b-6a5f-4e3d-c2d1-f0g9e8h7i6j5'::uuid,
  'f47ac10b-58cc-4372-a567-0e02b2c3d479'::uuid,
  'Test Project',
  'Test Client',
  'client@example.com',
  'Build a simple web application with authentication and dashboard.',
  'draft'
) ON CONFLICT DO NOTHING;
