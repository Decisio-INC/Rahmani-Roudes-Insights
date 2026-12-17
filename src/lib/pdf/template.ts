import { BRAND, RRI_FRAMEWORK_STAGES } from "@/lib/data/seed";
import type { Collection, Report } from "@/lib/types";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderCoverArtworkSvg(accent: string, collectionSlug: string): string {
  if (collectionSlug.includes("ai-native")) {
    return `<svg width="248" height="162" viewBox="0 0 248 162" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="247" height="161" fill="#FCFBF8" stroke="#D4CEC2"/>
      <circle cx="124" cy="81" r="56" stroke="${accent}" stroke-opacity="0.22" stroke-width="1.3"/>
      <circle cx="124" cy="81" r="37" stroke="${accent}" stroke-opacity="0.42" stroke-width="1.4"/>
      <circle cx="124" cy="81" r="18" stroke="#9E1B1B" stroke-width="1.9"/>
      <line x1="22" y1="81" x2="226" y2="81" stroke="#657B8D" stroke-opacity="0.32"/>
      <line x1="124" y1="15" x2="124" y2="147" stroke="#657B8D" stroke-opacity="0.32"/>
      <circle cx="180" cy="81" r="4" fill="${accent}" fill-opacity="0.8"/>
      <circle cx="124" cy="44" r="4" fill="${accent}" fill-opacity="0.8"/>
      <rect x="120" y="77" width="8" height="8" fill="#9E1B1B"/>
    </svg>`;
  }
  if (collectionSlug.includes("leadership")) {
    return `<svg width="248" height="162" viewBox="0 0 248 162" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="247" height="161" fill="#FCFBF8" stroke="#D4CEC2"/>
      <polygon points="124,18 206,136 42,136" stroke="${accent}" stroke-opacity="0.26" stroke-width="1.3" fill="none"/>
      <polygon points="124,46 180,126 68,126" stroke="${accent}" stroke-opacity="0.44" stroke-width="1.5" fill="none"/>
      <line x1="124" y1="18" x2="124" y2="136" stroke="#9E1B1B" stroke-width="1.7"/>
      <circle cx="124" cy="46" r="4.5" fill="#9E1B1B"/>
      <circle cx="68" cy="126" r="3.5" fill="${accent}"/>
      <circle cx="180" cy="126" r="3.5" fill="${accent}"/>
    </svg>`;
  }
  if (collectionSlug.includes("foresight")) {
    return `<svg width="248" height="162" viewBox="0 0 248 162" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="247" height="161" fill="#FCFBF8" stroke="#D4CEC2"/>
      <path d="M24 130 Q 98 118, 224 28" stroke="#9E1B1B" stroke-width="2" fill="none"/>
      <path d="M24 130 Q 114 98, 224 70" stroke="${accent}" stroke-opacity="0.48" stroke-width="1.5" fill="none"/>
      <path d="M24 130 Q 130 126, 224 114" stroke="${accent}" stroke-opacity="0.24" stroke-width="1.2" fill="none"/>
      <line x1="24" y1="130" x2="224" y2="130" stroke="#657B8D" stroke-opacity="0.35"/>
      <circle cx="224" cy="28" r="4.5" fill="#9E1B1B"/>
      <circle cx="224" cy="70" r="3.5" fill="${accent}"/>
    </svg>`;
  }
  if (collectionSlug.includes("transformation")) {
    return `<svg width="248" height="162" viewBox="0 0 248 162" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="247" height="161" fill="#FCFBF8" stroke="#D4CEC2"/>
      <rect x="30" y="48" width="62" height="66" stroke="${accent}" stroke-opacity="0.3" stroke-width="1.4" fill="none"/>
      <polygon points="106,32 168,81 106,130" stroke="${accent}" stroke-opacity="0.52" stroke-width="1.5" fill="none"/>
      <rect x="154" y="40" width="60" height="82" stroke="#9E1B1B" stroke-width="1.8" fill="none"/>
      <line x1="61" y1="81" x2="184" y2="81" stroke="#9E1B1B" stroke-width="1.4"/>
    </svg>`;
  }
  if (collectionSlug.includes("intelligence")) {
    return `<svg width="248" height="162" viewBox="0 0 248 162" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="247" height="161" fill="#FCFBF8" stroke="#D4CEC2"/>
      <g stroke="${accent}" stroke-opacity="0.22" stroke-width="1">
        <line x1="30" y1="40" x2="218" y2="40"/>
        <line x1="30" y1="81" x2="218" y2="81"/>
        <line x1="30" y1="122" x2="218" y2="122"/>
        <line x1="74" y1="20" x2="74" y2="142"/>
        <line x1="124" y1="20" x2="124" y2="142"/>
        <line x1="174" y1="20" x2="174" y2="142"/>
      </g>
      <polyline points="40,120 74,81 124,90 174,40 212,28" stroke="#9E1B1B" stroke-width="2" fill="none"/>
      <circle cx="74" cy="81" r="4" fill="${accent}"/>
      <circle cx="124" cy="90" r="4" fill="${accent}"/>
      <circle cx="174" cy="40" r="5" fill="#9E1B1B"/>
    </svg>`;
  }
  return `<svg width="248" height="162" viewBox="0 0 248 162" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.5" y="0.5" width="247" height="161" fill="#FCFBF8" stroke="#D4CEC2"/>
    <rect x="34" y="26" width="72" height="108" stroke="${accent}" stroke-opacity="0.28" stroke-width="1.4"/>
    <rect x="88" y="42" width="72" height="92" stroke="${accent}" stroke-opacity="0.48" stroke-width="1.5"/>
    <rect x="142" y="58" width="72" height="76" stroke="#9E1B1B" stroke-width="1.9"/>
    <line x1="22" y1="134" x2="226" y2="134" stroke="#14253A" stroke-width="1.2"/>
    <rect x="174" y="92" width="8" height="8" fill="#9E1B1B"/>
  </svg>`;
}

export function renderReportPdfHtml(
  report: Report,
  collection: Collection | null,
  variant: "sample" | "full"
): string {
  const isSample = variant === "sample";
  const badgeText = isSample
    ? "FREE EXECUTIVE EXCERPT · DEMO EDITION"
    : report.isDemo
    ? "INSTITUTIONAL TEMPLATE · DEMO EDITION"
    : "COMMERCIAL RESEARCH MONOGRAPH";

  const collectionTitle = collection?.title ?? report.collectionSlug;
  const accentColor = report.coverTheme || "#14253A";
  const custom = report.customSections;

  const contextText =
    custom?.contextSignals ||
    `Within ${collectionTitle}, senior executives face compounding operating-model entropy as autonomous software execution, shortened product half-lives, and volatile capital markets outpace multi-layer approval chains. Isolating where structural latency accumulates allows leadership to redesign governance interfaces before competitive erosion becomes irreversible.`;

  const modelsText =
    custom?.emergingModels ||
    "Three structural archetypes govern modern institutional transitions: (1) Classical Functional Pyramids optimized for predictable compliance, (2) Modular Value-Stream Networks reducing cross-unit handoffs, and (3) Guarded Agentic Operating Architectures combining deterministic policy engines with human fiduciary oversight.";

  const implicationsText =
    custom?.strategicImplications ||
    `Designed specifically for ${report.targetAudience.join(", ")}. Capital allocation, promotion criteria, and audit telemetry must shift from rewarding headcount span-of-control toward owning resilient throughput, reversible experimentation gates, and audited decision quality.`;

  const scqaSituation =
    custom?.contextSignals
      ? custom.contextSignals.split(/(?<=\.)\s+/)[0] || custom.contextSignals
      : "Enterprises are re-architecting core operating layers as decision cycles compress below annual governance cadences.";
  const scqaComplication =
    custom?.emergingModels
      ? custom.emergingModels.split(/(?<=\.)\s+/)[0] || custom.emergingModels
      : "Legacy hierarchies introduce approval latency and coordination entropy when human-agent loops execute concurrently.";
  const scqaResolution =
    custom?.recommendations && custom.recommendations[0]
      ? custom.recommendations[0]
      : "Adopt polycentric governance, bounded delegation charters, and real-time audit telemetry across value streams.";
  const scenariosText =
    custom?.scenariosForesight ||
    "Over a 24-to-60-month horizon, firms diverge along governance readiness: organizations locking bounded delegation charters and real-time audit telemetry sustain asymmetric execution speed under tightening EU/global AI regulation, whereas uncoordinated automation triggers compounded coordination failure.";

  const recommendations =
    custom?.recommendations && custom.recommendations.length > 0
      ? custom.recommendations
      : [
          "Codify explicit decision-rights tiers separating irreversible capital/fiduciary choices from bounded automated execution.",
          "Re-anchor quarterly funding cadence around value-stream outcomes and cross-functional platform contracts rather than static silos.",
          "Deploy observable human-in-the-loop escalation gates before scaling high-autonomy AI workflows across regulated operations.",
        ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(report.title)} · ${BRAND.name}</title>
  <style>
    @page {
      size: A4;
      margin: 22mm 19mm 22mm 19mm;
      @top-left {
        content: "Rahmani-Roudès Insights";
        font-family: Georgia, "Times New Roman", serif;
        font-size: 8.5pt;
        font-weight: 700;
        color: #14253A;
        border-bottom: 0.5pt solid #DCD6CA;
        padding-bottom: 4pt;
      }
      @top-right {
        content: "${escapeHtml(collectionTitle.toUpperCase())}";
        font-family: "Inter", Arial, sans-serif;
        font-size: 7.5pt;
        letter-spacing: 0.12em;
        color: #657B8D;
        border-bottom: 0.5pt solid #DCD6CA;
        padding-bottom: 4pt;
      }
      @bottom-left {
        content: "Published by Jérôme M. Rahmani-Roudès · ${escapeHtml(badgeText)}";
        font-family: "Inter", Arial, sans-serif;
        font-size: 7.5pt;
        color: #546677;
        border-top: 0.5pt solid #DCD6CA;
        padding-top: 4pt;
      }
      @bottom-right {
        content: "Page " counter(page) " of " counter(pages);
        font-family: "Inter", Arial, sans-serif;
        font-size: 8pt;
        font-weight: 600;
        color: #14253A;
        border-top: 0.5pt solid #DCD6CA;
        padding-top: 4pt;
      }
    }
    @page :first {
      margin: 0;
      @top-left { content: none; border: none; }
      @top-right { content: none; border: none; }
      @bottom-left { content: none; border: none; }
      @bottom-right { content: none; border: none; }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Georgia, "Times New Roman", serif;
      color: #262A30;
      font-size: 10pt;
      line-height: 1.58;
      background: #FFFFFF;
    }
    .sans {
      font-family: "Inter", "Segoe UI", Arial, sans-serif;
    }
    .cover {
      width: 210mm;
      height: 297mm;
      padding: 20mm 21mm 18mm 21mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #FFFFFF;
      border-top: 8.5mm solid ${accentColor};
      page-break-after: always;
    }
    .cover-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1.5pt solid #14253A;
      padding-bottom: 13pt;
    }
    .brand-lockup {
      display: flex;
      align-items: center;
      gap: 10pt;
    }
    .brand-name {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 3pt;
      font-size: 13.5pt;
      font-weight: 700;
      color: #14253A;
      line-height: 0.92;
      font-family: Georgia, "Times New Roman", serif;
    }
    .demo-pill {
      font-size: 7pt;
      letter-spacing: 0.11em;
      text-transform: uppercase;
      padding: 5pt 9pt;
      border: 1pt solid #14253A;
      color: #14253A;
      background: #F6F4EE;
      font-weight: 700;
    }
    .cover-hero {
      display: grid;
      grid-template-columns: 1.28fr 0.72fr;
      gap: 18pt;
      align-items: center;
      margin: 14mm 0 10mm 0;
    }
    .collection-kicker {
      display: inline-flex;
      align-items: center;
      gap: 8pt;
      font-size: 8pt;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #9E1B1B;
      margin-bottom: 10pt;
      font-weight: 700;
    }
    .kicker-bar {
      display: inline-block;
      width: 22pt;
      height: 1.8pt;
      background: #9E1B1B;
    }
    .cover-title {
      font-size: 28pt;
      line-height: 1.08;
      color: #14253A;
      margin: 0 0 12pt 0;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .cover-subtitle {
      font-size: 11.5pt;
      line-height: 1.44;
      color: #354350;
      margin: 0 0 16pt 0;
    }
    .cover-rule {
      width: 48mm;
      height: 2pt;
      background: #9E1B1B;
    }
    .scqa-banner {
      background: #FCFBF8;
      border: 1pt solid #DCD6CA;
      border-top: 2.5pt solid #14253A;
      padding: 12pt 14pt;
      margin-bottom: 12pt;
    }
    .scqa-label {
      font-size: 7.5pt;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      color: #9E1B1B;
      font-weight: 700;
      margin-bottom: 6pt;
    }
    .scqa-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10pt;
    }
    .scqa-col-title {
      font-size: 7.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #14253A;
      margin-bottom: 3pt;
    }
    .scqa-text {
      font-size: 8.2pt;
      line-height: 1.42;
      color: #354350;
      margin: 0;
    }
    .callout {
      background: #F6F4EE;
      border-left: 3pt solid #9E1B1B;
      padding: 10pt 12pt;
      margin: 10pt 0;
    }
    .callout-title {
      font-size: 7.5pt;
      text-transform: uppercase;
      letter-spacing: 0.13em;
      color: #14253A;
      font-weight: 700;
      margin-bottom: 4pt;
    }
    .cover-meta {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10pt;
      border-top: 1pt solid #D4CEC2;
      border-bottom: 1pt solid #D4CEC2;
      padding: 10pt 0;
      font-size: 8pt;
    }
    .meta-label {
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: #657B8D;
      font-size: 7pt;
      margin-bottom: 2pt;
    }
    .meta-value {
      color: #14253A;
      font-weight: 700;
      line-height: 1.3;
    }
    .cover-footer {
      padding-top: 9pt;
      display: flex;
      justify-content: space-between;
      font-size: 7.5pt;
      color: #546677;
    }
    .section {
      margin-bottom: 16pt;
    }
    .page-break {
      page-break-before: always;
    }
    .section-num {
      font-size: 7.5pt;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #9E1B1B;
      font-weight: 700;
      margin-bottom: 3pt;
    }
    .action-title {
      font-size: 16.5pt;
      line-height: 1.18;
      color: #14253A;
      margin: 0 0 10pt 0;
      padding-bottom: 6pt;
      border-bottom: 1.5pt solid #14253A;
      font-weight: 700;
    }
    .sub-deck {
      font-size: 10pt;
      font-style: italic;
      color: #475868;
      margin: -4pt 0 12pt 0;
    }
    h3 {
      font-size: 10.5pt;
      color: #14253A;
      margin: 12pt 0 5pt 0;
      letter-spacing: 0.01em;
    }
    p {
      margin: 0 0 8pt 0;
    }
    .two-col {
      column-count: 2;
      column-gap: 18pt;
      text-align: justify;
    }
    .dropcap::first-letter {
      float: left;
      font-size: 31pt;
      line-height: 0.84;
      padding-right: 6pt;
      padding-top: 2pt;
      color: #9E1B1B;
      font-weight: 700;
    }
    .pull-quote {
      border-top: 1.5pt solid #9E1B1B;
      border-bottom: 1.5pt solid #14253A;
      background: #FCFBF8;
      padding: 10pt 12pt;
      margin: 12pt 0;
      font-style: italic;
      font-size: 10.5pt;
      line-height: 1.48;
      color: #14253A;
      break-inside: avoid;
    }
    ul {
      margin: 5pt 0 9pt 0;
      padding-left: 15pt;
    }
    li {
      margin-bottom: 4.5pt;
    }
    .exhibit-card {
      border: 1pt solid #D4CEC2;
      background: #FFFFFF;
      padding: 11pt 12pt;
      margin: 12pt 0;
      break-inside: avoid;
    }
    .exhibit-header {
      border-bottom: 1pt solid #EAE5DA;
      padding-bottom: 6pt;
      margin-bottom: 8pt;
    }
    .exhibit-id {
      font-size: 7.5pt;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #9E1B1B;
    }
    .exhibit-title {
      font-size: 11pt;
      font-weight: 700;
      color: #14253A;
      margin-top: 2pt;
      line-height: 1.25;
    }
    .exhibit-source {
      font-size: 7.5pt;
      color: #657B8D;
      margin-top: 6pt;
      border-top: 0.5pt solid #EAE5DA;
      padding-top: 4pt;
    }
    .zoom-box {
      background: #EAEEF2;
      border-left: 3pt solid #14253A;
      padding: 9pt 12pt;
      margin: 10pt 0;
      break-inside: avoid;
    }
    .zoom-kicker {
      font-size: 7pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      color: #14253A;
      margin-bottom: 3pt;
    }
    .pillars-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 9pt;
      margin: 10pt 0;
      break-inside: avoid;
    }
    .pillar-card {
      border: 1pt solid #D4CEC2;
      background: #FCFBF8;
      padding: 8pt 9pt;
    }
    .pillar-num {
      font-size: 7pt;
      font-weight: 700;
      color: #9E1B1B;
      letter-spacing: 0.12em;
    }
    .pillar-head {
      font-size: 9pt;
      font-weight: 700;
      color: #14253A;
      margin: 2pt 0 4pt 0;
    }
    .framework-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 6pt;
      margin: 10pt 0;
      break-inside: avoid;
    }
    .framework-box {
      border: 1pt solid #D4CEC2;
      background: #FCFBF8;
      padding: 7pt;
    }
    .framework-step {
      font-size: 8.5pt;
      font-weight: 700;
      color: #14253A;
    }
    .framework-verb {
      font-size: 7pt;
      color: #9E1B1B;
      text-transform: uppercase;
      font-weight: 700;
      margin-bottom: 3pt;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 6pt 0 4pt 0;
      font-size: 8.3pt;
    }
    th {
      background: #14253A;
      color: #FFFFFF;
      font-weight: 700;
      padding: 6.5pt 7pt;
      text-align: left;
      border: 0.5pt solid #14253A;
    }
    td {
      border: 0.5pt solid #D4CEC2;
      padding: 6pt 7pt;
      text-align: left;
      vertical-align: top;
      color: #262A30;
    }
    tr:nth-child(even) td {
      background: #FCFBF8;
    }
    .toc-row {
      display: flex;
      justify-content: space-between;
      border-bottom: 0.5pt dotted #B8B0A2;
      padding: 4.5pt 0;
      font-size: 9pt;
    }
  </style>
</head>
<body>
  <!-- PAGE 1: EDITORIAL MONOGRAPH COVER -->
  <section class="cover">
    <div class="cover-top">
      <div class="brand-lockup">
        <svg width="40" height="40" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <rect x="0" y="0" width="44" height="44" fill="#14253A" />
          <rect x="0" y="40" width="44" height="4" fill="#9E1B1B" />
          <text x="22" y="27" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="19" letter-spacing="-1.2">RR</text>
        </svg>
        <div class="brand-name">
          <span>Rahmani-Roudès</span>
          <span style="font-family:Inter,Arial,sans-serif;font-size:7pt;font-weight:700;line-height:1;color:#9E1B1B;letter-spacing:0.25em;text-transform:uppercase;">INSIGHTS</span>
        </div>
      </div>
      <div class="demo-pill sans">${escapeHtml(badgeText)}</div>
    </div>

    <div class="cover-hero">
      <div>
        <div class="collection-kicker sans">
          <span class="kicker-bar"></span>
          <span>Collection ${escapeHtml(collection?.code || "00")} · ${escapeHtml(collectionTitle)}</span>
        </div>
        <h1 class="cover-title">${escapeHtml(report.title)}</h1>
        <p class="cover-subtitle">${escapeHtml(report.subtitle)}</p>
        <div class="cover-rule"></div>
      </div>
      <div>
        ${renderCoverArtworkSvg(accentColor, report.collectionSlug)}
      </div>
    </div>

    <div>
      <div class="scqa-banner">
        <div class="scqa-label sans">Pyramid Synthesis · Executive Framing (SCQA)</div>
        <div class="scqa-grid">
          <div>
            <div class="scqa-col-title sans">01 · Situation</div>
            <p class="scqa-text">${escapeHtml(scqaSituation)}</p>
          </div>
          <div>
            <div class="scqa-col-title sans">02 · Complication</div>
            <p class="scqa-text">${escapeHtml(scqaComplication)}</p>
          </div>
          <div>
            <div class="scqa-col-title sans">03 · Resolution</div>
            <p class="scqa-text">${escapeHtml(scqaResolution)}</p>
          </div>
        </div>
      </div>

      <div class="callout">
        <div class="callout-title sans">Institutional Scope &amp; Analytical Transparency</div>
        <p style="margin:0;font-size:8.5pt;">
          ${escapeHtml(report.aiGeneratedProvider ? `Structural draft prepared with ${report.aiGeneratedProvider}. ` : "")}
          Engineered to the 11-section Rahmani-Roudès Insights standard. Diagrams illustrate causal structural mechanics; empirical company citations are strictly verified prior to commercial release.
        </p>
      </div>

      <div class="cover-meta sans">
        <div>
          <div class="meta-label">Practice Pillar</div>
          <div class="meta-value">${escapeHtml(collectionTitle)}</div>
        </div>
        <div>
          <div class="meta-label">Framework</div>
          <div class="meta-value">Scan · Analyze · Decode</div>
        </div>
        <div>
          <div class="meta-label">Publisher</div>
          <div class="meta-value">Jérôme M. Rahmani-Roudès</div>
        </div>
        <div>
          <div class="meta-label">Edition</div>
          <div class="meta-value">${escapeHtml(report.pageCount ? `${report.pageCount} pp · Digital A4` : report.format)}</div>
        </div>
      </div>
      <div class="cover-footer sans">
        <span>Rahmani-Roudès Insights · ${BRAND.tagline}</span>
        <span>${report.publishedAt || "2026 Editorial Edition"}</span>
      </div>
    </div>
  </section>

  <!-- PAGE 2: EXECUTIVE SUMMARY (TWO-COLUMN FEATURE + PYRAMID QUESTIONS + ZOOM-IN) -->
  <section class="section">
    <div class="section-num sans">01 · Executive Synthesis</div>
    <h2 class="action-title">Strategic Clarity Requires Closing the Gap Between Decision Speed and Governance Control</h2>
    <p class="sub-deck">${escapeHtml(report.subtitle)}</p>

    <div class="two-col">
      ${report.editorialPresentation
        .split(/\n\n+/)
        .map((para, idx) => `<p${idx === 0 ? ' class="dropcap"' : ""}>${escapeHtml(para)}</p>`)
        .join("")}
      <p>${escapeHtml(contextText)}</p>
    </div>

    <div class="pull-quote">
      “Structural advantage no longer belongs to the largest hierarchy; it accrues to the institution that resolves coordination latency without surrendering fiduciary accountability.”
    </div>

    <div class="pillars-3 sans">
      ${report.keyTakeaways
        .slice(0, 3)
        .map(
          (k, idx) => `<div class="pillar-card">
            <div class="pillar-num">FINDING 0${idx + 1}</div>
            <div class="pillar-head">Key Structural Takeaway</div>
            <div style="font-size:8pt;line-height:1.4;color:#354350;">${escapeHtml(k)}</div>
          </div>`
        )
        .join("")}
    </div>

    <div class="zoom-box">
      <div class="zoom-kicker sans">Zoom-In · Core Questions Addressed by This Monograph</div>
      <ul style="margin:0;font-size:9pt;">
        ${report.questionsAnswered.map((q) => `<li>${escapeHtml(q)}</li>`).join("")}
      </ul>
    </div>
  </section>

  <!-- PAGE 3: STRUCTURAL EXHIBIT 1 & RRI 5-STAGE FRAMEWORK -->
  <section class="section page-break">
    <div class="section-num sans">02 · Structural Exhibits &amp; Analytical Method</div>
    <h2 class="action-title">Guarded Agentic Architectures Cut Coordination Latency Without Diluting Control</h2>

    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 1 · Operating Model Architecture</div>
        <div class="exhibit-title">Decision Autonomy vs. Governance Auditability Across Organizational Forms</div>
      </div>
      <svg width="100%" height="190" viewBox="0 0 600 190" xmlns="http://www.w3.org/2000/svg">
        <rect x="65" y="16" width="490" height="136" fill="#FCFBF8" stroke="#D4CEC2"/>
        <line x1="310" y1="16" x2="310" y2="152" stroke="#B8B0A2" stroke-dasharray="4 3"/>
        <line x1="65" y1="84" x2="555" y2="84" stroke="#B8B0A2" stroke-dasharray="4 3"/>
        <text x="76" y="30" font-family="Inter,Arial,sans-serif" font-size="8" fill="#657B8D">HIGH AUDITABILITY / LOW AUTONOMY</text>
        <text x="322" y="30" font-family="Inter,Arial,sans-serif" font-size="8" font-weight="bold" fill="#9E1B1B">TARGET ZONE: GUARDED AUTONOMY</text>
        <text x="76" y="143" font-family="Inter,Arial,sans-serif" font-size="8" fill="#657B8D">BUREAUCRATIC DRIFT RISK</text>
        <text x="322" y="143" font-family="Inter,Arial,sans-serif" font-size="8" fill="#657B8D">UNBOUNDED EXPERIMENTATION RISK</text>
        <path d="M150 56 Q 270 102 365 76 T 490 48" stroke="#9E1B1B" stroke-width="1.4" stroke-dasharray="3 2" fill="none"/>
        <circle cx="150" cy="56" r="9" fill="#657B8D"/>
        <text x="150" y="42" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9" font-weight="600" fill="#14253A">Classical Pyramid</text>
        <circle cx="240" cy="116" r="9" fill="#475868"/>
        <text x="180" y="120" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9" fill="#354350">Ad-Hoc Silos</text>
        <circle cx="365" cy="74" r="10" fill="#14253A"/>
        <text x="365" y="96" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9" font-weight="600" fill="#14253A">Modular Streams</text>
        <circle cx="490" cy="48" r="11" fill="#9E1B1B"/>
        <text x="488" y="69" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9" font-weight="bold" fill="#9E1B1B">Guarded AI-Native Pod</text>
        <text x="310" y="174" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9" font-weight="bold" fill="#14253A">Operational Decision Velocity &amp; Bounded Delegation →</text>
        <text x="20" y="84" text-anchor="middle" transform="rotate(-90 20 84)" font-family="Inter,Arial,sans-serif" font-size="9" font-weight="bold" fill="#14253A">Governance Control →</text>
      </svg>
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Conceptual Structural Framework (non-empirical conceptual synthesis).</div>
    </div>

    <h3>RRI Five-Stage Analytical Methodology</h3>
    <div class="framework-grid sans">
      ${RRI_FRAMEWORK_STAGES.map(
        (stage) => `<div class="framework-box">
          <div class="framework-step">${stage.code} · ${stage.step}</div>
          <div class="framework-verb">${stage.verb}</div>
          <div style="font-size:7.4pt;line-height:1.35;color:#30343B;">${escapeHtml(stage.description)}</div>
        </div>`
      ).join("")}
    </div>

    <h3>Executive Table of Contents</h3>
    <div class="sans">
      <div class="toc-row"><span>01. Executive Synthesis &amp; Core Questions</span><span>Page 2</span></div>
      <div class="toc-row"><span>02. Exhibit 1 &amp; Five-Stage Methodology (Scan to Translate)</span><span>Page 3</span></div>
      <div class="toc-row"><span>03. Exhibit 2 · Comparative Operating-Model Matrix</span><span>Page 4</span></div>
      ${
        isSample
          ? `<div class="toc-row" style="color:#657B8D;"><span>04–11. Full Scenarios, Horizon Bifurcation Exhibit &amp; Governance Action Roadmap</span><span>Full Edition (€${report.priceEur})</span></div>`
          : `<div class="toc-row"><span>04. Strategic Implications &amp; Exhibit 3 Horizon Trajectories</span><span>Page 5</span></div>
             <div class="toc-row"><span>05. Executive Action Plan, Scope Notice &amp; References</span><span>Page 6</span></div>`
      }
    </div>
  </section>

  <!-- PAGE 4: COMPARATIVE MATRIX & ZOOM-IN -->
  <section class="section page-break">
    <div class="section-num sans">03 · Comparative Structural Intelligence</div>
    <h2 class="action-title">Three Competing Operating Topologies Exhibit Divergent Scaling Economics</h2>
    <p>${escapeHtml(modelsText)}</p>

    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 2 · Comparative Benchmark</div>
        <div class="exhibit-title">Structural Trade-Offs Across Legacy, Modular, and Guarded AI-Native Enterprises</div>
      </div>
      <table class="sans">
        <thead>
          <tr>
            <th>Structural Dimension</th>
            <th>Classical Hierarchy</th>
            <th>Modular Value Streams</th>
            <th>Guarded AI-Native Model</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Primary Coordination Unit</strong></td>
            <td>Functional department</td>
            <td>Cross-functional product squad</td>
            <td>Human-supervised agentic pod</td>
          </tr>
          <tr>
            <td><strong>Decision Latency</strong></td>
            <td>High (multi-tier approval chains)</td>
            <td>Moderate (quarterly OKR cadences)</td>
            <td>Low (policy-gated execution loops)</td>
          </tr>
          <tr>
            <td><strong>Capital Reallocation</strong></td>
            <td>Annual static budget cycles</td>
            <td>Semi-annual portfolio reviews</td>
            <td>Continuous telemetry-triggered shifts</td>
          </tr>
          <tr>
            <td><strong>Accountability Mechanism</strong></td>
            <td>Supervisory span-of-control</td>
            <td>Outcome ownership &amp; SLAs</td>
            <td>Deterministic guardrails &amp; audit logs</td>
          </tr>
          <tr>
            <td><strong>Primary Failure Mode</strong></td>
            <td>Operating-model entropy &amp; slowness</td>
            <td>Duplicate tooling &amp; alignment drift</td>
            <td>Silent error cascades without gates</td>
          </tr>
        </tbody>
      </table>
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights structural comparative synthesis.</div>
    </div>

    ${
      isSample
        ? `<div class="zoom-box">
            <div class="zoom-kicker sans">Topics Monitored in Full Monograph (${report.pageCount || 40} Pages Target)</div>
            <p style="margin:0 0 6pt 0;font-size:9pt;">${report.topics.map(escapeHtml).join(" · ")}</p>
          </div>
          <div class="callout" style="margin-top:14pt;">
            <div class="callout-title sans">End of Free Executive Excerpt</div>
            <p style="margin:0;font-size:9pt;">
              Unlock the full monograph of <strong>${escapeHtml(report.title)}</strong> (€${report.priceEur} single license or annual Individual / Corporate / Executive membership) to access Horizon Scenario Trajectories (Exhibit 3), Executive Action Roadmap Tables, and complete Source Filings.
            </p>
          </div>`
        : ``
    }
  </section>

  ${
    !isSample
      ? `
  <!-- PAGE 5: HORIZON SCENARIOS EXHIBIT 3 & IMPLICATIONS -->
  <section class="section page-break">
    <div class="section-num sans">04 · Strategic Foresight &amp; Horizon Trajectories</div>
    <h2 class="action-title">A 24-to-60-Month Bifurcation Separates Polycentric Leaders from Incumbent Laggards</h2>
    <p>${escapeHtml(implicationsText)}</p>

    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 3 · Foresight Scenario Horizon</div>
        <div class="exhibit-title">Structural Execution Velocity Trajectory Over 60 Months Under Tightening Governance</div>
      </div>
      <svg width="100%" height="165" viewBox="0 0 600 165" xmlns="http://www.w3.org/2000/svg">
        <rect x="60" y="14" width="500" height="118" fill="#FCFBF8" stroke="#D4CEC2"/>
        <line x1="226" y1="14" x2="226" y2="132" stroke="#DCD6CA" stroke-dasharray="3 3"/>
        <line x1="393" y1="14" x2="393" y2="132" stroke="#DCD6CA" stroke-dasharray="3 3"/>
        <path d="M70 112 Q 220 96, 540 28" stroke="#9E1B1B" stroke-width="2.2" fill="none"/>
        <path d="M70 112 Q 240 94, 540 66" stroke="#14253A" stroke-width="1.8" fill="none"/>
        <path d="M70 112 Q 260 110, 540 106" stroke="#657B8D" stroke-width="1.4" stroke-dasharray="4 3" fill="none"/>
        <text x="415" y="25" font-family="Inter,Arial,sans-serif" font-size="8.5" font-weight="bold" fill="#9E1B1B">Guarded Agentic Compounding</text>
        <text x="425" y="61" font-family="Inter,Arial,sans-serif" font-size="8.5" font-weight="600" fill="#14253A">Modular Re-Architecture</text>
        <text x="435" y="100" font-family="Inter,Arial,sans-serif" font-size="8.5" fill="#657B8D">Classical Extrapolation</text>
        <text x="140" y="148" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="8" font-weight="bold" fill="#475868">0–12m · Foundation</text>
        <text x="310" y="148" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="8" font-weight="bold" fill="#475868">12–36m · Scale</text>
        <text x="476" y="148" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="8" font-weight="bold" fill="#9E1B1B">36–60m · Advantage</text>
      </svg>
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights multi-horizon scenario stress test.</div>
    </div>

    <div class="zoom-box">
      <div class="zoom-kicker sans">Zoom-In · Multi-Horizon Foresight Assessment</div>
      <p style="margin:0;font-size:9.2pt;">${escapeHtml(scenariosText)}</p>
    </div>
  </section>

  <!-- PAGE 6: GOVERNANCE ACTION ROADMAP & REFERENCES -->
  <section class="section page-break">
    <div class="section-num sans">05 · Board &amp; C-Suite Action Agenda</div>
    <h2 class="action-title">Immediate Sequencing Anchors Accountability Before Scaling Autonomous Execution</h2>

    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 4 · Action Sequencing</div>
        <div class="exhibit-title">Executive Governance Mandates &amp; Control Gates</div>
      </div>
      <table class="sans">
        <thead>
          <tr>
            <th>Priority Recommendation</th>
            <th>Executive Owner</th>
            <th>Target Horizon</th>
            <th>Verification Gate</th>
          </tr>
        </thead>
        <tbody>
          ${recommendations
            .map(
              (rec, i) => `<tr>
                <td>${escapeHtml(rec)}</td>
                <td>${i === 0 ? "CEO / CSO" : i === 1 ? "COO / CFO" : "CRO / CTO"}</td>
                <td>${i === 0 ? "0–90 Days" : i === 1 ? "3–9 Months" : "6–18 Months"}</td>
                <td>${i === 0 ? "Decision-rights charter signed" : i === 1 ? "Value-stream budget shift" : "Audit telemetry pass rate"}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <h3>Corporate Case Study Scope &amp; Citations</h3>
    <p style="font-size:9.2pt;">Primary institutional filings, regulatory citations, and verified peer-reviewed corporate case annexes are incorporated prior to finalized commercial release. Template editions exclude fabricated enterprise metrics or unverified case statistics.</p>

    <div class="callout">
      <div class="callout-title sans">Publication Attribution</div>
      <p style="margin:0;font-size:8.8pt;">
        Published by <strong>Jérôme M. Rahmani-Roudès</strong> · Rahmani-Roudès Insights (Independent Strategic Research &amp; Organizational Intelligence). Intended strictly for licensed institutional and executive governance use.
      </p>
    </div>
  </section>`
      : ""
  }
</body>
</html>`;
}
