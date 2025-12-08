/**
 * Supabase Edge Function Configuration
 * README for /supabase/functions
 *
 * Edge Functions are Deno-based TypeScript functions that run close to your database.
 * All backend logic runs here per CONSTITUTION.md Rule 14.
 *
 * Supported functions (Week 1-5):
 * - stripe-webhook: Handles subscription lifecycle events
 * - generate-proposal: Claude 3.5 Sonnet → structured proposal JSON (Week 2)
 * - evaluate-request: RAG + Claude → IN_SCOPE|AMBIGUOUS|OUT_OF_SCOPE (Week 4)
 * - create-pm-task: Native Jira/Asana/Trello API calls (Week 3)
 *
 * Environment Variables (set in Supabase Edge Function config):
 * - SUPABASE_URL
 * - SUPABASE_SERVICE_ROLE_KEY
 * - STRIPE_WEBHOOK_SECRET
 * - ANTHROPIC_API_KEY (Claude)
 * - PANDADOC_API_KEY
 *
 * Deployment:
 * supabase functions deploy stripe-webhook
 */
