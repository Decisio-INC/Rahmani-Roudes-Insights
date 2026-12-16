# Rahmani-Roudès Insights

**Independent Strategic Research & Organizational Intelligence**  
*Understand what is changing. Anticipate what comes next.*

---

## Implemented Architecture

- **Frontend & Server Backend:** Next.js App Router, React 19, TypeScript, Tailwind CSS v4.
- **Editorial Design System:** HBR-inspired editorial layout (`#14253A` Deep Navy, `#EAE5DA` Warm Ivory, `#657B8D` Slate Blue, `#30343B` Charcoal, `#9E1B1B` Editorial Crimson accent, `Libre Baskerville` + `Inter`).
- **Research Taxonomy:** 6 core collections, 10 initial catalog reports, 5-stage **RRI Research Framework** (`SCAN → ANALYZE → DECODE → ANTICIPATE → TRANSLATE`), and 11-section PDF template engine.
- **Commercial Offers:** Free Research (€0), Research Reports (€79), Individual Membership (€299/yr), Corporate Membership (€1,490/yr, up to 10 named seats), Executive Intelligence (€3,900/yr).
- **Payments & Automation:** Stripe Checkout + verified idempotent webhooks (`/api/webhooks/stripe`) + optional n8n & Resend dispatchers. Runs in explicit **Local Sandbox Mode** when Stripe/Supabase keys are omitted.
- **Private PDF Delivery:** Headless Chromium/Edge PDF generation from the 11-section RRI template + private uploads served exclusively via short-lived HMAC-signed download tokens (`/api/files/download`).
- **Database Schema:** Complete PostgreSQL + Row Level Security migration in `supabase/migrations/001_init.sql`.

---

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Default Bootstrap Admin (Local Sandbox)
- Email: `admin@rahmani-roudes.example` (override via `RRI_ADMIN_EMAIL`)
- Password: `ChangeMe-Admin-2026!` (override via `RRI_ADMIN_PASSWORD`)

---

## Production Configuration

1. **Supabase:** Create a project, run `supabase/migrations/001_init.sql`, create private storage bucket `rri-reports-private`, and set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`.
2. **Stripe:** Set `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, and `STRIPE_WEBHOOK_SECRET` pointing to `/api/webhooks/stripe` (`checkout.session.completed`, `customer.subscription.deleted`, `invoice.payment_failed`).
3. **Security:** Generate a strong 32+ character `APP_SESSION_SECRET` and rotate `RRI_ADMIN_PASSWORD`.
