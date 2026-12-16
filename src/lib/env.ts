export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function isStripeWebhookConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET);
}

export function getSessionSecret(): string {
  return (
    process.env.APP_SESSION_SECRET ||
    "rri-local-dev-session-secret-change-before-production-deployment"
  );
}

export function getBootstrapAdminConfig() {
  return {
    email: (process.env.RRI_ADMIN_EMAIL || "admin@rahmani-roudes.example").toLowerCase(),
    password: process.env.RRI_ADMIN_PASSWORD || "ChangeMe-Admin-2026!",
  };
}
