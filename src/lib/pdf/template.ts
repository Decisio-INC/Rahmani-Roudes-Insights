import { BRAND, RRI_FRAMEWORK_STAGES } from "@/lib/data/seed";
import { renderFullMonographChapters } from "@/lib/pdf/chapters";
import type { Collection, Report } from "@/lib/types";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripDemoLabels(text: string): string {
  return text
    .replace(/^Demo Catalog Entry:\s*/i, "")
    .replace(/^Demo Executive Dossier:\s*/i, "")
    .replace(/^Demo Preview:\s*/i, "");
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
    ? "FREE EXECUTIVE EXCERPT"
    : report.isExecutiveOnly
    ? "EXECUTIVE INTELLIGENCE DOSSIER"
    : "COMMERCIAL RESEARCH MONOGRAPH";

  const collectionTitle = collection?.title ?? report.collectionSlug;
  const accentColor = report.coverTheme || "#14253A";
  const custom = report.customSections;

  const presentationText = stripDemoLabels(report.editorialPresentation);
  const takeawaysList = report.keyTakeaways.map(stripDemoLabels);

  const contextText =
    custom?.contextSignals ||
    `Within ${collectionTitle}, senior executives confront rising operating-model entropy as execution cycles outpace traditional multi-tier approval cadences. Isolating where structural latency accumulates allows boards to redesign governance interfaces around ${report.title}.`;

  const modelsText =
    custom?.emergingModels ||
    "Three structural archetypes govern modern institutional transitions: Classical Functional Pyramids optimized for predictable compliance, Modular Value-Stream Networks reducing handoffs, and Guarded Target Architectures combining explicit boundaries with measurable telemetry.";

  const implicationsText =
    custom?.strategicImplications ||
    `Prepared specifically for ${report.targetAudience.join(", ")}. Aligns capital allocation, managerial accountability, and oversight telemetry around durable institutional throughput.`;

  const scenariosText =
    custom?.scenariosForesight ||
    "Across a 24-to-60-month horizon, enterprises diverge along structural governance readiness: institutions locking explicit delegation charters and telemetry sustain compounding advantage under tightening regulation.";

  const recommendations =
    custom?.recommendations && custom.recommendations.length > 0
      ? custom.recommendations
      : [
          "Codify explicit decision-rights tiers separating irreversible capital/fiduciary choices from bounded operational execution.",
          "Re-anchor quarterly funding cadence around value-stream outcomes and cross-functional interface contracts rather than static silos.",
          "Deploy observable oversight gates and escalation budgets prior to enterprise-wide workflow scaling.",
        ];

  const scqaSituation =
    custom?.contextSignals?.split(/(?<=\.)\s+/)[0] ||
    contextText.split(/(?<=\.)\s+/)[0];
  const scqaComplication =
    custom?.emergingModels?.split(/(?<=\.)\s+/)[0] ||
    modelsText.split(/(?<=\.)\s+/)[0];
  const scqaResolution = recommendations[0];

  const page2ActionTitle =
    custom?.page2ActionTitle ||
    `${report.title}: Resolving Structural Tension Between Speed and Governance Rigor`;
  const pullQuote =
    custom?.pullQuote ||
    "Structural advantage belongs not to the largest hierarchy, but to the organization that removes coordination latency without diluting accountability.";
  const page3ActionTitle =
    custom?.page3ActionTitle ||
    "Mapping Structural Authority Against Execution Speed Isolates Target Operating Designs";
  const exhibit1Title =
    custom?.exhibit1Title ||
    `Governance Control vs. Execution Velocity in ${report.title}`;
  const exhibit1XAxis =
    custom?.exhibit1XAxis || "Operational Decision Velocity & Bounded Autonomy →";
  const exhibit1YAxis = custom?.exhibit1YAxis || "Governance Control →";
  const exhibit1QuadTopLeft =
    custom?.exhibit1QuadTopLeft || "HIGH CONTROL / LOW VELOCITY";
  const exhibit1QuadTopRight =
    custom?.exhibit1QuadTopRight || "TARGET ZONE: COHERENT AUTONOMY";
  const exhibit1Nodes = custom?.exhibit1Nodes || [
    "Classical Pyramid",
    "Ad-Hoc Silos",
    "Modular Streams",
    "Target Architecture",
  ];

  const page4ActionTitle =
    custom?.page4ActionTitle ||
    `Comparative Operating Topologies Exhibit Divergent Economics for ${report.title}`;
  const exhibit2Title =
    custom?.exhibit2Title ||
    `Comparative Structural Matrix · ${collectionTitle}`;
  const comparisonCols = custom?.comparisonColumns || [
    "Legacy Model",
    "Transitional Network",
    "Frontier Target Model",
  ];
  const comparisonRows = custom?.comparisonRows || [
    {
      dimension: "Primary Coordination Unit",
      col1: "Functional department",
      col2: "Cross-functional product squad",
      col3: "Bounded autonomous capability pod",
    },
    {
      dimension: "Decision Latency",
      col1: "High (multi-tier approvals)",
      col2: "Moderate (quarterly OKR cycles)",
      col3: "Low (policy-gated execution)",
    },
    {
      dimension: "Capital Reallocation",
      col1: "Annual static budgets",
      col2: "Semi-annual portfolio reviews",
      col3: "Continuous telemetry-linked shifts",
    },
    {
      dimension: "Control Mechanism",
      col1: "Supervisory span-of-control",
      col2: "Outcome SLAs & charters",
      col3: "Deterministic guardrails & logs",
    },
    {
      dimension: "Failure Mode",
      col1: "Operating entropy & delay",
      col2: "Platform duplication drift",
      col3: "Uncaught cascades if ungated",
    },
  ];

  const page5ActionTitle =
    custom?.page5ActionTitle ||
    `A 24-to-60-Month Bifurcation Separates Structural Leaders Around ${report.title}`;
  const exhibit3Title =
    custom?.exhibit3Title ||
    `60-Month Strategic Trajectory Under Divergent Structural Choices`;
  const exhibit3Lines = custom?.exhibit3Lines || [
    "Target Frontier Architecture",
    "Incremental Modular Shift",
    "Legacy Extrapolation",
  ];

  const page6ActionTitle =
    custom?.page6ActionTitle ||
    "Executive Sequencing Anchors Accountability Across Immediate and Medium-Term Horizons";
  const recOwners = custom?.recommendationOwners || ["CEO / CSO", "COO / CFO", "CRO / CTO"];
  const recHorizons = custom?.recommendationHorizons || [
    "0–90 Days",
    "3–9 Months",
    "6–18 Months",
  ];
  const recGates = custom?.recommendationGates || [
    "Charter signed & published",
    "Reallocation gate activated",
    "Audit telemetry verified",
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
      line-height: 1.56;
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
      margin: 12mm 0 8mm 0;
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
      font-size: 27pt;
      line-height: 1.09;
      color: #14253A;
      margin: 0 0 11pt 0;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .cover-subtitle {
      font-size: 11.2pt;
      line-height: 1.44;
      color: #354350;
      margin: 0 0 14pt 0;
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
      padding: 11pt 13pt;
      margin-bottom: 11pt;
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
      font-size: 8pt;
      line-height: 1.4;
      color: #354350;
      margin: 0;
    }
    .callout {
      background: #F6F4EE;
      border-left: 3pt solid #9E1B1B;
      padding: 9pt 12pt;
      margin: 9pt 0;
    }
    .callout-title {
      font-size: 7.5pt;
      text-transform: uppercase;
      letter-spacing: 0.13em;
      color: #14253A;
      font-weight: 700;
      margin-bottom: 3.5pt;
    }
    .cover-meta {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10pt;
      border-top: 1pt solid #D4CEC2;
      border-bottom: 1pt solid #D4CEC2;
      padding: 9pt 0;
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
      padding-top: 8pt;
      display: flex;
      justify-content: space-between;
      font-size: 7.5pt;
      color: #546677;
    }
    .section {
      margin-bottom: 14pt;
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
      font-size: 15.5pt;
      line-height: 1.18;
      color: #14253A;
      margin: 0 0 9pt 0;
      padding-bottom: 5pt;
      border-bottom: 1.5pt solid #14253A;
      font-weight: 700;
    }
    .sub-deck {
      font-size: 9.8pt;
      font-style: italic;
      color: #475868;
      margin: -3pt 0 10pt 0;
    }
    h3 {
      font-size: 10.5pt;
      color: #14253A;
      margin: 11pt 0 5pt 0;
      letter-spacing: 0.01em;
    }
    p {
      margin: 0 0 7.5pt 0;
    }
    .two-col {
      column-count: 2;
      column-gap: 18pt;
      text-align: justify;
      font-size: 9.6pt;
    }
    .dropcap::first-letter {
      float: left;
      font-size: 29pt;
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
      padding: 9pt 12pt;
      margin: 10pt 0;
      font-style: italic;
      font-size: 10pt;
      line-height: 1.46;
      color: #14253A;
      break-inside: avoid;
    }
    ul {
      margin: 4pt 0 8pt 0;
      padding-left: 15pt;
    }
    li {
      margin-bottom: 4pt;
    }
    .exhibit-card {
      border: 1pt solid #D4CEC2;
      background: #FFFFFF;
      padding: 10pt 12pt;
      margin: 10pt 0;
      break-inside: avoid;
    }
    .exhibit-header {
      border-bottom: 1pt solid #EAE5DA;
      padding-bottom: 5pt;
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
      font-size: 10.8pt;
      font-weight: 700;
      color: #14253A;
      margin-top: 2pt;
      line-height: 1.25;
    }
    .exhibit-source {
      font-size: 7.3pt;
      color: #657B8D;
      margin-top: 5pt;
      border-top: 0.5pt solid #EAE5DA;
      padding-top: 4pt;
    }
    .zoom-box {
      background: #EAEEF2;
      border-left: 3pt solid #14253A;
      padding: 8.5pt 11pt;
      margin: 9pt 0;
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
      gap: 8pt;
      margin: 9pt 0;
      break-inside: avoid;
    }
    .pillar-card {
      border: 1pt solid #D4CEC2;
      background: #FCFBF8;
      padding: 7.5pt 8.5pt;
    }
    .pillar-num {
      font-size: 7pt;
      font-weight: 700;
      color: #9E1B1B;
      letter-spacing: 0.12em;
    }
    .pillar-head {
      font-size: 8.5pt;
      font-weight: 700;
      color: #14253A;
      margin: 2pt 0 3.5pt 0;
    }
    .framework-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 6pt;
      margin: 9pt 0;
      break-inside: avoid;
    }
    .framework-box {
      border: 1pt solid #D4CEC2;
      background: #FCFBF8;
      padding: 6.5pt;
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
      margin: 5pt 0 4pt 0;
      font-size: 8.2pt;
    }
    th {
      background: #14253A;
      color: #FFFFFF;
      font-weight: 700;
      padding: 6pt 7pt;
      text-align: left;
      border: 0.5pt solid #14253A;
    }
    td {
      border: 0.5pt solid #D4CEC2;
      padding: 5.5pt 7pt;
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
      padding: 4pt 0;
      font-size: 8.8pt;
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
        <div class="callout-title sans">Institutional Scope &amp; Analytical Rigor</div>
        <p style="margin:0;font-size:8.4pt;">
          ${escapeHtml(report.aiGeneratedProvider ? `Prepared with ${report.aiGeneratedProvider}. ` : "")}
          Engineered to the 11-section Rahmani-Roudès Insights monograph standard. Exhibits model causal organizational relationships without fabricated enterprise metrics or unverified case figures.
        </p>
      </div>

      <div class="cover-meta sans">
        <div>
          <div class="meta-label">Practice Pillar</div>
          <div class="meta-value">${escapeHtml(collectionTitle)}</div>
        </div>
        <div>
          <div class="meta-label">Methodology</div>
          <div class="meta-value">Scan · Analyze · Decode</div>
        </div>
        <div>
          <div class="meta-label">Publisher</div>
          <div class="meta-value">Jérôme M. Rahmani-Roudès</div>
        </div>
        <div>
          <div class="meta-label">Format</div>
          <div class="meta-value">${escapeHtml(report.pageCount ? `${report.pageCount} pp · Digital A4` : "Digital A4 PDF")}</div>
        </div>
      </div>
      <div class="cover-footer sans">
        <span>Rahmani-Roudès Insights · ${BRAND.tagline}</span>
        <span>${report.publishedAt || "2026 Edition"}</span>
      </div>
    </div>
  </section>

  <!-- PAGE 2: EXECUTIVE SUMMARY (TWO-COLUMN FEATURE + PYRAMID QUESTIONS + ZOOM-IN) -->
  <section class="section">
    <div class="section-num sans">01 · Executive Synthesis</div>
    <h2 class="action-title">${escapeHtml(page2ActionTitle)}</h2>
    <p class="sub-deck">${escapeHtml(report.subtitle)}</p>

    <div class="two-col">
      ${presentationText
        .split(/\n\n+/)
        .map((para, idx) => `<p${idx === 0 ? ' class="dropcap"' : ""}>${escapeHtml(para)}</p>`)
        .join("")}
      <p>${escapeHtml(contextText)}</p>
    </div>

    <div class="pull-quote">“${escapeHtml(pullQuote)}”</div>

    <div class="pillars-3 sans">
      ${takeawaysList
        .slice(0, 3)
        .map(
          (k, idx) => `<div class="pillar-card">
            <div class="pillar-num">FINDING 0${idx + 1}</div>
            <div class="pillar-head">Key Structural Insight</div>
            <div style="font-size:7.8pt;line-height:1.38;color:#354350;">${escapeHtml(k)}</div>
          </div>`
        )
        .join("")}
    </div>

    <div class="zoom-box">
      <div class="zoom-kicker sans">Zoom-In · Core Strategic Questions Addressed</div>
      <ul style="margin:0;font-size:8.7pt;">
        ${report.questionsAnswered.map((q) => `<li>${escapeHtml(q)}</li>`).join("")}
      </ul>
    </div>
  </section>

  <!-- PAGE 3: STRUCTURAL EXHIBIT 1 & RRI 5-STAGE FRAMEWORK -->
  <section class="section page-break">
    <div class="section-num sans">02 · Structural Exhibits &amp; Analytical Method</div>
    <h2 class="action-title">${escapeHtml(page3ActionTitle)}</h2>

    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 1 · Analytical Topology</div>
        <div class="exhibit-title">${escapeHtml(exhibit1Title)}</div>
      </div>
      <svg width="100%" height="190" viewBox="0 0 600 190" xmlns="http://www.w3.org/2000/svg">
        <rect x="65" y="16" width="490" height="136" fill="#FCFBF8" stroke="#D4CEC2"/>
        <line x1="310" y1="16" x2="310" y2="152" stroke="#B8B0A2" stroke-dasharray="4 3"/>
        <line x1="65" y1="84" x2="555" y2="84" stroke="#B8B0A2" stroke-dasharray="4 3"/>
        <text x="76" y="30" font-family="Inter,Arial,sans-serif" font-size="7.8" fill="#657B8D">${escapeHtml(exhibit1QuadTopLeft)}</text>
        <text x="322" y="30" font-family="Inter,Arial,sans-serif" font-size="7.8" font-weight="bold" fill="#9E1B1B">${escapeHtml(exhibit1QuadTopRight)}</text>
        <text x="76" y="143" font-family="Inter,Arial,sans-serif" font-size="7.8" fill="#657B8D">LOW LEVERAGE / DRIFT ZONE</text>
        <text x="322" y="143" font-family="Inter,Arial,sans-serif" font-size="7.8" fill="#657B8D">UNBOUNDED EXPOSURE ZONE</text>
        <path d="M150 56 Q 270 102 365 76 T 490 48" stroke="#9E1B1B" stroke-width="1.4" stroke-dasharray="3 2" fill="none"/>
        <circle cx="150" cy="56" r="9" fill="#657B8D"/>
        <text x="150" y="42" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="8.8" font-weight="600" fill="#14253A">${escapeHtml(exhibit1Nodes[0])}</text>
        <circle cx="240" cy="116" r="9" fill="#475868"/>
        <text x="180" y="120" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="8.8" fill="#354350">${escapeHtml(exhibit1Nodes[1])}</text>
        <circle cx="365" cy="74" r="10" fill="#14253A"/>
        <text x="365" y="96" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="8.8" font-weight="600" fill="#14253A">${escapeHtml(exhibit1Nodes[2])}</text>
        <circle cx="490" cy="48" r="11" fill="#9E1B1B"/>
        <text x="488" y="69" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="8.8" font-weight="bold" fill="#9E1B1B">${escapeHtml(exhibit1Nodes[3])}</text>
        <text x="310" y="174" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="8.8" font-weight="bold" fill="#14253A">${escapeHtml(exhibit1XAxis)}</text>
        <text x="20" y="84" text-anchor="middle" transform="rotate(-90 20 84)" font-family="Inter,Arial,sans-serif" font-size="8.8" font-weight="bold" fill="#14253A">${escapeHtml(exhibit1YAxis)}</text>
      </svg>
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Conceptual Structural Framework (${escapeHtml(report.title)}).</div>
    </div>

    <h3>RRI Five-Stage Analytical Methodology</h3>
    <div class="framework-grid sans">
      ${RRI_FRAMEWORK_STAGES.map(
        (stage) => `<div class="framework-box">
          <div class="framework-step">${stage.code} · ${stage.step}</div>
          <div class="framework-verb">${stage.verb}</div>
          <div style="font-size:7.3pt;line-height:1.34;color:#30343B;">${escapeHtml(stage.description)}</div>
        </div>`
      ).join("")}
    </div>

    <h3>Monograph Table of Contents</h3>
    <div class="sans">
      <div class="toc-row"><span>01–02. Executive Synthesis, Exhibit 1 Topology &amp; RRI Methodology</span><span>Pages 2–3</span></div>
      <div class="toc-row"><span>03. Comparative Benchmark Matrix (Exhibit 2) &amp; Key Insights</span><span>Page 4</span></div>
      ${
        isSample
          ? `<div class="toc-row" style="color:#657B8D;"><span>04. Macro Inflection Forces &amp; Causal Telemetry (Scan) · Full Edition</span><span>Pages 5–8</span></div>
             <div class="toc-row" style="color:#657B8D;"><span>05. Core Strategic Questions Deconstructed (Analyze) · Full Edition</span><span>Pages 9–20</span></div>
             <div class="toc-row" style="color:#657B8D;"><span>06–07. Operating Topologies, Unit Economics &amp; Maturity · Full Edition</span><span>Pages 21–39</span></div>
             <div class="toc-row" style="color:#657B8D;"><span>08–09. Foresight Scenarios, C-Suite Playbooks &amp; RACI · Full Edition</span><span>Pages 40–71</span></div>
             <div class="toc-row" style="color:#657B8D;"><span>10–11. Board Scorecards, Field Templates, Lexicon &amp; Scope · Full Edition</span><span>Pages 72–80</span></div>`
          : `<div class="toc-row"><span>04. Macro Inflection Forces, Causal Chain &amp; Leading Telemetry (Scan)</span><span>Pages 5–8</span></div>
             <div class="toc-row"><span>05. Core Strategic Questions &amp; Trade-Off Safeguards (Analyze)</span><span>Pages 9–20</span></div>
             <div class="toc-row"><span>06. Operating Topologies, SLA Treaties &amp; Overhead Curves (Decode)</span><span>Pages 21–27</span></div>
             <div class="toc-row"><span>07. Unit Economics, Friction Bridge &amp; Five-Stage Maturity Ladder</span><span>Pages 28–39</span></div>
             <div class="toc-row"><span>08. 60-Month Scenario Stress Tests, Pre-Mortems &amp; Exit Triggers</span><span>Pages 40–49</span></div>
             <div class="toc-row"><span>09. C-Suite Role Playbooks, Transition Waves &amp; RACI Constitution</span><span>Pages 50–71</span></div>
             <div class="toc-row"><span>10–11. Board Diagnostic Scorecard, Templates, Lexicon &amp; Provenance</span><span>Pages 72–80</span></div>`
      }
    </div>
  </section>

  <!-- PAGE 4: COMPARATIVE MATRIX & ZOOM-IN -->
  <section class="section page-break">
    <div class="section-num sans">03 · Comparative Structural Intelligence</div>
    <h2 class="action-title">${escapeHtml(page4ActionTitle)}</h2>
    <p>${escapeHtml(modelsText)}</p>

    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 2 · Comparative Benchmark</div>
        <div class="exhibit-title">${escapeHtml(exhibit2Title)}</div>
      </div>
      <table class="sans">
        <thead>
          <tr>
            <th>Structural Dimension</th>
            <th>${escapeHtml(comparisonCols[0])}</th>
            <th>${escapeHtml(comparisonCols[1])}</th>
            <th>${escapeHtml(comparisonCols[2])}</th>
          </tr>
        </thead>
        <tbody>
          ${comparisonRows
            .map(
              (r) => `<tr>
                <td><strong>${escapeHtml(r.dimension)}</strong></td>
                <td>${escapeHtml(r.col1)}</td>
                <td>${escapeHtml(r.col2)}</td>
                <td>${escapeHtml(r.col3)}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights analytical comparison (${escapeHtml(report.title)}).</div>
    </div>

    ${
      isSample
        ? `<div class="zoom-box">
            <div class="zoom-kicker sans">Topics Examined in Full Edition</div>
            <p style="margin:0;font-size:8.8pt;">${report.topics.map(escapeHtml).join(" · ")}</p>
          </div>
          <div class="callout" style="margin-top:12pt;">
            <div class="callout-title sans">End of Free Executive Excerpt</div>
            <p style="margin:0;font-size:8.8pt;">
              Unlock the complete 80-page commercial monograph of <strong>${escapeHtml(report.title)}</strong> (€${report.priceEur} single license or annual membership) to access Causal Telemetry (Exhibit 3), Strategic Question Deep-Dives, Control-Plane Blueprints (Exhibit 6), Overhead Cost Curves (Exhibit 7), Maturity Rubrics, 60-Month Foresight Scenarios (Exhibit 10), C-Suite Playbooks, and Board Workbooks.
            </p>
          </div>`
        : takeawaysList[3]
        ? `<div class="zoom-box">
            <div class="zoom-kicker sans">Zoom-In · Additional Structural Insight</div>
            <p style="margin:0;font-size:9pt;">${escapeHtml(takeawaysList[3])}</p>
          </div>`
        : ``
    }
  </section>

  ${
    !isSample
      ? renderFullMonographChapters(report, collection, {
          collectionTitle,
          accentColor,
          contextText,
          modelsText,
          implicationsText,
          scenariosText,
          recommendations,
          exhibit1Nodes,
          exhibit2Title,
          comparisonCols,
          comparisonRows,
          page5ActionTitle,
          exhibit3Title,
          exhibit3Lines,
          page6ActionTitle,
          recOwners,
          recHorizons,
          recGates,
          takeaways: takeawaysList,
        })
      : ""
  }
</body>
</html>`;
}
