import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import {
  INITIAL_COLLECTIONS,
  INITIAL_EDITORIAL_PAGES,
  INITIAL_OFFERS,
  INITIAL_REPORTS,
} from "@/lib/data/seed";
import { hashPassword, verifyPassword } from "@/lib/auth/crypto";
import { getBootstrapAdminConfig } from "@/lib/env";
import type {
  AnalyticsEvent,
  Collection,
  CorporateLicense,
  EditorialPage,
  Offer,
  OfferId,
  Order,
  Report,
  ReportStatus,
  RRIStoreData,
  Subscription,
  UserProfile,
} from "@/lib/types";

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "rri-data")
  : path.join(process.cwd(), ".data");
const STORE_PATH = path.join(DATA_DIR, "rri-store.json");
let memoryFallbackStore: RRIStoreData | null = null;

function createInitialStore(): RRIStoreData {
  const adminCfg = getBootstrapAdminConfig();
  const adminUser: UserProfile = {
    id: "usr-admin-01",
    email: adminCfg.email,
    fullName: "Platform Administrator",
    organization: "Rahmani-Roudès Insights",
    role: "admin",
    passwordHash: hashPassword(adminCfg.password),
    createdAt: new Date().toISOString(),
  };

  return {
    collections: INITIAL_COLLECTIONS,
    reports: INITIAL_REPORTS,
    offers: INITIAL_OFFERS,
    users: [adminUser],
    orders: [],
    subscriptions: [],
    entitlements: [],
    corporateLicenses: [],
    freeSampleRequests: [],
    editorialPages: INITIAL_EDITORIAL_PAGES,
    analyticsEvents: [],
    processedWebhookIds: [],
  };
}

function ensureStoreFile(): RRIStoreData {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(STORE_PATH)) {
      const initial = createInitialStore();
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), "utf8");
      memoryFallbackStore = initial;
      return initial;
    }
    const raw = fs.readFileSync(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as RRIStoreData;
    memoryFallbackStore = parsed;
    return parsed;
  } catch {
    if (!memoryFallbackStore) {
      memoryFallbackStore = createInitialStore();
    }
    return memoryFallbackStore;
  }
}

function saveStore(data: RRIStoreData): void {
  memoryFallbackStore = data;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmpPath = `${STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf8");
    fs.renameSync(tmpPath, STORE_PATH);
  } catch {
    /* In read-only runtimes without writable disk, keep in-memory store */
  }
}

export function readStore(): RRIStoreData {
  return ensureStoreFile();
}

export function getPublishedReports(includeNonPublished = false): Report[] {
  const store = readStore();
  if (includeNonPublished) return store.reports;
  return store.reports.filter((r) => r.status === "published");
}

export function getReportBySlug(slug: string, includeNonPublished = false): Report | null {
  const store = readStore();
  const found = store.reports.find((r) => r.slug === slug);
  if (!found) return null;
  if (!includeNonPublished && found.status !== "published") return null;
  return found;
}

export function getCollections(): Collection[] {
  return [...readStore().collections].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getCollectionBySlug(slug: string): Collection | null {
  return readStore().collections.find((c) => c.slug === slug) ?? null;
}

export function getOffers(): Offer[] {
  return readStore().offers;
}

export function getOfferById(id: OfferId): Offer | null {
  return readStore().offers.find((o) => o.id === id) ?? null;
}

export function getEditorialPage(slug: string): EditorialPage | null {
  return readStore().editorialPages.find((p) => p.slug === slug) ?? null;
}

export function findUserById(userId: string): UserProfile | null {
  return readStore().users.find((u) => u.id === userId) ?? null;
}

export function findUserByEmail(email: string): UserProfile | null {
  const normalized = email.trim().toLowerCase();
  return readStore().users.find((u) => u.email.toLowerCase() === normalized) ?? null;
}

export function registerUser(input: {
  email: string;
  password: string;
  fullName: string;
  organization?: string;
}): { user?: UserProfile; error?: string } {
  const store = readStore();
  const email = input.email.trim().toLowerCase();
  if (!email || !email.includes("@")) return { error: "Please provide a valid email address." };
  if (input.password.length < 8) return { error: "Password must be at least 8 characters." };
  if (store.users.some((u) => u.email.toLowerCase() === email)) {
    return { error: "An account already exists with this email." };
  }
  const user: UserProfile = {
    id: `usr-${crypto.randomUUID()}`,
    email,
    fullName: input.fullName.trim() || email.split("@")[0],
    organization: (input.organization || "").trim(),
    role: "customer",
    passwordHash: hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };
  store.users.push(user);
  saveStore(store);
  return { user };
}

export function authenticateUser(email: string, password: string): UserProfile | null {
  const user = findUserByEmail(email);
  if (!user || !user.passwordHash) return null;
  if (!verifyPassword(password, user.passwordHash)) return null;
  return user;
}

export function ensureUserForEmail(email: string, fullName = "", organization = ""): UserProfile {
  const store = readStore();
  const normalized = email.trim().toLowerCase();
  const existing = store.users.find((u) => u.email.toLowerCase() === normalized);
  if (existing) return existing;
  const user: UserProfile = {
    id: `usr-${crypto.randomUUID()}`,
    email: normalized,
    fullName: fullName.trim() || normalized.split("@")[0],
    organization: organization.trim(),
    role: "customer",
    createdAt: new Date().toISOString(),
  };
  store.users.push(user);
  saveStore(store);
  return user;
}

export function updateUserProfile(
  userId: string,
  patch: { fullName?: string; organization?: string }
): UserProfile | null {
  const store = readStore();
  const user = store.users.find((u) => u.id === userId);
  if (!user) return null;
  if (typeof patch.fullName === "string") user.fullName = patch.fullName.trim();
  if (typeof patch.organization === "string") user.organization = patch.organization.trim();
  saveStore(store);
  return user;
}

export function getActiveSubscriptionForUser(userId: string): Subscription | null {
  const store = readStore();
  const now = Date.now();
  return (
    store.subscriptions.find(
      (s) =>
        s.userId === userId &&
        s.status === "active" &&
        new Date(s.currentPeriodEnd).getTime() > now
    ) ?? null
  );
}

export function getCorporateAccessForUser(user: UserProfile): CorporateLicense | null {
  const store = readStore();
  const directOwner = store.corporateLicenses.find(
    (l) => l.ownerUserId === user.id && l.status === "active"
  );
  if (directOwner) return directOwner;
  const seatHolder = store.corporateLicenses.find(
    (l) =>
      l.status === "active" &&
      l.seats.some((s) => s.email.toLowerCase() === user.email.toLowerCase())
  );
  return seatHolder ?? null;
}

export function hasUserAccessToReport(user: UserProfile | null, report: Report): boolean {
  if (!user) return false;
  if (user.role === "admin") return true;

  const store = readStore();
  const now = Date.now();

  const directEntitlement = store.entitlements.some(
    (e) =>
      e.userId === user.id &&
      e.reportSlug === report.slug &&
      (!e.expiresAt || new Date(e.expiresAt).getTime() > now)
  );
  if (directEntitlement) return true;

  const activeSub = getActiveSubscriptionForUser(user.id);
  if (activeSub) {
    if (activeSub.offerId === "executive_intelligence") return true;
    if (
      (activeSub.offerId === "individual_membership" ||
        activeSub.offerId === "corporate_membership") &&
      !report.isExecutiveOnly
    ) {
      return true;
    }
  }

  const corpLicense = getCorporateAccessForUser(user);
  if (corpLicense) {
    const ownerSub = store.subscriptions.find((s) => s.id === corpLicense.subscriptionId);
    if (ownerSub && ownerSub.status === "active" && new Date(ownerSub.currentPeriodEnd).getTime() > now) {
      if (ownerSub.offerId === "executive_intelligence") return true;
      if (!report.isExecutiveOnly) return true;
    }
  }

  return false;
}

export function getUserAccessibleReports(user: UserProfile): Report[] {
  const reports = getPublishedReports(user.role === "admin");
  return reports.filter((report) => hasUserAccessToReport(user, report));
}

export function fulfillPurchaseIdempotently(input: {
  idempotencyKey?: string;
  email: string;
  fullName?: string;
  organization?: string;
  offerId: OfferId;
  reportSlug?: string | null;
  stripeSessionId?: string | null;
  stripeSubscriptionId?: string | null;
  isSandbox: boolean;
}): { order: Order; user: UserProfile; alreadyProcessed: boolean } {
  const store = readStore();

  if (input.idempotencyKey && store.processedWebhookIds.includes(input.idempotencyKey)) {
    const existingOrder =
      store.orders.find((o) => o.stripeSessionId === input.stripeSessionId) || store.orders[0];
    const existingUser = findUserByEmail(input.email) || store.users[0];
    return { order: existingOrder, user: existingUser, alreadyProcessed: true };
  }

  if (input.stripeSessionId) {
    const existingBySession = store.orders.find(
      (o) => o.stripeSessionId === input.stripeSessionId && o.status === "paid"
    );
    if (existingBySession) {
      const existingUser = findUserByEmail(existingBySession.email) || store.users[0];
      return { order: existingBySession, user: existingUser, alreadyProcessed: true };
    }
  }

  const normalizedEmail = input.email.trim().toLowerCase();
  let user = store.users.find((u) => u.email.toLowerCase() === normalizedEmail);
  if (!user) {
    user = {
      id: `usr-${crypto.randomUUID()}`,
      email: normalizedEmail,
      fullName: (input.fullName || "").trim() || normalizedEmail.split("@")[0],
      organization: (input.organization || "").trim(),
      role:
        input.offerId === "corporate_membership" || input.offerId === "executive_intelligence"
          ? "corporate_admin"
          : "customer",
      createdAt: new Date().toISOString(),
    };
    store.users.push(user);
  } else if (
    (input.offerId === "corporate_membership" || input.offerId === "executive_intelligence") &&
    user.role === "customer"
  ) {
    user.role = "corporate_admin";
  }

  const offer = store.offers.find((o) => o.id === input.offerId) || store.offers[1];
  const report = input.reportSlug
    ? store.reports.find((r) => r.slug === input.reportSlug)
    : undefined;
  const amountEur =
    input.offerId === "research_report" && report ? report.priceEur : offer.priceEur;

  const invoiceNumber = `RRI-${new Date().getFullYear()}-${String(store.orders.length + 1).padStart(
    5,
    "0"
  )}`;

  const order: Order = {
    id: `ord-${crypto.randomUUID()}`,
    userId: user.id,
    email: user.email,
    offerId: offer.id,
    reportSlug: report ? report.slug : null,
    amountEur,
    vatRate: 20,
    currency: "EUR",
    status: "paid",
    stripeSessionId: input.stripeSessionId ?? null,
    invoiceNumber,
    isSandbox: input.isSandbox,
    createdAt: new Date().toISOString(),
  };
  store.orders.unshift(order);

  if (offer.billingPeriod === "one_time" && report) {
    const exists = store.entitlements.some(
      (e) => e.userId === user.id && e.reportSlug === report.slug && e.source === "purchase"
    );
    if (!exists) {
      store.entitlements.push({
        id: `ent-${crypto.randomUUID()}`,
        userId: user.id,
        reportSlug: report.slug,
        source: "purchase",
        grantedAt: new Date().toISOString(),
        expiresAt: null,
      });
    }
  }

  if (offer.billingPeriod === "annual") {
    const now = new Date();
    const nextYear = new Date(now);
    nextYear.setFullYear(nextYear.getFullYear() + 1);

    const existingSub = store.subscriptions.find(
      (s) => s.userId === user.id && s.status === "active"
    );
    if (existingSub) {
      existingSub.offerId = offer.id;
      existingSub.currentPeriodEnd = nextYear.toISOString();
      existingSub.cancelAtPeriodEnd = false;
      if (input.stripeSubscriptionId) {
        existingSub.stripeSubscriptionId = input.stripeSubscriptionId;
      }
    } else {
      const sub: Subscription = {
        id: `sub-${crypto.randomUUID()}`,
        userId: user.id,
        offerId: offer.id,
        status: "active",
        stripeSubscriptionId: input.stripeSubscriptionId ?? null,
        currentPeriodStart: now.toISOString(),
        currentPeriodEnd: nextYear.toISOString(),
        cancelAtPeriodEnd: false,
        createdAt: now.toISOString(),
      };
      store.subscriptions.unshift(sub);

      if (offer.id === "corporate_membership" || offer.id === "executive_intelligence") {
        const license: CorporateLicense = {
          id: `lic-${crypto.randomUUID()}`,
          ownerUserId: user.id,
          subscriptionId: sub.id,
          organizationName: user.organization || `${user.fullName} Organization`,
          maxSeats: offer.maxSeats,
          status: "active",
          seats: [
            {
              id: `seat-${crypto.randomUUID()}`,
              email: user.email,
              fullName: user.fullName,
              assignedAt: now.toISOString(),
            },
          ],
          createdAt: now.toISOString(),
        };
        store.corporateLicenses.unshift(license);
      }
    }
  }

  if (input.idempotencyKey) {
    store.processedWebhookIds.push(input.idempotencyKey);
  }

  store.analyticsEvents.unshift({
    id: `evt-${crypto.randomUUID()}`,
    eventType: offer.billingPeriod === "annual" ? "subscription_started" : "purchase_completed",
    path: "/checkout",
    reportSlug: report?.slug,
    metadata: { offerId: offer.id, amountEur, isSandbox: input.isSandbox },
    createdAt: new Date().toISOString(),
  });

  saveStore(store);
  return { order, user, alreadyProcessed: false };
}

export function revokeSubscriptionByStripeIdOrId(input: {
  subscriptionId?: string;
  stripeSubscriptionId?: string;
  immediateExpire?: boolean;
}): Subscription | null {
  const store = readStore();
  const sub = store.subscriptions.find(
    (s) =>
      (input.subscriptionId && s.id === input.subscriptionId) ||
      (input.stripeSubscriptionId && s.stripeSubscriptionId === input.stripeSubscriptionId)
  );
  if (!sub) return null;

  if (input.immediateExpire) {
    sub.status = "expired";
    sub.currentPeriodEnd = new Date().toISOString();
    const license = store.corporateLicenses.find((l) => l.subscriptionId === sub.id);
    if (license) license.status = "expired";
  } else {
    sub.cancelAtPeriodEnd = true;
  }

  store.analyticsEvents.unshift({
    id: `evt-${crypto.randomUUID()}`,
    eventType: "subscription_canceled",
    path: "/account",
    metadata: { subscriptionId: sub.id, immediateExpire: Boolean(input.immediateExpire) },
    createdAt: new Date().toISOString(),
  });

  saveStore(store);
  return sub;
}

export function addCorporateSeat(
  licenseId: string,
  ownerUserId: string,
  seatInput: { email: string; fullName: string },
  isAdmin = false
): { license?: CorporateLicense; error?: string } {
  const store = readStore();
  const license = store.corporateLicenses.find((l) => l.id === licenseId);
  if (!license) return { error: "Corporate license not found." };
  if (!isAdmin && license.ownerUserId !== ownerUserId) {
    return { error: "Forbidden: only the license owner can manage seats." };
  }
  if (license.status !== "active") {
    return { error: "This corporate license is not active." };
  }
  const email = seatInput.email.trim().toLowerCase();
  if (!email || !email.includes("@")) return { error: "Valid email is required." };
  if (license.seats.some((s) => s.email.toLowerCase() === email)) {
    return { error: "This user already holds a seat on this license." };
  }
  if (license.seats.length >= license.maxSeats) {
    return {
      error: `Seat limit reached (${license.maxSeats} named users maximum for this license).`,
    };
  }
  license.seats.push({
    id: `seat-${crypto.randomUUID()}`,
    email,
    fullName: seatInput.fullName.trim() || email.split("@")[0],
    assignedAt: new Date().toISOString(),
  });
  saveStore(store);
  return { license };
}

export function removeCorporateSeat(
  licenseId: string,
  ownerUserId: string,
  seatId: string,
  isAdmin = false
): { license?: CorporateLicense; error?: string } {
  const store = readStore();
  const license = store.corporateLicenses.find((l) => l.id === licenseId);
  if (!license) return { error: "Corporate license not found." };
  if (!isAdmin && license.ownerUserId !== ownerUserId) {
    return { error: "Forbidden: only the license owner can manage seats." };
  }
  license.seats = license.seats.filter((s) => s.id !== seatId);
  saveStore(store);
  return { license };
}

export function recordFreeSampleRequest(input: {
  email: string;
  fullName?: string;
  organization?: string;
  reportSlug: string;
}) {
  const store = readStore();
  const entry = {
    id: `smp-${crypto.randomUUID()}`,
    email: input.email.trim().toLowerCase(),
    fullName: (input.fullName || "").trim(),
    organization: (input.organization || "").trim(),
    reportSlug: input.reportSlug,
    deliveredAt: new Date().toISOString(),
  };
  store.freeSampleRequests.unshift(entry);
  store.analyticsEvents.unshift({
    id: `evt-${crypto.randomUUID()}`,
    eventType: "sample_download",
    path: `/reports/${input.reportSlug}`,
    reportSlug: input.reportSlug,
    createdAt: new Date().toISOString(),
  });
  saveStore(store);
  return entry;
}

export function recordAnalyticsEvent(event: Omit<AnalyticsEvent, "id" | "createdAt">) {
  const store = readStore();
  store.analyticsEvents.unshift({
    ...event,
    id: `evt-${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
  });
  if (store.analyticsEvents.length > 500) {
    store.analyticsEvents = store.analyticsEvents.slice(0, 500);
  }
  saveStore(store);
}

export function upsertReport(input: {
  id?: string;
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
  sampleAvailableNow?: boolean;
  fullAvailableNow?: boolean;
  customPdfFilename?: string | null;
  customSections?: Report["customSections"];
  aiGeneratedProvider?: string | null;
  coverTheme: string;
}): Report {
  const store = readStore();
  const existingIdx = store.reports.findIndex(
    (r) => (input.id && r.id === input.id) || r.slug === input.slug
  );
  const now = new Date().toISOString();
  if (existingIdx >= 0) {
    const existing = store.reports[existingIdx];
    const updated: Report = {
      ...existing,
      ...input,
      publishedAt:
        input.status === "published" && !existing.publishedAt
          ? now.slice(0, 10)
          : existing.publishedAt,
      updatedAt: now,
    };
    store.reports[existingIdx] = updated;
    saveStore(store);
    return updated;
  }
  const created: Report = {
    id: input.id || `rri-${crypto.randomUUID().slice(0, 8)}`,
    slug: input.slug,
    title: input.title,
    subtitle: input.subtitle,
    collectionSlug: input.collectionSlug,
    status: input.status,
    isDemo: input.isDemo,
    isExecutiveOnly: input.isExecutiveOnly,
    editorialPresentation: input.editorialPresentation,
    questionsAnswered: input.questionsAnswered,
    keyTakeaways: input.keyTakeaways,
    targetAudience: input.targetAudience,
    topics: input.topics,
    format: input.format,
    pageCount: input.pageCount,
    priceEur: input.priceEur,
    hasFreeSample: input.hasFreeSample,
    sampleAvailableNow: Boolean(input.sampleAvailableNow),
    fullAvailableNow: Boolean(input.fullAvailableNow),
    customPdfFilename: input.customPdfFilename ?? null,
    customSections: input.customSections ?? null,
    aiGeneratedProvider: input.aiGeneratedProvider ?? null,
    coverTheme: input.coverTheme,
    publishedAt: input.status === "published" ? now.slice(0, 10) : null,
    updatedAt: now,
  };
  store.reports.unshift(created);
  saveStore(store);
  return created;
}

export function updateOfferPrice(offerId: OfferId, priceEur: number, tagline?: string): Offer | null {
  const store = readStore();
  const offer = store.offers.find((o) => o.id === offerId);
  if (!offer) return null;
  offer.priceEur = Math.max(0, Math.round(priceEur));
  if (typeof tagline === "string" && tagline.trim()) {
    offer.tagline = tagline.trim();
  }
  saveStore(store);
  return offer;
}

export function updateEditorialPage(
  slug: string,
  patch: { title?: string; subtitle?: string; bodyMarkdown?: string }
): EditorialPage | null {
  const store = readStore();
  const page = store.editorialPages.find((p) => p.slug === slug);
  if (!page) return null;
  if (patch.title) page.title = patch.title;
  if (patch.subtitle) page.subtitle = patch.subtitle;
  if (patch.bodyMarkdown) page.bodyMarkdown = patch.bodyMarkdown;
  page.updatedAt = new Date().toISOString();
  saveStore(store);
  return page;
}

export function updateOrderStatus(orderId: string, status: Order["status"]): Order | null {
  const store = readStore();
  const order = store.orders.find((o) => o.id === orderId);
  if (!order) return null;
  order.status = status;
  if (status === "refunded" && order.userId && order.reportSlug) {
    store.entitlements = store.entitlements.filter(
      (e) => !(e.userId === order.userId && e.reportSlug === order.reportSlug && e.source === "purchase")
    );
  }
  saveStore(store);
  return order;
}

export function getAdminMetrics() {
  const store = readStore();
  const paidOrders = store.orders.filter((o) => o.status === "paid");
  const totalRevenueEur = paidOrders.reduce((sum, o) => sum + o.amountEur, 0);
  const activeSubscriptions = store.subscriptions.filter((s) => s.status === "active").length;
  const canceledSubscriptions = store.subscriptions.filter(
    (s) => s.cancelAtPeriodEnd || s.status === "canceled" || s.status === "expired"
  ).length;
  const pageViews = store.analyticsEvents.filter((e) => e.eventType === "page_view").length;
  const sampleDownloads = store.freeSampleRequests.length;
  const reportDownloads = store.analyticsEvents.filter((e) => e.eventType === "report_download").length;

  return {
    totalRevenueEur,
    paidOrdersCount: paidOrders.length,
    activeSubscriptions,
    canceledSubscriptions,
    sampleDownloads,
    reportDownloads,
    pageViews,
    totalUsers: store.users.length,
    totalReports: store.reports.length,
    publishedReports: store.reports.filter((r) => r.status === "published").length,
    corporateLicensesCount: store.corporateLicenses.length,
  };
}
