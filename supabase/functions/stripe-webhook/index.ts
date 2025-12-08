// Stripe webhook handler (Edge Function)
// SPEC.md Feature 1: Agency Onboarding → Stripe Checkout + webhook
// Handles: customer.subscription.created, .updated, .deleted
// CONSTITUTION.md Rule 21: Tests required for money handling

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.1";

const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
const stripeWebhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET") || "";

interface StripeEvent {
  type: string;
  data: {
    object: {
      id: string;
      customer: string;
      status: string;
      current_period_start: number;
      current_period_end: number;
      metadata?: Record<string, string>;
    };
  };
}

async function handleStripeWebhook(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
    });
  }

  try {
    const signature = req.headers.get("stripe-signature") || "";
    if (!signature) {
      return new Response(JSON.stringify({ error: "Missing signature" }), {
        status: 401,
      });
    }

    const body = await req.text();

    // TODO: Week 1 - Implement Stripe signature verification
    // const event = await stripe.webhooks.constructEventAsync(
    //   body,
    //   signature,
    //   stripeWebhookSecret
    // );

    const event = JSON.parse(body) as StripeEvent;

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    switch (event.type) {
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object;

        // CONSTITUTION.md Rule 4: All money in cents
        // CONSTITUTION.md Rule 5: Immutable snapshots
        const { error } = await supabase
          .from("subscription")
          .upsert(
            {
              stripe_subscription_id: subscription.id,
              stripe_customer_id: subscription.customer,
              status: subscription.status,
              current_period_start: new Date(
                subscription.current_period_start * 1000
              ).toISOString(),
              current_period_end: new Date(
                subscription.current_period_end * 1000
              ).toISOString(),
            },
            {
              onConflict: "stripe_subscription_id",
            }
          );

        if (error) {
          console.error("Error upserting subscription:", error);
          return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
          });
        }

        return new Response(JSON.stringify({ success: true }), {
          status: 200,
        });
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        const { error } = await supabase
          .from("subscription")
          .update({ status: "canceled" })
          .eq("stripe_subscription_id", subscription.id);

        if (error) {
          console.error("Error canceling subscription:", error);
          return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
          });
        }

        return new Response(JSON.stringify({ success: true }), {
          status: 200,
        });
      }

      default:
        return new Response(JSON.stringify({ received: true }), {
          status: 200,
        });
    }
  } catch (error) {
    console.error("Webhook error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
    });
  }
}

Deno.serve(handleStripeWebhook);
