/**
 * Application Constants
 * SPEC.md Feature 1: Pricing is Growth ($299/mo)
 */

export const PRICING = {
  GROWTH_MONTHLY_CENTS: 29900, // $299.00
  CURRENCY: "USD",
} as const;

export const PM_TOOLS = ["jira", "asana", "trello"] as const;
export type PMTool = (typeof PM_TOOLS)[number];

export const PROJECT_STATUS = ["draft", "approved", "completed"] as const;
export type ProjectStatus = (typeof PROJECT_STATUS)[number];

export const CHANGE_ORDER_STATUS = ["draft", "signed", "rejected"] as const;
export type ChangeOrderStatus = (typeof CHANGE_ORDER_STATUS)[number];

export const SUBSCRIPTION_STATUS = [
  "active",
  "canceled",
  "past_due",
  "unpaid",
] as const;
export type SubscriptionStatus = (typeof SUBSCRIPTION_STATUS)[number];

/**
 * Scope Reference Format: X.Y (e.g., "4.2")
 * Used in PM task labels and change order references
 */
export const SCOPE_REF_PATTERN = /^\d+\.\d+$/;

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  SIGNUP: "/signup",
  DASHBOARD: "/dashboard",
  CLIENT_PORTAL: (projectId: string) => `/p/${projectId}`,
} as const;
