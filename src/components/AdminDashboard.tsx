"use client";

import { useState } from "react";
import type {
  AnalyticsEvent,
  Collection,
  CorporateLicense,
  EditorialPage,
  FreeSampleRequest,
  Offer,
  Order,
  Report,
  ReportStatus,
  Subscription,
  UserProfile,
} from "@/lib/types";

interface AdminMetrics {
  totalRevenueEur: number;
  paidOrdersCount: number;
  activeSubscriptions: number;
  canceledSubscriptions: number;
  sampleDownloads: number;
  reportDownloads: number;
  pageViews: number;
  totalUsers: number;
  totalReports: number;
  publishedReports: number;
  corporateLicensesCount: number;
}

interface AdminDashboardProps {
  initialData: {
    metrics: AdminMetrics;
    reports: Report[];
    collections: Collection[];
    offers: Offer[];
    orders: Order[];
    subscriptions: Subscription[];
    corporateLicenses: CorporateLicense[];
    users: Omit<UserProfile, "passwordHash">[];
    freeSampleRequests: FreeSampleRequest[];
    editorialPages: EditorialPage[];
    recentEvents: AnalyticsEvent[];
    llmProviders?: { id: string; name: string; configured: boolean; model: string }[];
  };
}

type AdminTab = "overview" | "reports" | "ai_studio" | "offers" | "orders" | "pages";

export function AdminDashboard({ initialData }: AdminDashboardProps) {
  const [tab, setTab] = useState<AdminTab>("overview");
  const [reports, setReports] = useState(initialData.reports);
  const [offers, setOffers] = useState(initialData.offers);
  const [orders, setOrders] = useState(initialData.orders);
  const [subscriptions, setSubscriptions] = useState(initialData.subscriptions);
  const [pages, setPages] = useState(initialData.editorialPages);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // AI Research Studio state
  const [aiTopic, setAiTopic] = useState("");
  const [aiCollection, setAiCollection] = useState(
    initialData.collections[0]?.slug || "ai-native-organizations"
  );
  const [aiAudience, setAiAudience] = useState("Chief Strategy Officers & COOs");
  const [aiPublish, setAiPublish] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResultInfo, setAiResultInfo] = useState<string | null>(null);

  // Report editor state
  const [editingSlug, setEditingSlug] = useState<string>(initialData.reports[0]?.slug || "");
  const [repTitle, setRepTitle] = useState(initialData.reports[0]?.title || "");
  const [repSlug, setRepSlug] = useState(initialData.reports[0]?.slug || "");
  const [repSubtitle, setRepSubtitle] = useState(initialData.reports[0]?.subtitle || "");
  const [repCollection, setRepCollection] = useState(
    initialData.reports[0]?.collectionSlug || "organization-design"
  );
  const [repStatus, setRepStatus] = useState<ReportStatus>(
    initialData.reports[0]?.status || "draft"
  );
  const [repPrice, setRepPrice] = useState(String(initialData.reports[0]?.priceEur ?? 79));
  const [repPresentation, setRepPresentation] = useState(
    initialData.reports[0]?.editorialPresentation || ""
  );
  const [repHasSample, setRepHasSample] = useState(
    Boolean(initialData.reports[0]?.hasFreeSample)
  );
  const [repExecOnly, setRepExecOnly] = useState(
    Boolean(initialData.reports[0]?.isExecutiveOnly)
  );
  const [repIsDemo, setRepIsDemo] = useState(Boolean(initialData.reports[0]?.isDemo));

  function selectReportToEdit(r: Report) {
    setEditingSlug(r.slug);
    setRepTitle(r.title);
    setRepSlug(r.slug);
    setRepSubtitle(r.subtitle);
    setRepCollection(r.collectionSlug);
    setRepStatus(r.status);
    setRepPrice(String(r.priceEur));
    setRepPresentation(r.editorialPresentation);
    setRepHasSample(r.hasFreeSample);
    setRepExecOnly(r.isExecutiveOnly);
    setRepIsDemo(r.isDemo);
    setStatusMessage(null);
  }

  function startNewReport() {
    setEditingSlug("");
    setRepTitle("");
    setRepSlug("");
    setRepSubtitle("");
    setRepCollection(initialData.collections[0]?.slug || "organization-design");
    setRepStatus("draft");
    setRepPrice("79");
    setRepPresentation("");
    setRepHasSample(false);
    setRepExecOnly(false);
    setRepIsDemo(false);
    setStatusMessage(null);
  }

  async function handleSaveReport(e: React.FormEvent) {
    e.preventDefault();
    setStatusMessage(null);
    const existing = reports.find((r) => r.slug === editingSlug);
    const payload = {
      type: "upsert_report",
      report: {
        id: existing?.id,
        slug: repSlug.trim().toLowerCase(),
        title: repTitle.trim(),
        subtitle: repSubtitle.trim(),
        collectionSlug: repCollection,
        status: repStatus,
        isDemo: repIsDemo,
        isExecutiveOnly: repExecOnly,
        editorialPresentation: repPresentation.trim(),
        questionsAnswered: existing?.questionsAnswered || [
          "What structural forces are reshaping this domain?",
        ],
        keyTakeaways: existing?.keyTakeaways || ["Authoring in progress."],
        targetAudience: existing?.targetAudience || ["Chief Strategy Officers"],
        topics: existing?.topics || ["Organizational Design"],
        format: existing?.format || "Digital PDF (A4)",
        pageCount: existing?.pageCount ?? null,
        priceEur: Number(repPrice) || 79,
        hasFreeSample: repHasSample,
        coverTheme:
          initialData.collections.find((c) => c.slug === repCollection)?.colorHex || "#14253A",
      },
    };
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as { report?: Report; error?: string };
    if (!res.ok || !data.report) {
      setStatusMessage(data.error || "Unable to save report.");
      return;
    }
    setReports((prev) => {
      const idx = prev.findIndex((x) => x.id === data.report!.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = data.report!;
        return next;
      }
      return [data.report!, ...prev];
    });
    setEditingSlug(data.report.slug);
    setStatusMessage(`Saved report "${data.report.title}" (${data.report.status}).`);
  }

  async function handlePdfUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatusMessage(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const res = await fetch("/api/admin/upload-pdf", { method: "POST", body: fd });
    const data = (await res.json()) as { report?: Report; error?: string };
    if (!res.ok || !data.report) {
      setStatusMessage(data.error || "PDF upload failed.");
      return;
    }
    setReports((prev) => prev.map((r) => (r.id === data.report!.id ? data.report! : r)));
    setStatusMessage(`PDF uploaded and linked to "${data.report.title}".`);
    form.reset();
  }

  async function handleOfferUpdate(offer: Offer, newPrice: number) {
    setStatusMessage(null);
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "update_offer",
        offer: { id: offer.id, priceEur: newPrice, tagline: offer.tagline },
      }),
    });
    const data = (await res.json()) as { offer?: Offer; error?: string };
    if (res.ok && data.offer) {
      setOffers((prev) => prev.map((o) => (o.id === data.offer!.id ? data.offer! : o)));
      setStatusMessage(`Updated "${data.offer.name}" price to €${data.offer.priceEur}.`);
    }
  }

  async function handleRefundOrder(orderId: string) {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "update_order", order: { id: orderId, status: "refunded" } }),
    });
    const data = (await res.json()) as { order?: Order };
    if (res.ok && data.order) {
      setOrders((prev) => prev.map((o) => (o.id === data.order!.id ? data.order! : o)));
      setStatusMessage(`Order ${data.order.invoiceNumber} marked refunded.`);
    }
  }

  async function handleRevokeSub(subscriptionId: string) {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "revoke_subscription", subscriptionId }),
    });
    const data = (await res.json()) as { subscription?: Subscription };
    if (res.ok && data.subscription) {
      setSubscriptions((prev) =>
        prev.map((s) => (s.id === data.subscription!.id ? data.subscription! : s))
      );
      setStatusMessage(`Subscription ${data.subscription.id} expired immediately.`);
    }
  }

  async function handleSaveEditorialPage(page: EditorialPage) {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "update_page", page }),
    });
    const data = (await res.json()) as { page?: EditorialPage };
    if (res.ok && data.page) {
      setPages((prev) => prev.map((p) => (p.slug === data.page!.slug ? data.page! : p)));
      setStatusMessage(`Editorial page "/${data.page.slug}" updated.`);
    }
  }

  const m = initialData.metrics;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCD6CA] pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
            Executive Administration
          </p>
          <h1 className="font-serif-rri text-3xl font-bold text-[#14253A] mt-1">
            Platform Control &amp; Analytics
          </h1>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
          {(
            [
              ["overview", "Analytics & KPIs"],
              ["reports", "Reports & PDFs"],
              ["ai_studio", "AI Research Studio"],
              ["offers", "Offers & Pricing"],
              ["orders", "Orders, Licenses & Users"],
              ["pages", "Editorial Pages"],
            ] as [AdminTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
                tab === id
                  ? "bg-[#14253A] text-white border-[#14253A]"
                  : "bg-white text-[#30343B] border-[#DCD6CA] hover:bg-[#F6F4EE]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {statusMessage && (
        <div role="status" aria-live="polite" className="bg-[#EAE5DA] border-l-4 border-[#14253A] p-3.5 text-sm text-[#14253A] font-medium">
          {statusMessage}
        </div>
      )}

      {tab === "overview" && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="border border-[#DCD6CA] bg-white p-5">
              <p className="text-[11px] uppercase tracking-wider text-[#657B8D]">Revenue (excl. VAT)</p>
              <p className="font-serif-rri text-3xl font-bold text-[#14253A] mt-1">
                €{m.totalRevenueEur.toLocaleString("en-US")}
              </p>
              <p className="text-xs text-[#657B8D] mt-1">{m.paidOrdersCount} paid orders</p>
            </div>
            <div className="border border-[#DCD6CA] bg-white p-5">
              <p className="text-[11px] uppercase tracking-wider text-[#657B8D]">Active Subscriptions</p>
              <p className="font-serif-rri text-3xl font-bold text-[#14253A] mt-1">
                {m.activeSubscriptions}
              </p>
              <p className="text-xs text-[#657B8D] mt-1">{m.canceledSubscriptions} canceled</p>
            </div>
            <div className="border border-[#DCD6CA] bg-white p-5">
              <p className="text-[11px] uppercase tracking-wider text-[#657B8D]">PDF &amp; Sample Activity</p>
              <p className="font-serif-rri text-3xl font-bold text-[#14253A] mt-1">
                {m.sampleDownloads + m.reportDownloads}
              </p>
              <p className="text-xs text-[#657B8D] mt-1">
                {m.sampleDownloads} samples · {m.reportDownloads} full
              </p>
            </div>
            <div className="border border-[#DCD6CA] bg-white p-5">
              <p className="text-[11px] uppercase tracking-wider text-[#657B8D]">Traffic &amp; Catalog</p>
              <p className="font-serif-rri text-3xl font-bold text-[#14253A] mt-1">
                {m.pageViews} views
              </p>
              <p className="text-xs text-[#657B8D] mt-1">
                {m.publishedReports}/{m.totalReports} published · {m.totalUsers} users
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="border border-[#DCD6CA] bg-white p-5">
              <h2 className="font-serif-rri text-lg font-bold text-[#14253A] mb-3">
                Recent Free Sample Leads ({initialData.freeSampleRequests.length})
              </h2>
              {initialData.freeSampleRequests.length === 0 ? (
                <p className="text-xs text-[#657B8D]">No free sample requests yet.</p>
              ) : (
                <ul className="divide-y divide-[#EAE5DA] text-xs">
                  {initialData.freeSampleRequests.slice(0, 8).map((s) => (
                    <li key={s.id} className="py-2 flex justify-between gap-3">
                      <span>
                        <strong>{s.email}</strong> ({s.reportSlug})
                      </span>
                      <span className="text-[#657B8D]">
                        {new Date(s.deliveredAt).toLocaleDateString("en-GB")}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="border border-[#DCD6CA] bg-white p-5">
              <h2 className="font-serif-rri text-lg font-bold text-[#14253A] mb-3">
                Recent Platform Events ({initialData.recentEvents.length})
              </h2>
              {initialData.recentEvents.length === 0 ? (
                <p className="text-xs text-[#657B8D]">No telemetry events yet.</p>
              ) : (
                <ul className="divide-y divide-[#EAE5DA] text-xs">
                  {initialData.recentEvents.slice(0, 8).map((ev) => (
                    <li key={ev.id} className="py-2 flex justify-between gap-3">
                      <span>
                        <strong className="uppercase">{ev.eventType}</strong> · {ev.path}
                      </span>
                      <span className="text-[#657B8D]">
                        {new Date(ev.createdAt).toLocaleTimeString("en-GB")}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      )}

      {tab === "reports" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-rri text-xl font-bold text-[#14253A]">
                Catalog ({reports.length})
              </h2>
              <button type="button" onClick={startNewReport} className="rri-btn-outline text-xs py-1.5 px-3 min-h-[36px]">
                + New Report
              </button>
            </div>
            <div className="border border-[#DCD6CA] bg-white divide-y divide-[#EAE5DA] max-h-[540px] overflow-y-auto">
              {reports.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => selectReportToEdit(r)}
                  className={`w-full text-left p-3.5 cursor-pointer hover:bg-[#F6F4EE] ${
                    editingSlug === r.slug ? "bg-[#F6F4EE] border-l-4 border-[#14253A]" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[#657B8D]">
                    <span>{r.status}</span>
                    <span>€{r.priceEur}</span>
                  </div>
                  <p className="font-serif-rri font-bold text-sm text-[#14253A] mt-0.5">
                    {r.title}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <form onSubmit={handleSaveReport} className="border border-[#DCD6CA] bg-white p-6 space-y-4">
              <h2 className="font-serif-rri text-xl font-bold text-[#14253A]">
                {editingSlug ? `Edit: ${repTitle}` : "Create Report"}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="adm-title" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                    Title
                  </label>
                  <input
                    id="adm-title"
                    required
                    value={repTitle}
                    onChange={(e) => setRepTitle(e.target.value)}
                    className="rri-input"
                  />
                </div>
                <div>
                  <label htmlFor="adm-slug" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                    URL Slug
                  </label>
                  <input
                    id="adm-slug"
                    required
                    value={repSlug}
                    onChange={(e) => setRepSlug(e.target.value)}
                    className="rri-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="adm-sub" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                  Subtitle
                </label>
                <input
                  id="adm-sub"
                  required
                  value={repSubtitle}
                  onChange={(e) => setRepSubtitle(e.target.value)}
                  className="rri-input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="adm-col" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                    Collection
                  </label>
                  <select
                    id="adm-col"
                    value={repCollection}
                    onChange={(e) => setRepCollection(e.target.value)}
                    className="rri-input"
                  >
                    {initialData.collections.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.code} — {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="adm-status" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                    Workflow Status
                  </label>
                  <select
                    id="adm-status"
                    value={repStatus}
                    onChange={(e) => setRepStatus(e.target.value as ReportStatus)}
                    className="rri-input"
                  >
                    <option value="draft">Draft</option>
                    <option value="in_review">In Review</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="adm-price" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                    Price (EUR)
                  </label>
                  <input
                    id="adm-price"
                    type="number"
                    min={0}
                    value={repPrice}
                    onChange={(e) => setRepPrice(e.target.value)}
                    className="rri-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="adm-pres" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                  Editorial Presentation
                </label>
                <textarea
                  id="adm-pres"
                  rows={3}
                  value={repPresentation}
                  onChange={(e) => setRepPresentation(e.target.value)}
                  className="rri-input"
                />
              </div>

              <div className="flex flex-wrap gap-6 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={repHasSample}
                    onChange={(e) => setRepHasSample(e.target.checked)}
                  />
                  <span>Free sample available</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={repExecOnly}
                    onChange={(e) => setRepExecOnly(e.target.checked)}
                  />
                  <span>Executive Intelligence only</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={repIsDemo}
                    onChange={(e) => setRepIsDemo(e.target.checked)}
                  />
                  <span>Demo / In Preparation label</span>
                </label>
              </div>

              <button type="submit" className="rri-btn-primary">
                Save Report Metadata &amp; Status
              </button>
            </form>

            {editingSlug && (
              <form
                onSubmit={handlePdfUpload}
                className="border border-[#DCD6CA] bg-[#F6F4EE] p-6 space-y-4"
              >
                <h3 className="font-serif-rri text-lg font-bold text-[#14253A]">
                  Attach Private Commercial PDF
                </h3>
                <p className="text-xs text-[#30343B]">
                  Upload a finalized PDF for <strong>{editingSlug}</strong>. Stored privately and
                  served only through time-limited signed URLs.
                </p>
                <input type="hidden" name="reportSlug" value={editingSlug} />
                <div>
                  <label htmlFor="adm-pdf-file" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                    PDF File (max 25MB)
                  </label>
                  <input
                    id="adm-pdf-file"
                    name="file"
                    type="file"
                    accept="application/pdf"
                    required
                    className="block w-full text-sm"
                  />
                </div>
                <button type="submit" className="rri-btn-crimson">
                  Upload &amp; Publish PDF Edition
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {tab === "offers" && (
        <div className="space-y-4">
          <h2 className="font-serif-rri text-xl font-bold text-[#14253A]">
            Commercial Offers &amp; Pricing Control
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {offers.map((offer) => (
              <OfferEditorCard key={offer.id} offer={offer} onSave={handleOfferUpdate} />
            ))}
          </div>
        </div>
      )}

      {tab === "orders" && (
        <div className="space-y-8">
          <section>
            <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-3">
              Orders ({orders.length})
            </h2>
            <div className="overflow-x-auto border border-[#DCD6CA] bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#14253A] text-white uppercase">
                  <tr>
                    <th scope="col" className="p-3">Invoice</th>
                    <th scope="col" className="p-3">Email</th>
                    <th scope="col" className="p-3">Offer</th>
                    <th scope="col" className="p-3">EUR</th>
                    <th scope="col" className="p-3">Status</th>
                    <th scope="col" className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE5DA]">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="p-3 font-mono font-semibold">{o.invoiceNumber}</td>
                      <td className="p-3">{o.email}</td>
                      <td className="p-3">{o.reportSlug || o.offerId}</td>
                      <td className="p-3 font-semibold">€{o.amountEur}</td>
                      <td className="p-3 uppercase font-bold">{o.status}</td>
                      <td className="p-3">
                        {o.status === "paid" && (
                          <button
                            type="button"
                            onClick={() => handleRefundOrder(o.id)}
                            className="text-[#9E1B1B] font-semibold hover:underline cursor-pointer"
                          >
                            Mark Refunded
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-3">
              Subscriptions ({subscriptions.length}) &amp; Corporate Licenses (
              {initialData.corporateLicenses.length})
            </h2>
            <div className="overflow-x-auto border border-[#DCD6CA] bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#14253A] text-white uppercase">
                  <tr>
                    <th scope="col" className="p-3">Sub ID</th>
                    <th scope="col" className="p-3">Offer</th>
                    <th scope="col" className="p-3">Status</th>
                    <th scope="col" className="p-3">Period End</th>
                    <th scope="col" className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE5DA]">
                  {subscriptions.map((s) => (
                    <tr key={s.id}>
                      <td className="p-3 font-mono">{s.id}</td>
                      <td className="p-3">{s.offerId}</td>
                      <td className="p-3 uppercase font-bold">{s.status}</td>
                      <td className="p-3">
                        {new Date(s.currentPeriodEnd).toLocaleDateString("en-GB")}
                      </td>
                      <td className="p-3">
                        {s.status === "active" && (
                          <button
                            type="button"
                            onClick={() => handleRevokeSub(s.id)}
                            className="text-[#9E1B1B] font-semibold hover:underline cursor-pointer"
                          >
                            Revoke Now
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-3">
              Registered Users ({initialData.users.length})
            </h2>
            <div className="overflow-x-auto border border-[#DCD6CA] bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#14253A] text-white uppercase">
                  <tr>
                    <th scope="col" className="p-3">Name</th>
                    <th scope="col" className="p-3">Email</th>
                    <th scope="col" className="p-3">Organization</th>
                    <th scope="col" className="p-3">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE5DA]">
                  {initialData.users.map((u) => (
                    <tr key={u.id}>
                      <td className="p-3 font-medium">{u.fullName}</td>
                      <td className="p-3">{u.email}</td>
                      <td className="p-3">{u.organization || "—"}</td>
                      <td className="p-3 uppercase font-bold">{u.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {tab === "ai_studio" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section className="lg:col-span-5 border border-[#DCD6CA] bg-[#F8F6F1] p-6 space-y-4">
            <h2 className="font-serif-rri text-xl font-bold text-[#14253A]">
              Free-Tier Agentic Router Cascade
            </h2>
            <p className="text-xs text-[#30343B] leading-relaxed">
              Automatically prioritizes token-efficient free tiers and falls back on rate limits
              (429) or missing credentials: <strong>9Router</strong> →{" "}
              <strong>Google AI Studio</strong> → <strong>Groq Cloud</strong> →{" "}
              <strong>Mistral</strong> → <strong>OpenRouter</strong> →{" "}
              <strong>Zero-Token Template</strong>.
            </p>
            <ul className="space-y-2 text-xs">
              {(initialData.llmProviders || []).map((p) => (
                <li
                  key={p.id}
                  className="bg-white border border-[#DCD6CA] p-3 flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-semibold text-[#14253A]">{p.name}</p>
                    <p className="text-[11px] text-[#657B8D]">{p.model}</p>
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 ${
                      p.configured
                        ? "bg-[#14253A] text-white"
                        : "bg-[#EAE5DA] text-[#657B8D]"
                    }`}
                  >
                    {p.configured ? "Connected" : "Env Not Set"}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="lg:col-span-7 border border-[#DCD6CA] bg-white p-6 space-y-4">
            <h2 className="font-serif-rri text-xl font-bold text-[#14253A]">
              Generate New Monograph PDF
            </h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setAiLoading(true);
                setAiResultInfo(null);
                setStatusMessage(null);
                try {
                  const res = await fetch("/api/admin/generate-report", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      topic: aiTopic,
                      collectionSlug: aiCollection,
                      targetAudience: aiAudience,
                      publishImmediately: aiPublish,
                    }),
                  });
                  const data = (await res.json()) as {
                    error?: string;
                    report?: Report;
                    routerResult?: {
                      provider: string;
                      model: string;
                      tokenUsage: { totalTokens: number };
                      notice: string;
                    };
                  };
                  if (!res.ok || !data.report) {
                    setStatusMessage(data.error || "Generation failed.");
                  } else {
                    setReports((prev) => [data.report!, ...prev]);
                    setAiTopic("");
                    setAiResultInfo(
                      `Created "${data.report.title}" via ${data.routerResult?.provider} (${data.routerResult?.model}) · Tokens used: ${data.routerResult?.tokenUsage.totalTokens}. ${data.routerResult?.notice}`
                    );
                    setStatusMessage(`New monograph "${data.report.title}" added to catalog.`);
                  }
                } finally {
                  setAiLoading(false);
                }
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="ai-topic" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                  Research Topic / Monograph Title
                </label>
                <input
                  id="ai-topic"
                  required
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  placeholder="e.g. Multi-Agent Governance in Regulated Financial Firms"
                  className="rri-input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ai-col" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                    Collection
                  </label>
                  <select
                    id="ai-col"
                    value={aiCollection}
                    onChange={(e) => setAiCollection(e.target.value)}
                    className="rri-input"
                  >
                    {initialData.collections.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.code} — {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ai-aud" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                    Target Audience
                  </label>
                  <input
                    id="ai-aud"
                    value={aiAudience}
                    onChange={(e) => setAiAudience(e.target.value)}
                    className="rri-input"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={aiPublish}
                  onChange={(e) => setAiPublish(e.target.checked)}
                />
                <span>Publish immediately to catalog with downloadable PDF</span>
              </label>

              <button type="submit" disabled={aiLoading} className="rri-btn-crimson">
                {aiLoading ? "Synthesizing monograph..." : "Generate Monograph via Free-Tier Router"}
              </button>

              {aiResultInfo && (
                <p role="status" className="text-xs bg-[#F6F4EE] border border-[#DCD6CA] p-3 text-[#14253A]">
                  {aiResultInfo}
                </p>
              )}
            </form>
          </section>
        </div>
      )}

      {tab === "pages" && (
        <div className="space-y-6">
          <h2 className="font-serif-rri text-xl font-bold text-[#14253A]">
            Editorial Pages Management
          </h2>
          {pages.map((page) => (
            <EditorialPageEditor key={page.slug} page={page} onSave={handleSaveEditorialPage} />
          ))}
        </div>
      )}
    </div>
  );
}

function OfferEditorCard({
  offer,
  onSave,
}: {
  offer: Offer;
  onSave: (offer: Offer, priceEur: number) => void;
}) {
  const [price, setPrice] = useState(String(offer.priceEur));
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(offer, Number(price) || 0);
      }}
      className="border border-[#DCD6CA] bg-white p-5 space-y-3"
    >
      <p className="text-[11px] uppercase tracking-wider text-[#657B8D]">{offer.billingPeriod}</p>
      <h3 className="font-serif-rri text-lg font-bold text-[#14253A]">{offer.name}</h3>
      <div>
        <label htmlFor={`price-${offer.id}`} className="block text-xs font-bold text-[#14253A] mb-1">
          Price (EUR)
        </label>
        <input
          id={`price-${offer.id}`}
          type="number"
          min={0}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="rri-input"
        />
      </div>
      <button type="submit" className="rri-btn-primary w-full">
        Update Price
      </button>
    </form>
  );
}

function EditorialPageEditor({
  page,
  onSave,
}: {
  page: EditorialPage;
  onSave: (page: EditorialPage) => void;
}) {
  const [title, setTitle] = useState(page.title);
  const [subtitle, setSubtitle] = useState(page.subtitle);
  const [bodyMarkdown, setBodyMarkdown] = useState(page.bodyMarkdown);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ ...page, title, subtitle, bodyMarkdown });
      }}
      className="border border-[#DCD6CA] bg-white p-6 space-y-4"
    >
      <h3 className="font-serif-rri text-lg font-bold text-[#14253A]">/{page.slug}</h3>
      <div>
        <label htmlFor={`pg-t-${page.slug}`} className="block text-xs font-bold uppercase text-[#14253A] mb-1">
          Title
        </label>
        <input
          id={`pg-t-${page.slug}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rri-input"
        />
      </div>
      <div>
        <label htmlFor={`pg-s-${page.slug}`} className="block text-xs font-bold uppercase text-[#14253A] mb-1">
          Subtitle
        </label>
        <input
          id={`pg-s-${page.slug}`}
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          className="rri-input"
        />
      </div>
      <div>
        <label htmlFor={`pg-b-${page.slug}`} className="block text-xs font-bold uppercase text-[#14253A] mb-1">
          Editorial Copy
        </label>
        <textarea
          id={`pg-b-${page.slug}`}
          rows={5}
          value={bodyMarkdown}
          onChange={(e) => setBodyMarkdown(e.target.value)}
          className="rri-input"
        />
      </div>
      <button type="submit" className="rri-btn-primary">
        Save /{page.slug}
      </button>
    </form>
  );
}
