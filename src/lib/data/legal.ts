export interface LegalDoc {
  slug: string;
  title: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: "terms",
    title: "Terms and Conditions of Sale & Use",
    summary:
      "Governing international access, single-report purchases, and annual memberships operated from France by Rahmani-Roudès Insights.",
    sections: [
      {
        heading: "1. Publisher & Scope",
        body: "Rahmani-Roudès Insights is a digital strategic research publishing platform operated from France. These Terms govern all free sample requests, single PDF report purchases, and annual Individual, Corporate, and Executive Intelligence subscriptions.",
      },
      {
        heading: "2. Standardized Digital Deliverables",
        body: "All offers are strictly standardized digital publications and access licenses. Purchases do not include bespoke advisory, consulting engagements, meetings, or custom commissioned studies.",
      },
      {
        heading: "3. Pricing, Taxes & Automated Billing",
        body: "Base prices are denominated in EUR excluding VAT unless stated otherwise. Applicable French, European Union, or cross-border VAT and B2B reverse-charge rules are applied automatically via Stripe Tax at checkout.",
      },
      {
        heading: "4. Governing Law",
        body: "Subject to mandatory consumer protection rules in the customer's country of residence where applicable, these Terms are governed by French law.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy (GDPR)",
    summary:
      "Minimal personal data processing aligned with EU General Data Protection Regulation (GDPR) and French CNIL standards.",
    sections: [
      {
        heading: "1. Data Minimization",
        body: "We collect only the personal data strictly necessary to authenticate accounts, deliver requested PDF excerpts, issue compliant invoices, and manage subscription entitlements (name, email, organization, billing metadata).",
      },
      {
        heading: "2. Payment Security",
        body: "All payment card processing is delegated directly to Stripe. Rahmani-Roudès Insights never stores full card numbers or CVC codes.",
      },
      {
        heading: "3. Analytics & Retention",
        body: "First-party usage telemetry tracks aggregate visitor paths and catalog downloads without invasive cross-site behavioral profiling. You may request export or deletion of your account data at any time.",
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    summary:
      "Strictly necessary authentication cookies and minimal privacy-respecting measurement.",
    sections: [
      {
        heading: "1. Essential Session Cookies",
        body: "We use an HTTP-only, signed session cookie (`rri_session`) strictly required to keep authenticated users signed in to their customer library and admin workspace.",
      },
      {
        heading: "2. Optional Advertising & Third-Party Trackers",
        body: "No third-party advertising cookies are loaded by default. Should optional campaign attribution tools be enabled later, explicit consent controls must be presented before activation in EU/EEA jurisdictions.",
      },
    ],
  },
  {
    slug: "refund",
    title: "Refund & Cancellation Policy",
    summary:
      "Clear rules for immediate digital PDF delivery, EU withdrawal waiver, and self-serve annual subscription cancellation.",
    sections: [
      {
        heading: "1. Digital Content Immediate Delivery",
        body: "Single PDF reports and sample excerpts are delivered digitally immediately after checkout. Under EU consumer law (Article L221-28 of the French Consumer Code), where immediate digital download begins with explicit consent, the statutory 14-day withdrawal right does not apply once access has started.",
      },
      {
        heading: "2. Annual Membership Cancellation",
        body: "Annual Individual, Corporate, and Executive subscriptions renew automatically unless canceled prior to the renewal date inside your Customer Account. Cancellation stops future billing while preserving access until the end of the paid period.",
      },
      {
        heading: "3. Administrative Refunds",
        body: "Duplicate charges or verified technical delivery failures may be refunded directly by administration via Stripe.",
      },
    ],
  },
  {
    slug: "license",
    title: "License Terms",
    summary:
      "Usage rights distinguishing Individual, Corporate (up to 10 named users), and Executive Intelligence internal organizational licenses.",
    sections: [
      {
        heading: "1. Individual License (Single Report & Individual Membership)",
        body: "Grants a non-exclusive, non-transferable right to download and read acquired PDFs for a single named individual. Redistribution, public posting, or external resale is prohibited.",
      },
      {
        heading: "2. Corporate Membership License (Up to 10 Named Users)",
        body: "Grants internal organizational access for up to 10 named employees managed via the Corporate Seat portal. Sharing login credentials or external distribution outside the licensed legal entity is prohibited.",
      },
      {
        heading: "3. Executive Intelligence License",
        body: "Grants internal organizational access across executive dossiers and comparative benchmarks within the subscribing legal entity, subject to seat limits and anti-redistribution terms.",
      },
    ],
  },
  {
    slug: "notice",
    title: "Legal Notice (Mentions Légales)",
    summary:
      "Statutory publishing and hosting disclosures required for commercial operation from France.",
    sections: [
      {
        heading: "1. Publisher Information",
        body: "Platform: Rahmani-Roudès Insights (Independent Strategic Research & Organizational Intelligence). Before commercial launch, update this notice with your registered French legal entity name, SIRET/RCS number, registered office address, publication director, and contact email.",
      },
      {
        heading: "2. Infrastructure & Hosting",
        body: "Designed for deployment on Next.js-compatible cloud infrastructure with PostgreSQL/Supabase data persistence and Stripe payment processing.",
      },
    ],
  },
];

export function getLegalDoc(slug: string): LegalDoc | null {
  return LEGAL_DOCS.find((d) => d.slug === slug) ?? null;
}
