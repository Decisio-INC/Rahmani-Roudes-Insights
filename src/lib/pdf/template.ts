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
    return `<svg width="260" height="170" viewBox="0 0 260 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="259" height="169" fill="#FCFBF8" stroke="#D4CEC2"/>
      <circle cx="130" cy="85" r="58" stroke="${accent}" stroke-opacity="0.25" stroke-width="1.5"/>
      <circle cx="130" cy="85" r="38" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.5"/>
      <circle cx="130" cy="85" r="18" stroke="#9E1B1B" stroke-width="2"/>
      <line x1="24" y1="85" x2="236" y2="85" stroke="#657B8D" stroke-opacity="0.35"/>
      <line x1="130" y1="16" x2="130" y2="154" stroke="#657B8D" stroke-opacity="0.35"/>
      <rect x="126" y="81" width="8" height="8" fill="#9E1B1B"/>
    </svg>`;
  }
  return `<svg width="260" height="170" viewBox="0 0 260 170" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.5" y="0.5" width="259" height="169" fill="#FCFBF8" stroke="#D4CEC2"/>
    <rect x="36" y="28" width="76" height="114" stroke="${accent}" stroke-opacity="0.28" stroke-width="1.5"/>
    <rect x="92" y="44" width="76" height="98" stroke="${accent}" stroke-opacity="0.48" stroke-width="1.5"/>
    <rect x="148" y="60" width="76" height="82" stroke="#9E1B1B" stroke-width="1.8"/>
    <line x1="24" y1="142" x2="236" y2="142" stroke="#14253A" stroke-width="1.2"/>
  </svg>`;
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
  const custom = report.customSections;

  const contextText =
    custom?.contextSignals ||
    `This section establishes the structural baseline for ${report.title} within the ${collectionTitle} research pillar, isolating primary drivers reshaping governance boundaries, decision latency, and capability allocation.`;

  const modelsText =
    custom?.emergingModels ||
    "Architectural patterns contrasting classical functional hierarchies against modular value-stream pods and supervised human-AI operating architectures.";

  const implicationsText =
    custom?.strategicImplications ||
    `Prepared for ${report.targetAudience.join(", ")}. Translates structural findings into capital allocation, governance charter, and talent architecture priorities.`;

  const scenariosText =
    custom?.scenariosForesight ||
    "Evaluates 24-month and 60-month organizational trajectories under differing regulatory, tooling, and labor-market assumptions.";

  const recommendations =
    custom?.recommendations && custom.recommendations.length > 0
      ? custom.recommendations
      : [
          "Establish explicit decision-rights boundaries before scaling automation across core workflows.",
          "Align incentives and accountability with cross-functional outcomes rather than siloed headcount.",
          "Maintain transparent telemetry and human-in-the-loop escalation paths for irreversible actions.",
        ];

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
        content: "Rahmani-Roudès Insights";
        font-family: Georgia, serif;
        font-size: 8.5pt;
        font-weight: 700;
        color: #14253A;
      }
      @top-right {
        content: "${escapeHtml(collectionTitle.toUpperCase())}";
        font-family: "Inter", Arial, sans-serif;
        font-size: 7.5pt;
        letter-spacing: 0.1em;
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
      line-height: 1.62;
      background: #FFFFFF;
    }
    .sans {
      font-family: "Inter", "Segoe UI", Arial, sans-serif;
    }
    .cover {
      width: 210mm;
      height: 297mm;
      padding: 22mm 22mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #FFFFFF;
      border-top: 9mm solid ${accentColor};
      page-break-after: always;
    }
    .cover-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1.5pt solid #14253A;
      padding-bottom: 14pt;
    }
    .brand-lockup {
      display: flex;
      align-items: center;
      gap: 11pt;
    }
    .brand-name {
      font-size: 12pt;
      font-weight: 700;
      color: #14253A;
      line-height: 1.2;
      font-family: Georgia, "Times New Roman", serif;
    }
    .demo-pill {
      font-size: 7.5pt;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 5pt 9pt;
      border: 1px solid #14253A;
      color: #14253A;
      background: #EAE5DA;
      font-weight: 600;
    }
    .cover-grid {
      display: grid;
      grid-template-columns: 1.25fr 0.75fr;
      gap: 16pt;
      align-items: start;
      margin: 18mm 0 auto 0;
    }
    .collection-tag {
      font-size: 8.5pt;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #9E1B1B;
      margin-bottom: 10pt;
      font-weight: 700;
    }
    .cover-title {
      font-size: 29pt;
      line-height: 1.1;
      color: #14253A;
      margin: 0 0 14pt 0;
      font-weight: 700;
    }
    .cover-subtitle {
      font-size: 12.5pt;
      line-height: 1.45;
      color: #30343B;
      margin: 0 0 18pt 0;
    }
    .cover-rule {
      width: 44mm;
      height: 2pt;
      background: #9E1B1B;
      margin-bottom: 16pt;
    }
    .cover-meta {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12pt;
      border-top: 1px solid #D4CEC2;
      border-bottom: 1px solid #D4CEC2;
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
      border-top: 1.5pt solid #14253A;
      padding-top: 10pt;
      display: flex;
      justify-content: space-between;
      font-size: 8pt;
      color: #657B8D;
    }
    .section {
      margin-bottom: 18pt;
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
    h2 {
      font-size: 16pt;
      color: #14253A;
      margin: 0 0 10pt 0;
      padding-bottom: 5pt;
      border-bottom: 1.5pt solid #14253A;
    }
    h3 {
      font-size: 11.5pt;
      color: #14253A;
      margin: 12pt 0 5pt 0;
    }
    p {
      margin: 0 0 9pt 0;
    }
    .dropcap::first-letter {
      float: left;
      font-size: 30pt;
      line-height: 0.85;
      padding-right: 6pt;
      color: #9E1B1B;
      font-weight: 700;
    }
    ul {
      margin: 6pt 0 10pt 0;
      padding-left: 16pt;
    }
    li {
      margin-bottom: 5pt;
    }
    .callout {
      background: #F6F4EE;
      border-left: 3pt solid #9E1B1B;
      padding: 10pt 12pt;
      margin: 12pt 0;
    }
    .callout-title {
      font-size: 8pt;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #14253A;
      font-weight: 700;
      margin-bottom: 4pt;
    }
    .figure-box {
      border: 1px solid #D4CEC2;
      background: #FCFBF8;
      padding: 10pt;
      margin: 12pt 0;
    }
    .figure-caption {
      font-size: 8pt;
      color: #657B8D;
      margin-top: 6pt;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10pt 0 14pt 0;
      font-size: 9pt;
    }
    th, td {
      border: 1px solid #D4CEC2;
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
      border-bottom: 1px dotted #D4CEC2;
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
      border: 1px solid #D4CEC2;
      border-top: 2pt solid #14253A;
      padding: 7pt;
      background: #FFFFFF;
    }
    .framework-step {
      font-size: 8pt;
      font-weight: 700;
      color: #14253A;
      letter-spacing: 0.08em;
    }
    .framework-verb {
      font-size: 7pt;
      color: #9E1B1B;
      text-transform: uppercase;
      font-weight: 700;
      margin-bottom: 4pt;
    }
  </style>
</head>
<body>
  <!-- 1. COVER PAGE -->
  <section class="cover">
    <div class="cover-top">
      <div class="brand-lockup">
        <svg width="38" height="38" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="43" height="43" fill="#14253A" stroke="#EAE5DA" />
          <line x1="22" y1="9" x2="22" y2="35" stroke="#FFFFFF" stroke-width="2.2" />
          <path d="M22 10.5 H14.5 C11.4 10.5 9.5 12.4 9.5 15.2 C9.5 18 11.4 19.9 14.5 19.9 H22" stroke="#FFFFFF" stroke-width="2.1" />
          <path d="M17.2 19.9 L9.8 33.5" stroke="#FFFFFF" stroke-width="2.1" />
          <path d="M22 10.5 H29.5 C32.6 10.5 34.5 12.4 34.5 15.2 C34.5 18 32.6 19.9 29.5 19.9 H22" stroke="#FFFFFF" stroke-width="2.1" />
          <path d="M26.8 19.9 L34.2 33.5" stroke="#FFFFFF" stroke-width="2.1" />
          <rect x="20.5" y="31.5" width="3" height="3" fill="#9E1B1B" />
        </svg>
        <div class="brand-name">Rahmani-Roudès<br /><span style="font-family:Inter,Arial,sans-serif;font-size:8pt;color:#9E1B1B;letter-spacing:0.22em;">Insights</span></div>
      </div>
      <div class="demo-pill sans">${escapeHtml(badgeText)}</div>
    </div>

    <div class="cover-grid">
      <div>
        <div class="collection-tag sans">Collection ${escapeHtml(collection?.code || "00")} · ${escapeHtml(collectionTitle)}</div>
        <h1 class="cover-title">${escapeHtml(report.title)}</h1>
        <p class="cover-subtitle">${escapeHtml(report.subtitle)}</p>
        <div class="cover-rule"></div>
      </div>
      <div>
        ${renderCoverArtworkSvg(accentColor, report.collectionSlug)}
      </div>
    </div>

    <div class="callout">
      <div class="callout-title sans">Institutional Transparency &amp; Scope Notice</div>
      <p style="margin:0;font-size:9pt;">
        ${escapeHtml(report.aiGeneratedProvider ? `AI-Assisted Monograph Blueprint synthesized via ${report.aiGeneratedProvider}. ` : "")}
        Formatted to the 11-section Rahmani-Roudès Insights editorial standard. Empirical corporate case studies require verified primary citation before commercial publication; conceptual diagrams illustrate structural relationships without fabricated statistics.
      </p>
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
        <span>${report.publishedAt || "2026 Editorial Edition"}</span>
      </div>
    </div>
  </section>

  <!-- TABLE OF CONTENTS -->
  <section class="section">
    <div class="section-num sans">Contents &amp; Monograph Architecture</div>
    <h2>Table of Contents</h2>
    <div class="toc-row sans"><span>01. Cover Page &amp; Publication Scope</span><span>Cover</span></div>
    <div class="toc-row sans"><span>02. Executive Summary</span><span>Section 2</span></div>
    <div class="toc-row sans"><span>03. Context &amp; Strategic Signals</span><span>Section 3</span></div>
    <div class="toc-row sans"><span>04. Research &amp; Evidence (RRI Framework)</span><span>Section 4</span></div>
    <div class="toc-row sans"><span>05. Emerging Organizational Models</span><span>Section 5</span></div>
    <div class="toc-row sans"><span>06. Corporate Case Studies (Scope Notice)</span><span>Section 6</span></div>
    <div class="toc-row sans"><span>07. Comparative Analysis &amp; Matrix</span><span>Section 7</span></div>
    <div class="toc-row sans"><span>08. Strategic Implications</span><span>Section 8</span></div>
    <div class="toc-row sans"><span>09. Scenarios &amp; Foresight</span><span>Section 9</span></div>
    <div class="toc-row sans"><span>10. Executive Recommendations</span><span>Section 10</span></div>
    <div class="toc-row sans"><span>11. Sources &amp; References</span><span>Section 11</span></div>
  </section>

  <!-- 2. EXECUTIVE SUMMARY -->
  <section class="section">
    <div class="section-num sans">Section 02</div>
    <h2>Executive Summary</h2>
    <p class="dropcap">${escapeHtml(report.editorialPresentation)}</p>
    <h3>Core Strategic Questions Addressed</h3>
    <ul>
      ${report.questionsAnswered.map((q) => `<li>${escapeHtml(q)}</li>`).join("")}
    </ul>
    <div class="callout">
      <div class="callout-title sans">Executive Framing Takeaways</div>
      <ul style="margin:0;">
        ${report.keyTakeaways.map((k) => `<li>${escapeHtml(k)}</li>`).join("")}
      </ul>
    </div>
  </section>

  <!-- 3. CONTEXT & STRATEGIC SIGNALS -->
  <section class="section page-break">
    <div class="section-num sans">Section 03</div>
    <h2>Context &amp; Strategic Signals</h2>
    <p>${escapeHtml(contextText)}</p>
    <h3>Topics Monitored</h3>
    <ul>
      ${report.topics.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
    </ul>
  </section>

  <!-- 4. RESEARCH & EVIDENCE -->
  <section class="section">
    <div class="section-num sans">Section 04</div>
    <h2>Research &amp; Evidence — RRI Research Framework</h2>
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
          <div class="figure-box">
            <svg width="100%" height="130" viewBox="0 0 520 130" xmlns="http://www.w3.org/2000/svg">
              <line x1="50" y1="105" x2="490" y2="105" stroke="#14253A" stroke-width="1.2"/>
              <line x1="50" y1="18" x2="50" y2="105" stroke="#14253A" stroke-width="1.2"/>
              <circle cx="140" cy="40" r="9" fill="#657B8D"/>
              <text x="156" y="44" font-family="Inter,Arial" font-size="10" fill="#14253A">Classical Hierarchy (High Latency)</text>
              <circle cx="280" cy="68" r="9" fill="#14253A"/>
              <text x="296" y="72" font-family="Inter,Arial" font-size="10" fill="#14253A">Modular Value Streams</text>
              <circle cx="420" cy="90" r="10" fill="#9E1B1B"/>
              <text x="315" y="122" font-family="Inter,Arial" font-size="10" font-weight="bold" fill="#9E1B1B">Guarded Agentic Pod (Low Latency)</text>
            </svg>
            <div class="figure-caption sans">Figure 1 (Conceptual Schema) — Structural relationship between governance design and decision velocity.</div>
          </div>
          <div class="callout">
            <div class="callout-title sans">End of Free Sample Excerpt</div>
            <p style="margin:0;">
              Sections 05 through 11 belong to the complete edition of <strong>${escapeHtml(report.title)}</strong> (€${report.priceEur} single report or full library membership).
            </p>
          </div>
        </section>`
      : `
  <section class="section page-break">
    <div class="section-num sans">Section 05</div>
    <h2>Emerging Organizational Models</h2>
    <p>${escapeHtml(modelsText)}</p>
    <div class="figure-box">
      <svg width="100%" height="130" viewBox="0 0 520 130" xmlns="http://www.w3.org/2000/svg">
        <line x1="50" y1="105" x2="490" y2="105" stroke="#14253A" stroke-width="1.2"/>
        <line x1="50" y1="18" x2="50" y2="105" stroke="#14253A" stroke-width="1.2"/>
        <circle cx="140" cy="40" r="9" fill="#657B8D"/>
        <text x="156" y="44" font-family="Inter,Arial" font-size="10" fill="#14253A">Classical Hierarchy</text>
        <circle cx="280" cy="68" r="9" fill="#14253A"/>
        <text x="296" y="72" font-family="Inter,Arial" font-size="10" fill="#14253A">Networked Value Streams</text>
        <circle cx="420" cy="90" r="10" fill="#9E1B1B"/>
        <text x="340" y="122" font-family="Inter,Arial" font-size="10" font-weight="bold" fill="#9E1B1B">Guarded AI-Native Pod</text>
      </svg>
      <div class="figure-caption sans">Figure 1 (Conceptual Schema) — Coordination latency vs operational autonomy across operating architectures.</div>
    </div>
  </section>

  <section class="section">
    <div class="section-num sans">Section 06</div>
    <h2>Corporate Case Studies</h2>
    <p>[Editorial Placeholder] Verified primary corporate case dossiers are inserted upon final peer review. No fabricated case figures are included in template editions.</p>
  </section>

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

  <section class="section page-break">
    <div class="section-num sans">Section 08</div>
    <h2>Strategic Implications</h2>
    <p>${escapeHtml(implicationsText)}</p>
  </section>

  <section class="section">
    <div class="section-num sans">Section 09</div>
    <h2>Scenarios &amp; Foresight</h2>
    <p>${escapeHtml(scenariosText)}</p>
  </section>

  <section class="section">
    <div class="section-num sans">Section 10</div>
    <h2>Executive Recommendations</h2>
    <ul>
      ${recommendations.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
    </ul>
  </section>

  <section class="section">
    <div class="section-num sans">Section 11</div>
    <h2>Sources &amp; References</h2>
    <p>[Editorial Placeholder] Primary institutional disclosures, empirical studies, and technical filings are documented here in finalized commercial releases.</p>
  </section>`
  }
</body>
</html>`;
}
