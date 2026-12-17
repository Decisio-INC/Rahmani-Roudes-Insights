export type ReportStatus = "draft" | "in_review" | "published" | "archived";

export type OfferId =
  | "free_research"
  | "research_report"
  | "individual_membership"
  | "corporate_membership"
  | "executive_intelligence";

export type BillingPeriod = "free" | "one_time" | "annual";
export type CurrencyCode = "EUR" | "USD" | "GBP";
export type UserRole = "customer" | "corporate_admin" | "admin";

export interface Collection {
  slug: string;
  code: string;
  title: string;
  summary: string;
  colorHex: string;
  topics: string[];
  sortOrder: number;
}

export interface Report {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  collectionSlug: string;
  status: ReportStatus;
  isDemo: boolean;
  isExecutiveOnly: boolean;
  editorialPresentation: string;
  questionsAnswered: string[];
  keyTakeaways: string[];
  targetAudience: string[];
  topics: string[];
  format: string;
  pageCount: number | null;
  priceEur: number;
  hasFreeSample: boolean;
  sampleAvailableNow: boolean;
  fullAvailableNow: boolean;
  customPdfFilename?: string | null;
  customSections?: {
    contextSignals?: string;
    emergingModels?: string;
    strategicImplications?: string;
    scenariosForesight?: string;
    recommendations?: string[];
    page2ActionTitle?: string;
    pullQuote?: string;
    page3ActionTitle?: string;
    exhibit1Title?: string;
    exhibit1XAxis?: string;
    exhibit1YAxis?: string;
    exhibit1QuadTopLeft?: string;
    exhibit1QuadTopRight?: string;
    exhibit1Nodes?: [string, string, string, string];
    page4ActionTitle?: string;
    exhibit2Title?: string;
    comparisonColumns?: [string, string, string];
    comparisonRows?: { dimension: string; col1: string; col2: string; col3: string }[];
    page5ActionTitle?: string;
    exhibit3Title?: string;
    exhibit3Lines?: [string, string, string];
    page6ActionTitle?: string;
    recommendationOwners?: [string, string, string];
    recommendationHorizons?: [string, string, string];
    recommendationGates?: [string, string, string];
  } | null;
  aiGeneratedProvider?: string | null;
  coverTheme: string;
  publishedAt: string | null;
  updatedAt: string;
}

export interface Offer {
  id: OfferId;
  slug: string;
  name: string;
  billingPeriod: BillingPeriod;
  priceEur: number;
  maxSeats: number;
  tagline: string;
  features: string[];
  exclusions: string[];
  highlighted: boolean;
  stripePriceEnvKey?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  organization: string;
  role: UserRole;
  passwordHash?: string;
  stripeCustomerId?: string;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string | null;
  email: string;
  offerId: OfferId;
  reportSlug: string | null;
  amountEur: number;
  vatRate: number;
  currency: CurrencyCode;
  status: "pending" | "paid" | "failed" | "refunded";
  stripeSessionId: string | null;
  invoiceNumber: string;
  isSandbox: boolean;
  createdAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  offerId: OfferId;
  status: "active" | "past_due" | "canceled" | "expired";
  stripeSubscriptionId: string | null;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  createdAt: string;
}

export interface Entitlement {
  id: string;
  userId: string;
  reportSlug: string;
  source: "purchase" | "subscription" | "corporate_seat" | "admin_grant";
  grantedAt: string;
  expiresAt: string | null;
}

export interface CorporateSeat {
  id: string;
  email: string;
  fullName: string;
  assignedAt: string;
}

export interface CorporateLicense {
  id: string;
  ownerUserId: string;
  subscriptionId: string;
  organizationName: string;
  maxSeats: number;
  status: "active" | "suspended" | "expired";
  seats: CorporateSeat[];
  createdAt: string;
}

export interface FreeSampleRequest {
  id: string;
  email: string;
  fullName: string;
  organization: string;
  reportSlug: string;
  deliveredAt: string;
}

export interface EditorialPage {
  slug: string;
  title: string;
  subtitle: string;
  bodyMarkdown: string;
  updatedAt: string;
}

export interface AnalyticsEvent {
  id: string;
  eventType:
    | "page_view"
    | "sample_download"
    | "checkout_started"
    | "purchase_completed"
    | "subscription_started"
    | "subscription_canceled"
    | "report_download";
  path: string;
  reportSlug?: string;
  referrer?: string;
  metadata?: Record<string, string | number | boolean>;
  createdAt: string;
}

export interface RRIStoreData {
  collections: Collection[];
  reports: Report[];
  offers: Offer[];
  users: UserProfile[];
  orders: Order[];
  subscriptions: Subscription[];
  entitlements: Entitlement[];
  corporateLicenses: CorporateLicense[];
  freeSampleRequests: FreeSampleRequest[];
  editorialPages: EditorialPage[];
  analyticsEvents: AnalyticsEvent[];
  processedWebhookIds: string[];
}
