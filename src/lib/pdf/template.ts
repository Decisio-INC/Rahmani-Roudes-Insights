import { BRAND, RRI_FRAMEWORK_STAGES } from "@/lib/data/seed";
import type { Collection, Report } from "@/lib/types";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderReportPdfHtml(
  report: Report,
  collection: Collection | null,
  variant: "sample" | "full"
): string {
  const isSample = variant === "sample";
  const badgeText = isSample
    ? "FREE SAMPLE EXCERPT · DEMO TEMPLATE"
    : report.isDemo
    ? "INSTITUTIONAL TEMPLATE PREVIEW · DEMO EDITION"
    : "COMMERCIAL RESEARCH EDITION";

  const collectionTitle = collection?.title ?? report.collectionSlug;
  const accentColor = report.coverTheme || "#14253A";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(report.title)} — ${BRAND.name}</title>
  <style>
    @page {
      size: A4;
      margin: 22mm 20mm 22mm 20mm;
      @top-left {
        content: "RAHMANI-ROUDÈS INSIGHTS";
        font-family: "Inter", Arial, sans-serif;
        font-size: 8pt;
        letter-spacing: 0.12em;
        color: #657B8D;
      }
      @top-right {
        content: "${escapeHtml(collectionTitle.toUpperCase())}";
        font-family: "Inter", Arial, sans-serif;
        font-size: 8pt;
        letter-spacing: 0.08em;
        color: #657B8D;
      }
      @bottom-left {
        content: "${escapeHtml(badgeText)}";
        font-family: "Inter", Arial, sans-serif;
        font-size: 7.5pt;
        color: #657B8D;
      }
      @bottom-right {
        content: "Page " counter(page) " of " counter(pages);
        font-family: "Inter", Arial, sans-serif;
        font-size: 8pt;
        color: #30343B;
      }
    }
    @page :first {
      margin: 0;
      @top-left { content: none; }
      @top-right { content: none; }
      @bottom-left { content: none; }
      @bottom-right { content: none; }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Georgia, "Times New Roman", serif;
      color: #30343B;
      font-size: 10.5pt;
      line-height: 1.6;
      background: #FFFFFF;
    }
    .sans {
      font-family: "Inter", "Segoe UI", Arial, sans-serif;
    }
    /* 1. Cover Page */
    .cover {
      width: 210mm;
      height: 297mm;
      padding: 24mm 22mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #FFFFFF;
      border-top: 10mm solid ${accentColor};
      page-break-after: always;
    }
    .cover-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 1px solid #EAE5DA;
      padding-bottom: 14pt;
    }
    .brand-lockup {
      display: flex;
      align-items: center;
      gap: 10pt;
    }
    .brand-mark {
      width: 28pt;
      height: 28pt;
      background: #14253A;
      color: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: Georgia, serif;
      font-weight: 700;
      font-size: 12pt;
      letter-spacing: 0.04em;
    }
    .brand-name {
      font-size: 10pt;
      font-weight: 700;
      letter-spacing: 0.14em;
      color: #14253A;
      line-height: 1.2;
    }
    .demo-pill {
      font-size: 7.5pt;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 5pt 8pt;
      border: 1px solid #14253A;
      color: #14253A;
      background: #EAE5DA;
      font-weight: 600;
    }
    .cover-main {
      margin: 24mm 0 auto 0;
    }
    .collection-tag {
      font-size: 9pt;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #657B8D;
      margin-bottom: 12pt;
      font-weight: 600;
    }
    .cover-title {
      font-size: 30pt;
      line-height: 1.12;
      color: #14253A;
      margin: 0 0 14pt 0;
      font-weight: 700;
    }
    .cover-subtitle {
      font-size: 13pt;
      line-height: 1.45;
      color: #30343B;
      margin: 0 0 20pt 0;
      max-width: 150mm;
    }
    .cover-rule {
      width: 50mm;
      height: 2pt;
      background: ${accentColor};
      margin-bottom: 18pt;
    }
    .cover-meta {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12pt;
      border-top: 1px solid #EAE5DA;
      border-bottom: 1px solid #EAE5DA;
      padding: 12pt 0;
      font-size: 8.5pt;
    }
    .meta-label {
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #657B8D;
      font-size: 7.5pt;
      margin-bottom: 3pt;
    }
    .meta-value {
      color: #14253A;
      font-weight: 600;
    }
    .cover-footer {
      border-top: 1px solid #14253A;
      padding-top: 10pt;
      display: flex;
      justify-content: space-between;
      font-size: 8pt;
      color: #657B8D;
    }
    /* Editorial Content Pages */
    .section {
      margin-bottom: 18pt;
    }
    .page-break {
      page-break-before: always;
    }
    .section-num {
      font-size: 8pt;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #657B8D;
      margin-bottom: 4pt;
    }
    h2 {
      font-size: 16pt;
      color: #14253A;
      margin: 0 0 10pt 0;
      padding-bottom: 5pt;
      border-bottom: 1px solid #EAE5DA;
    }
    h3 {
      font-size: 11.5pt;
      color: #14253A;
      margin: 12pt 0 5pt 0;
    }
    p {
      margin: 0 0 9pt 0;
    }
    ul {
      margin: 6pt 0 10pt 0;
      padding-left: 16pt;
    }
    li {
      margin-bottom: 5pt;
    }
    .callout {
      background: #EAE5DA;
      border-left: 3pt solid #14253A;
      padding: 10pt 12pt;
      margin: 12pt 0;
    }
    .callout-title {
      font-size: 8.5pt;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #14253A;
      font-weight: 700;
      margin-bottom: 4pt;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10pt 0 14pt 0;
      font-size: 9pt;
    }
    th, td {
      border: 1px solid #D6D0C4;
      padding: 7pt 8pt;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #14253A;
      color: #FFFFFF;
      font-weight: 600;
      font-size: 8pt;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .toc-row {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px dotted #D6D0C4;
      padding: 5pt 0;
      font-size: 9.5pt;
    }
    .framework-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 6pt;
      margin: 10pt 0;
    }
    .framework-box {
      border: 1px solid #D6D0C4;
      padding: 7pt;
      background: #FFFFFF;
    }
    .framework-step {
      font-size: 8.5pt;
      font-weight: 700;
      color: #14253A;
      letter-spacing: 0.08em;
    }
    .framework-verb {
      font-size: 7.5pt;
      color: #657B8D;
      text-transform: uppercase;
      margin-bottom: 4pt;
    }
  </style>
</head>
<body>
  <!-- 1. COVER PAGE -->
  <section class="cover">
    <div class="cover-top">
      <div class="brand-lockup">
        <div class="brand-mark">RR</div>
        <div class="brand-name sans">RAHMANI-ROUDÈS<br />INSIGHTS</div>
      </div>
      <div class="demo-pill sans">${escapeHtml(badgeText)}</div>
    </div>

    <div class="cover-main">
      <div class="collection-tag sans">Collection ${escapeHtml(collection?.code || "00")} · ${escapeHtml(collectionTitle)}</div>
      <h1 class="cover-title">${escapeHtml(report.title)}</h1>
      <p class="cover-subtitle">${escapeHtml(report.subtitle)}</p>
      <div class="cover-rule"></div>
      <div class="callout">
        <div class="callout-title sans">Publication Transparency Notice</div>
        <p style="margin:0;font-size:9pt;">
          This PDF was generated using the institutional 11-section Rahmani-Roudès Insights template.
          ${isSample ? "This file is a Free Research Sample Excerpt demonstrating structure, editorial standards, and analytical framing." : "Where empirical data is awaiting full field authoring, placeholders are explicitly labeled so no unverified statistics or fabricated case claims are presented."}
        </p>
      </div>
    </div>

    <div>
      <div class="cover-meta sans">
        <div>
          <div class="meta-label">Positioning</div>
          <div class="meta-value">Strategic Organizational Intelligence</div>
        </div>
        <div>
          <div class="meta-label">Methodology</div>
          <div class="meta-value">${BRAND.frameworkName}</div>
        </div>
        <div>
          <div class="meta-label">Format &amp; Scope</div>
          <div class="meta-value">${escapeHtml(report.format)}</div>
        </div>
      </div>
      <div class="cover-footer sans">
        <span>${BRAND.name} · ${BRAND.tagline}</span>
        <span>${report.publishedAt || "Template Edition 2026"}</span>
      </div>
    </div>
  </section>

  <!-- TABLE OF CONTENTS -->
  <section class="section">
    <div class="section-num sans">Contents &amp; Architecture</div>
    <h2>Table of Contents</h2>
    <div class="toc-row sans"><span>01. Cover Page &amp; Publication Scope</span><span>Cover</span></div>
    <div class="toc-row sans"><span>02. Executive Summary</span><span>Section 2</span></div>
    <div class="toc-row sans"><span>03. Context &amp; Strategic Signals</span><span>Section 3</span></div>
    <div class="toc-row sans"><span>04. Research &amp; Evidence (RRI Framework)</span><span>Section 4</span></div>
    <div class="toc-row sans"><span>05. Emerging Organizational Models</span><span>Section 5</span></div>
    <div class="toc-row sans"><span>06. Corporate Case Studies (Template Scope)</span><span>Section 6</span></div>
    <div class="toc-row sans"><span>07. Comparative Analysis</span><span>Section 7</span></div>
    <div class="toc-row sans"><span>08. Strategic Implications</span><span>Section 8</span></div>
    <div class="toc-row sans"><span>09. Scenarios &amp; Foresight</span><span>Section 9</span></div>
    <div class="toc-row sans"><span>10. Recommendations</span><span>Section 10</span></div>
    <div class="toc-row sans"><span>11. Sources &amp; References</span><span>Section 11</span></div>
  </section>

  <!-- 2. EXECUTIVE SUMMARY -->
  <section class="section">
    <div class="section-num sans">Section 02</div>
    <h2>Executive Summary</h2>
    <p>${escapeHtml(report.editorialPresentation)}</p>
    <h3>Core Strategic Questions Addressed</h3>
    <ul>
      ${report.questionsAnswered.map((q) => `<li>${escapeHtml(q)}</li>`).join("")}
    </ul>
    <div class="callout">
      <div class="callout-title sans">Key Framing Takeaways</div>
      <ul style="margin:0;">
        ${report.keyTakeaways.map((k) => `<li>${escapeHtml(k)}</li>`).join("")}
      </ul>
    </div>
  </section>

  <!-- 3. CONTEXT & STRATEGIC SIGNALS -->
  <section class="section page-break">
    <div class="section-num sans">Section 03</div>
    <h2>Context &amp; Strategic Signals</h2>
    <p>
      This section establishes the structural baseline for <strong>${escapeHtml(report.title)}</strong> within the
      <strong>${escapeHtml(collectionTitle)}</strong> research pillar. It isolates structural drivers affecting decision velocity, governance boundaries, and capability allocation.
    </p>
    <h3>Topics Monitored</h3>
    <ul>
      ${report.topics.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
    </ul>
  </section>

  <!-- 4. RESEARCH & EVIDENCE -->
  <section class="section">
    <div class="section-num sans">Section 04</div>
    <h2>Research &amp; Evidence — RRI Research Framework</h2>
    <p>Every Rahmani-Roudès Insights study is structured around a five-stage analytical discipline:</p>
    <div class="framework-grid sans">
      ${RRI_FRAMEWORK_STAGES.map(
        (stage) => `<div class="framework-box">
          <div class="framework-step">${stage.code} · ${stage.step}</div>
          <div class="framework-verb">${stage.verb}</div>
          <div style="font-size:7.5pt;line-height:1.35;color:#30343B;">${escapeHtml(stage.description)}</div>
        </div>`
      ).join("")}
    </div>
  </section>

  ${
    isSample
      ? `<section class="section page-break">
          <div class="callout">
            <div class="callout-title sans">End of Free Sample Excerpt</div>
            <p style="margin:0;">
              Sections 05 through 11 (Emerging Organizational Models, Corporate Case Studies, Comparative Analysis,
              Strategic Implications, Scenarios &amp; Foresight, Recommendations, and Sources &amp; References)
              belong to the complete edition of <strong>${escapeHtml(report.title)}</strong>.
              Visit Rahmani-Roudès Insights to acquire the single report (€${report.priceEur}) or unlock the full Research Library via Membership.
            </p>
          </div>
        </section>`
      : `
  <!-- 5. EMERGING ORGANIZATIONAL MODELS -->
  <section class="section page-break">
    <div class="section-num sans">Section 05</div>
    <h2>Emerging Organizational Models</h2>
    <p>[Template Section] Architectural patterns contrasting classical functional hierarchies against modular capability pods and supervised human-AI coordination loops.</p>
  </section>

  <!-- 6. CORPORATE CASE STUDIES -->
  <section class="section">
    <div class="section-num sans">Section 06</div>
    <h2>Corporate Case Studies</h2>
    <p>[Template Placeholder — Authoring Required] Verified primary corporate case analyses are inserted here upon editorial sign-off. No fabricated corporate metrics are included in demo templates.</p>
  </section>

  <!-- 7. COMPARATIVE ANALYSIS -->
  <section class="section">
    <div class="section-num sans">Section 07</div>
    <h2>Comparative Analysis</h2>
    <table class="sans">
      <thead>
        <tr>
          <th>Structural Dimension</th>
          <th>Classical Hierarchy</th>
          <th>Networked / Modular Model</th>
          <th>AI-Native / Agentic Model</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Primary Coordination Unit</td>
          <td>Functional department</td>
          <td>Cross-functional value stream</td>
          <td>Human-supervised agentic pod</td>
        </tr>
        <tr>
          <td>Decision Latency</td>
          <td>High (multi-tier approval)</td>
          <td>Moderate (bounded delegation)</td>
          <td>Low (policy-guarded execution)</td>
        </tr>
        <tr>
          <td>Control Mechanism</td>
          <td>Managerial oversight</td>
          <td>Outcome &amp; OKR contracts</td>
          <td>Deterministic guardrails &amp; audit logs</td>
        </tr>
      </tbody>
    </table>
  </section>

  <!-- 8. STRATEGIC IMPLICATIONS -->
  <section class="section page-break">
    <div class="section-num sans">Section 08</div>
    <h2>Strategic Implications</h2>
    <p>Prepared for: ${escapeHtml(report.targetAudience.join(", "))}.</p>
    <p>[Template Section] Translates structural findings into capital allocation, governance charter, and talent architecture implications.</p>
  </section>

  <!-- 9. SCENARIOS & FORESIGHT -->
  <section class="section">
    <div class="section-num sans">Section 09</div>
    <h2>Scenarios &amp; Foresight</h2>
    <p>[Template Section] Evaluates 24-month and 60-month organizational trajectories under differing regulatory, tooling, and labor-market assumptions.</p>
  </section>

  <!-- 10. RECOMMENDATIONS -->
  <section class="section">
    <div class="section-num sans">Section 10</div>
    <h2>Recommendations</h2>
    <ul>
      <li>Establish explicit decision-rights boundaries before scaling automation across core workflows.</li>
      <li>Align incentive structures with cross-functional outcomes rather than siloed headcount.</li>
      <li>Maintain transparent telemetry and human-in-the-loop escalation paths for irreversible actions.</li>
    </ul>
  </section>

  <!-- 11. SOURCES & REFERENCES -->
  <section class="section">
    <div class="section-num sans">Section 11</div>
    <h2>Sources &amp; References</h2>
    <p>[Template Section] Primary institutional filings, peer-reviewed organizational research, and documented technical disclosures are cited here in the finalized edition.</p>
  </section>`
  }
</body>
</html>`;
}
