import { BRAND } from "@/lib/data/seed";
import type { Collection, Report } from "@/lib/types";

export interface MonographRenderContext {
  collectionTitle: string;
  accentColor: string;
  contextText: string;
  modelsText: string;
  implicationsText: string;
  scenariosText: string;
  recommendations: string[];
  exhibit1Nodes: [string, string, string, string];
  exhibit2Title: string;
  comparisonCols: [string, string, string];
  comparisonRows: { dimension: string; col1: string; col2: string; col3: string }[];
  page5ActionTitle: string;
  exhibit3Title: string;
  exhibit3Lines: [string, string, string];
  page6ActionTitle: string;
  recOwners: [string, string, string];
  recHorizons: [string, string, string];
  recGates: [string, string, string];
  takeaways: string[];
}

interface CollectionLens {
  domainNoun: string;
  primaryFriction: string;
  controlMechanism: string;
  capitalThesis: string;
  shockVector: string;
  telemetryAnchor: string;
  regulatoryPressure: string;
}

const COLLECTION_LENSES: Record<string, CollectionLens> = {
  "ai-native-organizations": {
    domainNoun: "human-agent operating topologies",
    primaryFriction: "probabilistic drift across chained workflows and unpriced verification overhead",
    controlMechanism: "deterministic policy-as-code wrappers, confidence budgets, and bounded pod sovereignty",
    capitalThesis: "substituting elastic compute orchestration for linear supervisory coordination tiers",
    shockVector: "strict regulatory liability audits and rapid foundation-model cost-curve compression",
    telemetryAnchor: "confidence distribution drift, automated intervention rate, and net margin post-inference",
    regulatoryPressure: "AI liability regimes, immutable provenance auditability, and statutory accountability attribution",
  },
  "organization-design": {
    domainNoun: "polycentric operating architectures",
    primaryFriction: "multi-tier matrix escalation loops and bloated shared-service bottlenecks",
    controlMechanism: "versioned internal API/SLA contracts and constitutional authority charters",
    capitalThesis: "aligning persistent funding streams directly to customer value streams without middle-tier tax",
    shockVector: "simultaneous multi-jurisdiction divergence outpacing centralized committee cycles",
    telemetryAnchor: "handoff hop count, decision cycle latency, and platform adoption opt-in ratio",
    regulatoryPressure: "subsidiary statutory solvency, cross-unit risk ring-fencing, and third-party vendor boundaries",
  },
  "future-of-leadership": {
    domainNoun: "executive judgment and distributed stewardship",
    primaryFriction: "status-routing managerial bloat and consensus-diluted capital arbitrage",
    controlMechanism: "Type-1 vs. Type-2 irreversibility triage and formalized pre-mortem dissent charters",
    capitalThesis: "rewarding span leverage and problem-framing clarity rather than direct-report headcount aggregation",
    shockVector: "synthetic consensus homogenization hiding non-linear competitive discontinuities",
    telemetryAnchor: "assumption invalidation velocity, Type-1 escalation clarity, and senior architect retention",
    regulatoryPressure: "board fiduciary duty of care, succession bench resilience, and decision-provenance records",
  },
  "strategic-foresight": {
    domainNoun: "adaptive capital and geopolitical footprint design",
    primaryFriction: "annual static budget lock-ins and single-corridor operational dependencies",
    controlMechanism: "uncommitted quarterly option pools paired with pre-committed falsification triggers",
    capitalThesis: "converting weak-signal detection directly into capital reallocation before P&L deterioration",
    shockVector: "abrupt bilateral export controls, sovereign cloud localization, and skill half-life collapse",
    telemetryAnchor: "uncommitted capital buffer ratio, enclave portability readiness, and calendar deep-work share",
    regulatoryPressure: "cross-border data localization, sovereign inference compliance, and supply traceability mandates",
  },
  "organizational-transformation": {
    domainNoun: "large-scale corporate renewal and capital reallocation",
    primaryFriction: "legacy immune-system drag, bloated TMOs, and premature post-merger workflow homogenization",
    controlMechanism: "stratified Day-1 fiduciary control alongside ring-fenced venture tranche gates",
    capitalThesis: "harvesting stranded opex from bottom-decile legacy lines into high-elasticity growth engines",
    shockVector: "post-close technical talent exodus and core-EBITDA disruption during multi-year ERP migrations",
    telemetryAnchor: "retired reconciliation layers, sunset trigger execution, and ring-fenced venture milestone velocity",
    regulatoryPressure: "antitrust carve-out boundaries, statutory reporting continuity, and M&A earn-out contract integrity",
  },
  "organization-intelligence": {
    domainNoun: "comparative institutional benchmarks and frontier unit economics",
    primaryFriction: "cargo-cult copying of tech-giant rituals without matching technical substrates",
    controlMechanism: "prerequisite compatibility audits and coordination-tax measurement bridges",
    capitalThesis: "isolating structural margin expansion from isolated micro-productivity tooling sprawl",
    shockVector: "structural cost undercutting by compute-leveraged challengers unburdened by administrative overhead",
    telemetryAnchor: "coordination tax percentage, technical fellow parity index, and lab-to-production transfer latency",
    regulatoryPressure: "public disclosure comparability, competition scrutiny, and R&D intellectual property stewardship",
  },
};

function esc(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getLens(slug: string): CollectionLens {
  return COLLECTION_LENSES[slug] || COLLECTION_LENSES["organization-design"];
}

function pageHeader(sectionNum: string, actionTitle: string, subtitle?: string): string {
  return `<div class="section-num sans">${esc(sectionNum)}</div>
    <h2 class="action-title">${esc(actionTitle)}</h2>${
      subtitle ? `<p class="sub-deck">${esc(subtitle)}</p>` : ""
    }`;
}

function twoCol(p1: string, p2: string, dropFirst = true): string {
  return `<div class="two-col">
    <p${dropFirst ? ' class="dropcap"' : ""}>${esc(p1)}</p>
    <p>${esc(p2)}</p>
  </div>`;
}

/* ---------- VECTOR EXHIBIT SVGs ---------- */

function renderCausalChainSvg(report: Report, lens: CollectionLens): string {
  const steps = [
    { n: "01", label: "External Signal", desc: "Market / AI shift" },
    { n: "02", label: "Latent Defect", desc: lens.primaryFriction.split(" ")[0] + " friction" },
    { n: "03", label: "Latency Spike", desc: "Escalation queues" },
    { n: "04", label: "Margin Erosion", desc: "Coordination tax" },
    { n: "05", label: "Target Design", desc: "Gated boundary" },
  ];
  return `<svg width="100%" height="120" viewBox="0 0 600 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="8" width="592" height="104" fill="#FCFBF8" stroke="#D4CEC2"/>
    ${steps
      .map((s, idx) => {
        const x = 18 + idx * 116;
        const isLast = idx === 4;
        const fill = isLast ? "#9E1B1B" : idx === 3 ? "#30343B" : "#14253A";
        return `
        <rect x="${x}" y="26" width="98" height="66" fill="${isLast ? "#FBF6F5" : "#FFFFFF"}" stroke="${fill}" stroke-width="${isLast ? 1.5 : 1}"/>
        <rect x="${x}" y="26" width="98" height="16" fill="${fill}"/>
        <text x="${x + 6}" y="37" font-family="Inter,Arial,sans-serif" font-size="7" font-weight="bold" fill="#FFFFFF">${s.n} · ${s.label.toUpperCase()}</text>
        <text x="${x + 49}" y="63" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7.5" font-weight="600" fill="#14253A">${esc(s.desc)}</text>
        <text x="${x + 49}" y="79" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="6.5" fill="#657B8D">${isLast ? "Bounded &amp; Auditable" : "Causal Transmission"}</text>
        ${idx < 4 ? `<line x1="${x + 99}" y1="59" x2="${x + 115}" y2="59" stroke="#9E1B1B" stroke-width="1.3"/><polygon points="${x + 115},59 ${x + 110},56 ${x + 110},62" fill="#9E1B1B"/>` : ""}
      `;
      })
      .join("")}
    <text x="18" y="106" font-family="Inter,Arial,sans-serif" font-size="7" fill="#657B8D">Conceptual Structural Transmission Chain · ${esc(report.title)}</text>
  </svg>`;
}

function renderTopologySplitSvg(
  report: Report,
  legacyNode: string,
  targetNode: string
): string {
  return `<svg width="100%" height="175" viewBox="0 0 600 175" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="8" width="282" height="158" fill="#FCFBF8" stroke="#D4CEC2"/>
    <rect x="312" y="8" width="282" height="158" fill="#FCFBF8" stroke="#9E1B1B" stroke-width="1.2"/>
    <rect x="6" y="8" width="282" height="22" fill="#475868"/>
    <rect x="312" y="8" width="282" height="22" fill="#14253A"/>
    <text x="16" y="22" font-family="Inter,Arial,sans-serif" font-size="7.5" font-weight="bold" fill="#FFFFFF">LEGACY · ${esc(legacyNode.toUpperCase())}</text>
    <text x="322" y="22" font-family="Inter,Arial,sans-serif" font-size="7.5" font-weight="bold" fill="#FFFFFF">TARGET · ${esc(targetNode.toUpperCase())}</text>

    <!-- Left: Fragile multi-tier pyramid -->
    <rect x="102" y="42" width="90" height="22" fill="#FFFFFF" stroke="#475868"/>
    <text x="147" y="56" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7" fill="#14253A">Executive Committee</text>
    <line x1="147" y1="64" x2="90" y2="82" stroke="#657B8D"/>
    <line x1="147" y1="64" x2="204" y2="82" stroke="#657B8D"/>
    <rect x="44" y="82" width="92" height="22" fill="#EAE5DA" stroke="#657B8D"/>
    <text x="90" y="96" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7" fill="#30343B">Middle Sync Tier</text>
    <rect x="158" y="82" width="92" height="22" fill="#EAE5DA" stroke="#657B8D"/>
    <text x="204" y="96" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7" fill="#30343B">Committee Gate</text>
    <line x1="90" y1="104" x2="90" y2="122" stroke="#9E1B1B" stroke-dasharray="2 2"/>
    <line x1="204" y1="104" x2="204" y2="122" stroke="#9E1B1B" stroke-dasharray="2 2"/>
    <rect x="30" y="122" width="234" height="28" fill="#FFFFFF" stroke="#D4CEC2"/>
    <text x="147" y="139" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7" font-weight="600" fill="#9E1B1B">High Coordination Latency &amp; Handoff Drift</text>

    <!-- Right: Guarded modular architecture -->
    <rect x="328" y="42" width="250" height="24" fill="#14253A"/>
    <text x="453" y="57" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7.2" font-weight="bold" fill="#FFFFFF">CONSTITUTIONAL CHARTER &amp; TELEMETRY PLANE</text>
    <line x1="378" y1="66" x2="378" y2="84" stroke="#9E1B1B" stroke-width="1.3"/>
    <line x1="453" y1="66" x2="453" y2="84" stroke="#9E1B1B" stroke-width="1.3"/>
    <line x1="528" y1="66" x2="528" y2="84" stroke="#9E1B1B" stroke-width="1.3"/>
    ${[332, 412, 492]
      .map(
        (x, i) => `<rect x="${x}" y="84" width="72" height="32" fill="#FFFFFF" stroke="#9E1B1B" stroke-width="1.2"/>
        <text x="${x + 36}" y="99" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7" font-weight="bold" fill="#14253A">Unit Pod 0${i + 1}</text>
        <text x="${x + 36}" y="110" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="6.3" fill="#657B8D">Bounded Mandate</text>`
      )
      .join("")}
    <rect x="328" y="128" width="250" height="24" fill="#F6F4EE" stroke="#14253A"/>
    <text x="453" y="143" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7" font-weight="600" fill="#14253A">Self-Serve Platform Core · Deterministic SLAs &amp; ${esc(report.topics[0] || "Telemetry")}</text>
  </svg>`;
}

function renderCoordinationCostCurveSvg(cols: [string, string, string]): string {
  return `<svg width="100%" height="165" viewBox="0 0 600 165" xmlns="http://www.w3.org/2000/svg">
    <rect x="58" y="14" width="505" height="118" fill="#FCFBF8" stroke="#D4CEC2"/>
    <line x1="58" y1="73" x2="563" y2="73" stroke="#EAE5DA"/>
    <line x1="226" y1="14" x2="226" y2="132" stroke="#EAE5DA"/>
    <line x1="395" y1="14" x2="395" y2="132" stroke="#EAE5DA"/>
    <!-- Legacy exponential coordination cost -->
    <path d="M 70 118 Q 260 105, 545 24" stroke="#657B8D" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
    <!-- Transitional curve -->
    <path d="M 70 118 Q 280 98, 545 62" stroke="#14253A" stroke-width="1.8" fill="none"/>
    <!-- Target bounded plateau -->
    <path d="M 70 118 Q 240 102, 545 96" stroke="#9E1B1B" stroke-width="2.4" fill="none"/>
    <text x="538" y="21" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="7.5" font-weight="600" fill="#657B8D">${esc(cols[0])} (Super-Linear Friction)</text>
    <text x="538" y="57" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="7.5" font-weight="600" fill="#14253A">${esc(cols[1])}</text>
    <text x="538" y="90" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="8" font-weight="bold" fill="#9E1B1B">${esc(cols[2])} (Sub-Linear Plateau)</text>
    <text x="310" y="150" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="8" font-weight="bold" fill="#14253A">Enterprise Operational Scale &amp; Decision Complexity →</text>
    <text x="20" y="74" text-anchor="middle" transform="rotate(-90 20 74)" font-family="Inter,Arial,sans-serif" font-size="8" font-weight="bold" fill="#14253A">Coordination Tax →</text>
  </svg>`;
}

function renderValueLeakageBridgeSvg(): string {
  const bars = [
    { line1: "Nominal", line2: "Potential", y: 26, h: 96, color: "#14253A", tag: "+100% Gross Potential" },
    { line1: "Sync &amp;", line2: "Rework", y: 26, h: 32, color: "#657B8D", tag: "-Rework Friction" },
    { line1: "Committee", line2: "Wait", y: 58, h: 24, color: "#9E1B1B", tag: "-Approval Queue" },
    { line1: "Verification", line2: "Overhead", y: 82, h: 14, color: "#5C4326", tag: "-Unpriced Ops Cost" },
    { line1: "Retained", line2: "Margin", y: 96, h: 26, color: "#1D3B36", tag: "Net Yield" },
  ];
  return `<svg width="100%" height="156" viewBox="0 0 600 156" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="584" height="140" fill="#FCFBF8" stroke="#D4CEC2"/>
    <line x1="24" y1="122" x2="576" y2="122" stroke="#14253A" stroke-width="1"/>
    ${bars
      .map((b, i) => {
        const x = 36 + i * 108;
        return `<rect x="${x}" y="${b.y}" width="72" height="${b.h}" fill="${b.color}"/>
        <text x="${x + 36}" y="${b.y - 4}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="6.8" font-weight="bold" fill="${b.color}">${b.tag}</text>
        <text x="${x + 36}" y="133" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="6.8" font-weight="600" fill="#30343B">${b.line1}</text>
        <text x="${x + 36}" y="142" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="6.8" fill="#475868">${b.line2}</text>`;
      })
      .join("")}
  </svg>`;
}

function renderTransitionSwimlaneSvg(owners: [string, string, string], horizons: [string, string, string]): string {
  return `<svg width="100%" height="155" viewBox="0 0 600 155" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="8" width="588" height="138" fill="#FCFBF8" stroke="#D4CEC2"/>
    ${[0, 1, 2]
      .map((i) => {
        const y = 20 + i * 40;
        const barX = 130 + i * 135;
        const barW = 165;
        const c = i === 0 ? "#14253A" : i === 1 ? "#657B8D" : "#9E1B1B";
        return `<rect x="14" y="${y}" width="108" height="30" fill="#F6F4EE" stroke="#DCD6CA"/>
        <text x="20" y="${y + 13}" font-family="Inter,Arial,sans-serif" font-size="7" font-weight="bold" fill="#14253A">WAVE 0${i + 1}</text>
        <text x="20" y="${y + 24}" font-family="Inter,Arial,sans-serif" font-size="6.6" fill="#657B8D">${esc(owners[i])}</text>
        <rect x="${barX}" y="${y + 4}" width="${barW}" height="22" fill="${c}"/>
        <text x="${barX + 8}" y="${y + 18}" font-family="Inter,Arial,sans-serif" font-size="7.2" font-weight="bold" fill="#FFFFFF">${esc(horizons[i])} · Execution Gate</text>`;
      })
      .join("")}
  </svg>`;
}

/* ---------- MODULAR PAGE GROUP BUILDERS ---------- */

function buildScanChapterPages(report: Report, ctx: MonographRenderContext, lens: CollectionLens): string {
  const topicA = report.topics[0] || report.title;
  const topicB = report.topics[1] || ctx.collectionTitle;
  const topicC = report.topics[2] || "Institutional Governance";

  const shiftVectors = [
    {
      code: "FORCE 01",
      title: `Coordination Friction Across ${topicA}`,
      body: `As operational cadence accelerates inside ${ctx.collectionTitle}, historical synchronization mechanisms generate compounding queue delays. ${ctx.contextText}`,
    },
    {
      code: "FORCE 02",
      title: `Cost-Curve Repricing in ${topicB}`,
      body: `Modern computational infrastructure dramatically lowers first-pass production costs while amplifying variance when ${lens.primaryFriction} remain unaddressed at structural interfaces.`,
    },
    {
      code: "FORCE 03",
      title: `Fiduciary Liability & ${topicC}`,
      body: `External oversight demands—spanning ${lens.regulatoryPressure}—remove any ambiguity over who answers for automated or distributed unit commitments.`,
    },
  ];

  const telemetryRows = [
    ["Decision Escalation Wait-Time", "Multi-week committee queues", "Bounded triage < 48 hours", "Trigger Charter Re-Scoping"],
    ["Interface Exception Ratio", "Ad-hoc bilateral firefights", "Explicit SLA compliance > 95%", "Audit Platform-to-Pod Contract"],
    ["Verification Overhead Load", "Shadow manual cross-checks", "Embedded automated assertions", "Enforce Policy-as-Code Gate"],
    ["Rework / Reconciliation Share", "Silently absorbed inside P&L", "Tracked per unit transaction", "Retire Duplicate Tier"],
    ["Key Architect Retention Risk", "Hidden exhaustion in matrix drag", "Dual-track autonomy protected", "Remove Non-Decision Reporting"],
    ["Capital Reallocation Elasticity", "Locked for 12 fiscal months", "Quarterly option gate active", "Trigger Dynamic Pool Release"],
  ];

  return `
  <!-- PAGES 4-7: CHAPTER 03 SCAN & SYSTEMIC FORCES -->
  <section class="section page-break">
    ${pageHeader("03.1 · Macro-Structural Inflection Forces (Scan)", `Three Structural Forces Converge to Render Legacy ${ctx.collectionTitle} Architectures Obsolete`, report.subtitle)}
    ${twoCol(
      `Global enterprises evaluating ${report.title} consistently misdiagnose systemic operating friction as an isolated software tooling gap or a personnel training deficit. Under the Rahmani-Roudès Insights analytical methodology, structural entropy arises instead from three synchronized boundary shifts redefining ${lens.domainNoun}.`,
      `When firms attempt to accelerate output by bolting point solutions onto legacy command lines, local velocity improves briefly before colliding with ${lens.primaryFriction}. Isolating these transmission dynamics clarifies why architectural redesign dominates incremental process patching.`
    )}
    <div class="pillars-3 sans">
      ${shiftVectors
        .map(
          (v) => `<div class="pillar-card">
            <div class="pillar-num">${v.code}</div>
            <div class="pillar-head">${esc(v.title)}</div>
            <div style="font-size:7.6pt;line-height:1.38;color:#354350;">${esc(v.body)}</div>
          </div>`
        )
        .join("")}
    </div>
    <div class="zoom-box">
      <div class="zoom-kicker sans">Zoom-In · Diagnostic Thesis for ${esc(report.title)}</div>
      <p style="margin:0;font-size:8.8pt;">${esc(ctx.contextText)} Leadership committees must prioritize ${esc(lens.controlMechanism)} prior to broad structural scaling.</p>
    </div>
  </section>

  <section class="section page-break">
    ${pageHeader("03.2 · Causal Transmission Mechanics", `Tracing How External Signals Propagate Into Structural Margin Erosion Without Boundary Redesign`)}
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 3 · Causal Chain Analysis</div>
        <div class="exhibit-title">Systemic Transmission From External Shift to Target Intervention · ${esc(report.title)}</div>
      </div>
      ${renderCausalChainSvg(report, lens)}
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Structural Causality Model (${esc(ctx.collectionTitle)}).</div>
    </div>
    ${twoCol(
      `Notice why point interventions at Stage 03—such as hiring incremental project managers or adding coordination dashboards—routinely backfire. Adding supervisory intermediaries expands communication node density quadratically without repairing the underlying interface contract defect rooted in Stage 02.`,
      `Effective architectural resolution targets Stage 05 directly by separating ${esc(lens.controlMechanism)} from routine execution latency. This structural decoupling ensures external volatility triggers bounded exception routines rather than executive escalation floods.`
    )}
    <div class="pillars-3 sans" style="margin-top:8pt;">
      <div class="pillar-card">
        <div class="pillar-num">STAGE 02 · ROOT DEFECT</div>
        <div class="pillar-head">Implicit Interface Ambiguity</div>
        <div style="font-size:7.5pt;line-height:1.36;color:#354350;">Unbounded handoffs across ${esc(topicA)} force operators to escalate routine edge cases vertically.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">STAGE 04 · MARGIN LEAK</div>
        <div class="pillar-head">Compounding Coordination Tax</div>
        <div style="font-size:7.5pt;line-height:1.36;color:#354350;">Supervisory reviews and manual reconciliation absorb gross efficiency gains before reaching EBITDA.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">STAGE 05 · STRUCTURAL FIX</div>
        <div class="pillar-head">Policy-Bounded Sovereignty</div>
        <div style="font-size:7.5pt;line-height:1.36;color:#354350;">Codifying ${esc(lens.controlMechanism)} compresses cycle wait-time permanently.</div>
      </div>
    </div>
    <div class="callout">
      <div class="callout-title sans">Structural Governance Principle</div>
      <p style="margin:0;font-size:8.6pt;">Never resolve a Stage 02 boundary defect with a Stage 03 committee. Permanently compress latency by codifying interface telemetry and autonomous escalation thresholds inside the operating substrate.</p>
    </div>
  </section>

  <section class="section page-break">
    ${pageHeader("03.3 · Leading Structural Telemetry Indicators", `Early-Warning Signals Identify Operating Entropy Before P&amp;L Margin Deterioration Appears`)}
    <p style="font-size:9.3pt;">Rather than managing exclusively from lagging financial close statements, boards and ${esc(report.targetAudience[0] || "executive committees")} should instrument six leading structural indicators calibrated to ${esc(topicA)} and ${esc(topicB)}.</p>
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 4 · Structural Sensing Charter</div>
        <div class="exhibit-title">Leading Operating-Entropy Signals &amp; Mandatory Escalation Thresholds</div>
      </div>
      <table class="sans">
        <thead>
          <tr>
            <th>Leading Indicator</th>
            <th>Legacy Entropy Symptom</th>
            <th>Healthy Target Equilibrium</th>
            <th>Board / ExCo Trigger</th>
          </tr>
        </thead>
        <tbody>
          ${telemetryRows
            .map(
              (r) => `<tr>
                <td><strong>${esc(r[0])}</strong></td>
                <td>${esc(r[1])}</td>
                <td>${esc(r[2])}</td>
                <td>${esc(r[3])}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Sensing Telemetry Standard (Conceptual Indicators).</div>
    </div>
    <div class="zoom-box">
      <div class="zoom-kicker sans">Zoom-In · Telemetry Anchor Focus</div>
      <p style="margin:0;font-size:8.8pt;">Primary operational instrumentation focuses strictly on <strong>${esc(lens.telemetryAnchor)}</strong>—eliminating vanity adoption counts in favor of verifiable coordination reduction.</p>
    </div>
  </section>

  <section class="section page-break">
    ${pageHeader("03.4 · Institutional Regime Exposure Contrast", `Regulated Incumbents, Scale-Ups, and Federated Groups Confront Asymmetric Transition Paths`)}
    <p style="font-size:9.3pt;">Applying identical blueprint templates uniformly across heterogeneous corporate contexts induces structural rejection. Transmission shocks manifest through distinct pressure points across three primary enterprise archetypes:</p>
    <table class="sans" style="margin-top:8pt;">
      <thead>
        <tr>
          <th>Institutional Segment</th>
          <th>Dominant Vulnerability in ${esc(topicA)}</th>
          <th>Non-Negotiable Invariant</th>
          <th>First Architectural Move</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Regulated Capital-Intensive Incumbent</strong></td>
          <td>Shadow exceptions and layered manual sign-off stalls under ${esc(lens.regulatoryPressure)}.</td>
          <td>Statutory fiduciary audit trail &amp; solvency margin continuity.</td>
          <td>Encapsulate core compliance inside self-serve golden-path wrappers.</td>
        </tr>
        <tr>
          <td><strong>High-Velocity Software Scale-Up</strong></td>
          <td>Informal tribal alignment fracturing past ~500 FTEs into duplicated silos.</td>
          <td>Modular unit velocity &amp; high specialist talent density.</td>
          <td>Formalize bilateral interface SLAs before adding management layers.</td>
        </tr>
        <tr>
          <td><strong>Multi-Jurisdiction Federated Group</strong></td>
          <td>Regional legal divergence colliding with monolithic global ERP &amp; shared teams.</td>
          <td>Group balance-sheet discipline paired with local compliance agility.</td>
          <td>Publish constitutional reserved-powers charter &amp; regional enclaves.</td>
        </tr>
      </tbody>
    </table>
    <div class="pull-quote" style="margin-top:12pt;">“Standardization of fiduciary invariants enables maximum operational freedom at the edge; uniform operational micromanagement guarantees institutional paralysis.”</div>
    <p style="font-size:9pt;">Across all segments, the strategic imperative around ${esc(report.title)} remains invariant: price structural friction honestly before selecting transition velocity.</p>
  </section>`;
}

function buildQuestionsDeepDivePages(report: Report, ctx: MonographRenderContext, lens: CollectionLens): string {
  const pages: string[] = [];
  const rowCount = ctx.comparisonRows.length;

  report.questionsAnswered.forEach((question, qIdx) => {
    const num = qIdx + 1;
    const topicFocus = report.topics[qIdx % report.topics.length] || report.title;
    const relatedRow = ctx.comparisonRows[qIdx % rowCount];
    const secondRow = ctx.comparisonRows[(qIdx + 1) % rowCount];
    const takeawayFocus = ctx.takeaways[qIdx % ctx.takeaways.length] || ctx.recommendations[0];
    const recFocus = ctx.recommendations[qIdx % ctx.recommendations.length];

    // 3 structured pages per strategic question -> 12 pages total!
    pages.push(`
  <!-- QUESTION 0${num} · PAGE A: STRUCTURAL ANATOMY -->
  <section class="section page-break">
    ${pageHeader(`04.${num} · Core Strategic Question 0${num} (Analyze)`, `Architectural Deconstruction: ${question}`, `Structural focus area: ${topicFocus} · ${ctx.collectionTitle}`)}
    ${twoCol(
      `Executive teams routinely treat "${question}" as a subjective leadership style preference rather than an explicit system-design trade-off. Inside ${report.title}, resolving this tension determines whether ${ctx.comparisonCols[2]} scales smoothly or collapses back into legacy ${relatedRow.col1.toLowerCase()}. When authority boundaries remain implicit, frontline operators escalate routine ambiguity upward to insulate themselves against unpriced accountability.`,
      `Analytical decomposition confirms that ${relatedRow.dimension}—shifting structurally from "${relatedRow.col1}" toward "${relatedRow.col3}"—cannot stabilize without matching adjustments across ${secondRow.dimension}. ${ctx.implicationsText} Consequently, durable resolution embeds verifiable ${lens.controlMechanism} directly into everyday workflow interfaces.`
    )}
    <div class="pull-quote">“${esc(takeawayFocus)}”</div>
    <div class="pillars-3 sans">
      <div class="pillar-card">
        <div class="pillar-num">DIMENSION 01</div>
        <div class="pillar-head">${esc(relatedRow.dimension)}</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Shifts from ${esc(relatedRow.col1)} directly to <strong>${esc(relatedRow.col3)}</strong>.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">DIMENSION 02</div>
        <div class="pillar-head">${esc(secondRow.dimension)}</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Must stabilize at <strong>${esc(secondRow.col3)}</strong> to stop boundary backslide.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">TARGET CADENCE</div>
        <div class="pillar-head">${esc(ctx.recOwners[qIdx % 3])}</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Gate verified inside horizon <strong>${esc(ctx.recHorizons[qIdx % 3])}</strong>.</div>
      </div>
    </div>
    <div class="callout">
      <div class="callout-title sans">Diagnostic Anchor · Question 0${num} Root Mechanism</div>
      <p style="margin:0;font-size:8.7pt;"><strong>Mandatory Governance Response:</strong> ${esc(recFocus)} Pair ownership designation with observable telemetry tracking <em>${esc(lens.telemetryAnchor)}</em>.</p>
    </div>
  </section>

  <!-- QUESTION 0${num} · PAGE B: TRADE-OFF EXHIBIT -->
  <section class="section page-break">
    ${pageHeader(`04.${num}B · Decision Boundary Calibration`, `Evaluating Boundary Trade-Offs Resolving Question 0${num} Across Operating Regimes`)}
    <p style="font-size:9.1pt;">Avoiding false binaries requires evaluating how conservative over-control, unbounded local autonomy, and calibrated equilibrium affect institutional performance around <strong>${esc(topicFocus)}</strong>.</p>
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 5.${num} · Boundary Calibration Matrix</div>
        <div class="exhibit-title">Strategic Trade-Off Spectrum · ${esc(question)}</div>
      </div>
      <table class="sans">
        <thead>
          <tr>
            <th>Design Criterion</th>
            <th>Over-Centralized Control</th>
            <th>Unbounded Local Autonomy</th>
            <th>Calibrated Target Equilibrium</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Primary Signal Handled</strong></td>
            <td>All routine operational exceptions</td>
            <td>Disconnected silo improvisation</td>
            <td>Bounded thresholds &amp; pre-agreed invariants</td>
          </tr>
          <tr>
            <td><strong>${esc(relatedRow.dimension)}</strong></td>
            <td>${esc(relatedRow.col1)}</td>
            <td>${esc(relatedRow.col2)}</td>
            <td><strong>${esc(relatedRow.col3)}</strong></td>
          </tr>
          <tr>
            <td><strong>${esc(secondRow.dimension)}</strong></td>
            <td>${esc(secondRow.col1)}</td>
            <td>${esc(secondRow.col2)}</td>
            <td><strong>${esc(secondRow.col3)}</strong></td>
          </tr>
          <tr>
            <td><strong>Capital Efficiency</strong></td>
            <td>Overhead drag dilutes margin</td>
            <td>Duplicate tooling &amp; shadow spend</td>
            <td>${esc(lens.capitalThesis)}</td>
          </tr>
          <tr>
            <td><strong>Fiduciary Risk Profile</strong></td>
            <td>Fragile delay during macro shocks</td>
            <td>Elevated tail liability &amp; drift</td>
            <td>Auditable compliance inside unit velocity</td>
          </tr>
        </tbody>
      </table>
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Trade-Off Matrix · Study Question 0${num}.</div>
    </div>
    <div class="zoom-box">
      <div class="zoom-kicker sans">Zoom-In · Arbitrage Rule for Executive Committees</div>
      <p style="margin:0;font-size:8.7pt;">Grant permanent local sovereignty whenever reversal cost is bounded and telemetry logs remain immutable; escalate vertically strictly when decisions alter statutory, brand, or multi-year balance-sheet exposure.</p>
    </div>
  </section>

  <!-- QUESTION 0${num} · PAGE C: FAILURE MODES & MITIGATIONS -->
  <section class="section page-break">
    ${pageHeader(`04.${num}C · Structural Failure Modes &amp; Safeguards`, `Preventing Predictable Organizational Breakdowns When Implementing Changes for ${topicFocus}`)}
    <p style="font-size:9.1pt;">Transitions addressing "${esc(question)}" rarely fail from poor strategic intent; they stall when four predictable failure pathologies emerge silently inside day-to-day execution:</p>
    <table class="sans" style="margin-top:6pt;">
      <thead>
        <tr>
          <th>Failure Pathology</th>
          <th>Observable Symptom</th>
          <th>Underlying Structural Cause</th>
          <th>Preventive Architecture</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>01 · Shadow Committee Creep</strong></td>
          <td>Informal alignment calls multiply outside formal org charts.</td>
          <td>Unclear interface ownership across interdependent teams.</td>
          <td>Publish explicit single-owner RACI &amp; retire duplicate steering forums.</td>
        </tr>
        <tr>
          <td><strong>02 · Metric Goodhart Drift</strong></td>
          <td>Units hit local KPIs while enterprise customer friction worsens.</td>
          <td>Siloed departmental incentives decoupled from value-stream flow.</td>
          <td>Anchor pod variable scorecards on shared end-to-end outcome metrics.</td>
        </tr>
        <tr>
          <td><strong>03 · Unpriced Verification Debt</strong></td>
          <td>Throughput surges briefly followed by severe manual cleanup crises.</td>
          <td>Automated / delegated steps scaled faster than QA policy wrappers.</td>
          <td>Gate production scale on automated validation harness coverage.</td>
        </tr>
        <tr>
          <td><strong>04 · Accountability Orphanage</strong></td>
          <td>Ambiguous sign-off trail following an adverse regulatory or customer event.</td>
          <td>Split execution between product builders and disconnected risk committees.</td>
          <td>Bind named Pod Principal &amp; immutable provenance log to every workflow.</td>
        </tr>
      </tbody>
    </table>
    <div class="callout" style="margin-top:10pt;">
      <div class="callout-title sans">Executive Prevention Audit · Question 0${num}</div>
      <p style="margin:0;font-size:8.6pt;">Before declaring ${esc(topicFocus)} operational, verify zero unowned handoffs remain across <strong>${esc(report.targetAudience.join(", "))}</strong>.</p>
    </div>
  </section>`);
  });

  return pages.join("\n");
}

function buildArchetypesChapterPages(report: Report, ctx: MonographRenderContext, lens: CollectionLens): string {
  const archetypes = [
    {
      idx: 1,
      name: ctx.comparisonCols[0],
      posture: "Legacy Baseline Equilibrium",
      locus: "Vertical functional departments & supervisory hierarchy",
      economics: "Linear payroll growth matching transactional volume",
      advantage: "High predictability under static regulatory & market regimes",
      breakingPoint: "Decision latency explodes as cross-unit dependencies & market speed multiply",
    },
    {
      idx: 2,
      name: ctx.comparisonCols[1],
      posture: "Transitional Compromise Topology",
      locus: "Shared program matrix bridging functional silos and agile pilots",
      economics: "Layered coordination tooling & dual-reporting coordination tax",
      advantage: "Politically frictionless near-term adoption inside legacy cultures",
      breakingPoint: "Consolidates dual-hatting fatigue without delivering systemic cost compression",
    },
    {
      idx: 3,
      name: ctx.comparisonCols[2],
      posture: "Frontier Target Architecture",
      locus: "Sovereign capability pods anchored to deterministic self-serve platform core",
      economics: "Fixed platform core + sub-linear unit overhead + elastic compute leverage",
      advantage: "Compounding throughput speed paired with verifiable fiduciary audit trails",
      breakingPoint: "Requires high prerequisite discipline in API interfaces & executive charter clarity",
    },
  ];

  return `
  <!-- ARCHITECTURAL WIREFRAME COMPARISON (EXHIBIT 4) -->
  <section class="section page-break">
    ${pageHeader("06.1 · Structural Wireframe &amp; Topology Transition (Decode)", `Visualizing Control-Plane Separation Between ${ctx.exhibit1Nodes[0]} and ${ctx.exhibit1Nodes[3]}`)}
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 6 · Control &amp; Execution Plane Blueprint</div>
        <div class="exhibit-title">From Hierarchical Queue Routing to Policy-Bounded Modular Autonomy</div>
      </div>
      ${renderTopologySplitSvg(report, ctx.exhibit1Nodes[0], ctx.exhibit1Nodes[3])}
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Structural Design Blueprint (${esc(ctx.collectionTitle)}).</div>
    </div>
    ${twoCol(
      `Notice the fundamental inversion illustrated in Exhibit 6. Under legacy pyramids, executive committees sit inside everyday transactional routing queues—magnifying cognitive saturation across senior officers while starving frontline adaptability. ${ctx.modelsText}`,
      `Under ${ctx.exhibit1Nodes[3]}, leadership anchors the Constitutional Charter and Self-Serve Platform Telemetry Plane, liberating sovereign execution pods to operate rapidly inside explicit hard boundaries enforced by ${lens.controlMechanism}.`
    )}
    <div class="pillars-3 sans" style="margin-top:8pt;">
      <div class="pillar-card">
        <div class="pillar-num">CONTROL PLANE</div>
        <div class="pillar-head">Constitutional Invariants</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Board reserves Type-1 solvency, statutory audit, and security caps strictly above unit discretion.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">INTERFACE SLAs</div>
        <div class="pillar-head">Contractual Coupling</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Bilateral service agreements substitute for weekly cross-departmental coordination committees.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">EXECUTION PODS</div>
        <div class="pillar-head">Bounded Sovereignty</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Multidisciplinary units settle Type-2 operating tradeoffs autonomously inside live telemetry bounds.</div>
      </div>
    </div>
    <div class="zoom-box">
      <div class="zoom-kicker sans">Zoom-In · Control-Plane Invariant Rule</div>
      <p style="margin:0;font-size:8.6pt;">Separate <strong>what stays strictly invariant</strong> (regulatory provenance, exposure limits, identity) from <strong>what iterates autonomously</strong> inside sovereign ${esc(ctx.exhibit1Nodes[3])} units.</p>
    </div>
  </section>

  <!-- PAGES 22-24: DEDICATED DEEP-DIVE PROFILES FOR EACH ARCHETYPE -->
  ${archetypes
    .map(
      (a, i) => `
  <section class="section page-break">
    ${pageHeader(`05.${i + 3} · Structural Archetype Profile 0${a.idx}`, `${a.name}: Mechanics, Unit Economics &amp; Breaking-Point Limits`, a.posture)}
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Archetype 0${a.idx} · Structural Specification</div>
        <div class="exhibit-title">${esc(a.name)}</div>
      </div>
      <table class="sans">
        <tbody>
          <tr><td style="width:28%;"><strong>Authority Locus</strong></td><td>${esc(a.locus)}</td></tr>
          <tr><td><strong>Cost &amp; Economic Curve</strong></td><td>${esc(a.economics)}</td></tr>
          <tr><td><strong>Primary Dimension Profile</strong></td><td>${esc(ctx.comparisonRows.map((r) => `${r.dimension}: ${i === 0 ? r.col1 : i === 1 ? r.col2 : r.col3}`).slice(0, 3).join(" · "))}</td></tr>
          <tr><td><strong>Structural Advantage</strong></td><td>${esc(a.advantage)}</td></tr>
          <tr><td><strong>Systemic Breaking Point</strong></td><td style="color:#9E1B1B;font-weight:600;">${esc(a.breakingPoint)}</td></tr>
        </tbody>
      </table>
    </div>
    ${twoCol(
      `Organizations operating inside ${a.name} typically stabilize around clear procedural norms until external scale or competitive velocity exceeds the breaking threshold: ${a.breakingPoint.toLowerCase()}.`,
      `When evaluating transition readiness across ${report.title}, executives should verify whether existing ${ctx.comparisonRows[0]?.dimension.toLowerCase() || "coordination"} mechanics already exhibit these exact strain signatures before initiating broad organizational upheaval.`
    )}
  </section>`
    )
    .join("\n")}

  <!-- PAGE 25: PREREQUISITE COMPATIBILITY & TRANSFERABILITY AUDIT -->
  <section class="section page-break">
    ${pageHeader("05.6 · Transferability &amp; Prerequisite Audit", `Four Structural Prerequisites Must Hold Before Importing ${ctx.comparisonCols[2]} Mechanics`)}
    <p style="font-size:9.2pt;">Blindly transplanting frontier models into unprepared enterprise substrates generates immediate rejection. Verify these four structural prerequisites prior to launch:</p>
    <table class="sans" style="margin-top:6pt;">
      <thead>
        <tr>
          <th>Prerequisite Pillar</th>
          <th>Minimum Threshold to Launch</th>
          <th>Consequence If Ignored</th>
          <th>Owner to Sign Off</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>01 · Technical &amp; API Modularity</strong></td>
          <td>Core services callable via documented contracts without manual gatekeepers.</td>
          <td>Pods wait weeks on shared IT queues despite agile titles.</td>
          <td>CTO / Platform Architect</td>
        </tr>
        <tr>
          <td><strong>02 · Clean Domain Telemetry</strong></td>
          <td>Automated cost, latency, and quality logs attributed at the pod level.</td>
          <td>Executive committee flies blind and re-imposes committee approvals.</td>
          <td>CFO / Data Lead</td>
        </tr>
        <tr>
          <td><strong>03 · Bounded Delegation Charter</strong></td>
          <td>Explicit monetary, legal, and automated spend caps signed by Board Risk.</td>
          <td>Compliance freezes deployment after the first ambiguous incident.</td>
          <td>CRO / General Counsel</td>
        </tr>
        <tr>
          <td><strong>04 · Dual-Track Incentive Parity</strong></td>
          <td>Senior specialists rewarded for system architecture without managing bloat.</td>
          <td>Top domain architects depart for unencumbered competitors.</td>
          <td>CHRO / CEO</td>
        </tr>
      </tbody>
    </table>
    <div class="zoom-box" style="margin-top:10pt;">
      <div class="zoom-kicker sans">Zoom-In · Zero Cargo-Cult Rule</div>
      <p style="margin:0;font-size:8.7pt;">Sequence platform prerequisites ahead of team autonomy announcements; announcing self-governing pods atop broken data pipelines accelerates institutional cynicism.</p>
    </div>
  </section>

  <!-- PAGE 26: INTERFACE CONTRACT SPECIFICATION SHEET -->
  <section class="section page-break">
    ${pageHeader("05.7 · Platform-to-Unit Interface Contract", `Codifying Bilateral SLA Treaties Eliminates Informal Alignment Meetings Across Units`)}
    <p style="font-size:9.2pt;">To anchor ${ctx.comparisonCols[2]} reliably inside ${ctx.collectionTitle}, cross-unit interactions transition from verbal negotiation to explicit versioned service contracts:</p>
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Workbook Template · Constitutional Interface Treaty</div>
        <div class="exhibit-title">Core Platform &amp; Capability Pod Boundary Specification</div>
      </div>
      <table class="sans">
        <thead>
          <tr>
            <th>Contract Clause</th>
            <th>Core Platform / HQ Obligation</th>
            <th>Capability Pod / Unit Obligation</th>
            <th>Breach Escalation Rule</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Service Availability &amp; Latency</strong></td>
            <td>Self-serve API provisioning with published SLA uptime bounds.</td>
            <td>Adopt golden-path authentication, logging, and telemetry schemas.</td>
            <td>Auto-escalate repeated SLA miss to COO monthly review.</td>
          </tr>
          <tr>
            <td><strong>Risk &amp; Spend Guardrails</strong></td>
            <td>Maintain deterministic runtime policy engines &amp; kill switches.</td>
            <td>Operate strictly within approved exposure &amp; confidence bounds.</td>
            <td>Automatic pause on threshold breach; human sign-off to resume.</td>
          </tr>
          <tr>
            <td><strong>Cost Transparency</strong></td>
            <td>Publish metered unit pricing per API call, compute, and compliance seat.</td>
            <td>Fund variable platform usage from stream margin P&amp;L cleanly.</td>
            <td>Quarterly chargeback audit by CFO FinOps cell.</td>
          </tr>
          <tr>
            <td><strong>Contract Versioning</strong></td>
            <td>Guarantee backward-compatible deprecation windows (minimum 90 days).</td>
            <td>Migrate prior to sunset date without bespoke waiver lobbying.</td>
            <td>Block non-compliant production releases past sunset date.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- PAGE 27: EXHIBIT 7 COORDINATION COST CURVE SVG -->
  <section class="section page-break">
    ${pageHeader("06.6 · Structural Cost-Curve Elasticity", `Why Legacy Hierarchy Coordination Taxes Compound Super-Linearly Above Threshold Scale`)}
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 7 · Conceptual Overhead Scaling Curve</div>
        <div class="exhibit-title">Coordination Tax Trajectory · ${esc(ctx.comparisonCols[0])} vs. ${esc(ctx.comparisonCols[2])}</div>
      </div>
      ${renderCoordinationCostCurveSvg(ctx.comparisonCols)}
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Conceptual Organizational Cost Model (Structural Relationship Only).</div>
    </div>
    ${twoCol(
      `Exhibit 7 illustrates the central economic argument behind ${report.title}: under traditional hierarchies, internal alignment routes scale roughly with the square of interacting departments, forcing firms to hire middle-management schedulers who produce zero external customer value.`,
      `By capping cross-unit coupling behind standardized platform interfaces and deterministic workflows, ${ctx.comparisonCols[2]} flattens the marginal coordination curve—allowing enterprise throughput to expand structurally faster than administrative payroll.`
    )}
    <div class="pillars-3 sans" style="margin-top:8pt;">
      <div class="pillar-card">
        <div class="pillar-num">REGIME A · PYRAMID</div>
        <div class="pillar-head">N-Squared Sync Escalation</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Inter-departmental approval matrices grow exponentially past ~250 FTEs without interface boundaries.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">REGIME B · HYBRID</div>
        <div class="pillar-head">Dual-Hatting Plateau</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Overlaying agile squads onto annual cost centers introduces secondary matrix tax alongside legacy hierarchy.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">REGIME C · TARGET</div>
        <div class="pillar-head">Bounded Sub-Linearity</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Self-serve contracts contain overhead slope even as autonomous capability count scales horizontally.</div>
      </div>
    </div>
    <div class="callout">
      <div class="callout-title sans">Board Economic Takeaway</div>
      <p style="margin:0;font-size:8.6pt;">True operating leverage emerges strictly from flattening the middle coordination slope—not from marginal individual keystroke acceleration.</p>
    </div>
  </section>`;
}

function buildEconomicsAndMaturityPages(report: Report, ctx: MonographRenderContext, lens: CollectionLens): string {
  const frictionPlanes = [
    {
      num: "01",
      title: "Decision Rights & Escalation Latency",
      formula: "Decision Cycle Latency = Queue Wait-Time + Re-briefing Loops + Approval Sign-off Count",
      diagnostic: "Measures how long reversible commitments wait inside executive steering layers despite local clarity.",
      reform: "Eliminate multi-tier consensus approvals on Type-2 decisions via pre-signed autonomy ceilings.",
    },
    {
      num: "02",
      title: "Capital Velocity & Budget Lock-In Friction",
      formula: "Capital Elasticity = Uncommitted Discretionary Option Pool / Total Transformation Opex",
      diagnostic: "Identifies sunk-cost lobbying defense trapping capital inside decaying initiatives across fiscal quarters.",
      reform: "Convert static annual project grants into milestone-tranched rolling option allocations.",
    },
    {
      num: "03",
      title: "Data & Interface Contract Integrity",
      formula: "Integration Entropy = Manual CSV / Ad-hoc Reconciliation Hours per Commercial Cycle",
      diagnostic: "Quantifies hidden manual glue labor compensating for fractured enterprise API boundaries.",
      reform: "Mandate domain-owned schema contracts and eliminate undocumented downstream spreadsheets.",
    },
    {
      num: "04",
      title: "Managerial Span & Context Leverage",
      formula: "Context Ratio = Strategic Framing Time / Status Aggregation & Calendar Overhead",
      diagnostic: "Reveals whether senior general managers operate as system architects or overpaid human routers.",
      reform: "Automate upward status synthesis and expand spans once administrative rituals retire.",
    },
    {
      num: "05",
      title: "Verification, Provenance & Compliance Cost",
      formula: "Net Automation Margin = Gross Task Compression − (Inference + Human Audit + Rework Cost)",
      diagnostic: "Uncovers false productivity gains where unchecked workflow automation induces costly remediation bursts.",
      reform: "Embed deterministic policy assertions and cryptographic logging inside runtime infrastructure.",
    },
    {
      num: "06",
      title: "Talent Density & Apprenticeship Continuity",
      formula: "Retention Resilience = Critical System Architect Tenure × Internal Capability Mobility Rate",
      diagnostic: "Monitors silent attrition among high-agency builders frustrated by bureaucratic gating and hoarding.",
      reform: "Institute Technical Fellow compensation parity alongside structured AI-simulation academies.",
    },
  ];

  const maturityDomains = [
    {
      pillar: "Pillar A · Constitutional Governance & Decision Rights",
      levels: [
        "L1 Ad-Hoc: Implicit verbal escalation; founders or ExCo arbitrate daily conflicts manually.",
        "L2 Functional Silo: Written org charts exist, yet dual-hatting matrix vetoes stall launches.",
        "L3 Defined Matrix: Standing steering committees review cross-unit initiatives monthly.",
        "L4 Policy-Gated Stream: Published authority charter limits escalation to Type-1 risks.",
        "L5 Coherent Frontier: Constitutional boundaries enforced via runtime telemetry and SLA treaties.",
      ],
    },
    {
      pillar: "Pillar B · Operating Telemetry & Unit Economics",
      levels: [
        "L1 Ad-Hoc: Pure lagging quarterly accounting closes; zero workflow latency tracking.",
        "L2 Functional Silo: Cost pools tracked by department headcount rather than customer stream.",
        "L3 Defined Matrix: Project capital business cases track upfront capex without post-close margin.",
        "L4 Policy-Gated Stream: Persistent stream P&Ls attribute compute, QA, and coordination overhead.",
        "L5 Coherent Frontier: Real-time contribution margin net of verification guides weekly capital shifts.",
      ],
    },
    {
      pillar: "Pillar C · Technical Substrate & Platform Interfaces",
      levels: [
        "L1 Ad-Hoc: Fragmented spreadsheets and point integrations built per local request.",
        "L2 Functional Silo: Central IT ticket queue gates every schema or permission modification.",
        "L3 Defined Matrix: Shared data warehouse exists, yet product teams maintain brittle ETL patches.",
        "L4 Policy-Gated Stream: Self-serve platform core provides golden-path compliance wrappers.",
        "L5 Coherent Frontier: Metered versioned internal APIs power sovereign pods seamlessly at scale.",
      ],
    },
    {
      pillar: "Pillar D · Leadership, Dissent & Capability Architecture",
      levels: [
        "L1 Ad-Hoc: Heroic firefighting rewards urgency over systemic root-cause correction.",
        "L2 Functional Silo: Promotion anchored strictly to headcount empire and departmental tenure.",
        "L3 Defined Matrix: Matrix consensus suppresses uncomfortable strategic pre-mortems.",
        "L4 Policy-Gated Stream: Formal counter-theses and dual Fellow career tracks operate consistently.",
        "L5 Coherent Frontier: Context-architect leadership compounds talent density & assumption velocity.",
      ],
    },
  ];

  return `
  <!-- PAGE 28: ECONOMICS SYNTHESIS -->
  <section class="section page-break">
    ${pageHeader("06.1 · Structural Unit Economics &amp; Friction Grammar", `Measuring Coordination Compression Separately From Localized Task Speedups Drives True Margin Lift`)}
    ${twoCol(
      `Executives evaluating investments inside ${report.title} frequently overestimate localized time savings while ignoring systemic coordination waste. Micro-level automation gains disappear completely if saved analyst hours merely shift bottlenecks downstream into reconciliation meetings, legal review queues, or fragmented ERP sign-offs.`,
      `To anchor commercial rigor without inventing empirical case statistics, Rahmani-Roudès Insights specifies a purely structural accounting grammar centered on ${lens.capitalThesis}. Capital committees must track retired handoffs and net contribution margin rather than vanity usage counts.`
    )}
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 8A · Structural Economic Equations</div>
        <div class="exhibit-title">Core Analytical Ratios Governing ${esc(report.title)}</div>
      </div>
      <table class="sans">
        <thead>
          <tr>
            <th>Structural Ratio</th>
            <th>Analytical Formulation</th>
            <th>Governance Interpretation</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Coordination Tax Burden</strong></td>
            <td>Administrative &amp; Sync Overhead ÷ Direct Value-Stream Spend</td>
            <td>Escalates exponentially above hierarchy thresholds unless pruned via API SLAs.</td>
          </tr>
          <tr>
            <td><strong>Net Leverage Margin</strong></td>
            <td>Gross Output Gain − (Compute + Verification + Rework Burden)</td>
            <td>Isolates real economic yield from unpriced supervision or QA debt.</td>
          </tr>
          <tr>
            <td><strong>Decision Velocity Index</strong></td>
            <td>Share of Type-2 Decisions Settled Within Unit Boundary Without Queue</td>
            <td>Higher index preserves executive bandwidth exclusively for Type-1 arbitration.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- PAGE 29: EXHIBIT 8B VALUE LEAKAGE BRIDGE SVG -->
  <section class="section page-break">
    ${pageHeader("07.2 · Value Capture Leakage & Recovery Bridge", `Why Nominal Speedups Fail to Reach Operating Margins Unless Coordination Tiers Exit`)}
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 8B · Structural Margin Bridge</div>
        <div class="exhibit-title">From Gross Local Potential to Retained Net Dividend (${esc(report.title)})</div>
      </div>
      ${renderValueLeakageBridgeSvg()}
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Conceptual Margin Bridge (Structural Relationship).</div>
    </div>
    ${twoCol(
      `Exhibit 8B demonstrates why enterprise leaders become disillusioned with transformation spending. Three intermediate friction layers—reconciliation overhead, committee queues, and reactive verification—quietly absorb most nominal workflow savings before they ever alter operating EBITDA.`,
      `Capturing full retained dividend requires explicitly programming retirement milestones for obsolete coordination tiers as automated telemetry takes hold. Cost displacement occurs only when redundant layers formally sunset.`
    )}
    <div class="pillars-3 sans" style="margin-top:8pt;">
      <div class="pillar-card">
        <div class="pillar-num">LEAKAGE 01 · SYNC</div>
        <div class="pillar-head">Reconciliation Rework</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Human translation between mismatched schemas erases speedups immediately downstream.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">LEAKAGE 02 · WAIT</div>
        <div class="pillar-head">Steering Queue Hold</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Unretired monthly approval gates lock accelerated deliverables inside static backlog buffers.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">LEAKAGE 03 · AUDIT</div>
        <div class="pillar-head">Reactive QA Cleanup</div>
        <div style="font-size:7.4pt;line-height:1.35;color:#354350;">Deploying ungated tools without deterministic validation multiplies exception remediation cost.</div>
      </div>
    </div>
    <div class="zoom-box">
      <div class="zoom-kicker sans">Zoom-In · CFO Margin Recovery Rule</div>
      <p style="margin:0;font-size:8.6pt;">Every automation capex business case must name the exact coordination queue or reconciliation step retired—not merely hours nominally saved.</p>
    </div>
  </section>

  <!-- PAGES 30-35: SIX STRUCTURAL FRICTION DIAGNOSTIC PAGES -->
  ${frictionPlanes
    .map(
      (fp) => `
  <section class="section page-break">
    ${pageHeader(`06.${Number(fp.num) + 2} · Friction Diagnostic Vector ${fp.num}`, `${fp.title}: Structural Audit Specification`)}
    <div class="callout">
      <div class="callout-title sans">Structural Identity Equation</div>
      <p style="margin:0;font-size:9pt;font-weight:700;color:#14253A;">${esc(fp.formula)}</p>
    </div>
    ${twoCol(
      `Diagnosing this vector inside ${report.title} begins cleanly by exposing where operational reality diverges from nominal org-chart theory. Specifically: ${fp.diagnostic}`,
      `Under the RRI Decode protocol, architectural remediation avoids broad motivational slogans and directly executes boundary reform: ${fp.reform} Progress verifies across observable metrics anchored in ${lens.telemetryAnchor}.`
    )}
    <table class="sans" style="margin-top:8pt;">
      <thead>
        <tr>
          <th>Audit Inquiry Dimension</th>
          <th>Red-Flag Evidence During Audit</th>
          <th>Verified Target State</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Governance Ownership</strong></td>
          <td>Distributed across overlapping committees with shared veto rights.</td>
          <td>Single Named Executive Owner (${esc(ctx.recOwners[Number(fp.num) % 3])}).</td>
        </tr>
        <tr>
          <td><strong>Instrumentation Cadence</strong></td>
          <td>Ad-hoc retrospective slide compilation prior to quarterly board review.</td>
          <td>Automated live operational log linked to stream telemetry.</td>
        </tr>
        <tr>
          <td><strong>Structural Remediation</strong></td>
          <td>Marginal headcount additions to cope with queue congestion.</td>
          <td>${esc(fp.reform)}</td>
        </tr>
      </tbody>
    </table>
  </section>`
    )
    .join("\n")}

  <!-- PAGES 36-39: 4-PILLAR MATURITY RUBRIC TABLES -->
  ${maturityDomains
    .map(
      (md, mIdx) => `
  <section class="section page-break">
    ${pageHeader(`06.9 · Institutional Maturity Rubric (${mIdx + 1}/4)`, `${md.pillar} · Five-Stage Diagnostic Progression`)}
    <p style="font-size:9.1pt;">Executive committees evaluating readiness inside <strong>${esc(report.title)}</strong> must calibrate capability progression objectively against observable structural thresholds rather than self-reported intent:</p>
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 9.${mIdx + 1} · Enterprise Maturity Ladder</div>
        <div class="exhibit-title">${esc(md.pillar)}</div>
      </div>
      <table class="sans">
        <thead>
          <tr>
            <th style="width:16%;">Stage</th>
            <th>Observable Structural Signature</th>
            <th style="width:26%;">Required Unlock to Advance</th>
          </tr>
        </thead>
        <tbody>
          ${md.levels
            .map((lvl, lIdx) => {
              const parts = lvl.split(": ");
              const unlocks = [
                "Document existing interfaces & baseline decision queues.",
                "Separate statutory vetoes from routine operational flow.",
                "Publish bilateral platform-to-stream SLA treaties.",
                "Embed automated policy telemetry & retire committee sync.",
                "Sustain continuous quarterly capital & assumption audits.",
              ];
              return `<tr>
                <td><strong>${esc(parts[0])}</strong></td>
                <td>${esc(parts.slice(1).join(": "))}</td>
                <td>${esc(unlocks[lIdx])}</td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Institutional Maturity Standard (${esc(ctx.collectionTitle)}).</div>
    </div>
  </section>`
    )
    .join("\n")}`;
}

function buildForesightChapterPages(report: Report, ctx: MonographRenderContext, lens: CollectionLens): string {
  const scenarios = [
    {
      num: "I",
      title: `Baseline Structural Extrapolation (${ctx.exhibit3Lines[2]})`,
      horizon: "0–60 Months · Unmodified Legacy Trajectory",
      mechanics: `Enterprises continue layering tactical tooling atop unchanged functional command structures. Early pilot productivity is steadily neutralized by ${lens.primaryFriction}, widening overhead drag relative to frontier challengers.`,
      exposure: "Vulnerable to sudden pricing compression, high-agency specialist attrition, and escalating compliance remediation costs.",
      signposts: [
        "Tooling software spend grows faster than operating margin contribution.",
        "Escalation committees proliferate to arbitrate cross-unit exception queues.",
        "Junior-to-senior capability development hollows out silently.",
      ],
      triggers: [
        "Launch mandatory Coordination-Tax Baseline Audit across top three revenue streams.",
        "Impose immediate freeze on new standing cross-functional steering committees.",
      ],
    },
    {
      num: "II",
      title: `Regulatory Liability & Fragmentation Shock (${ctx.exhibit3Lines[1]})`,
      horizon: "12–48 Months · Tightening Jurisdictional Enforcement",
      mechanics: `Abrupt enforcement around ${lens.regulatoryPressure} collides with unmapped dependencies across core workflows. Firms lacking deterministic audit ledgers experience costly emergency halts while competitors isolate enclaves cleanly.`,
      exposure: "Severe market-access disruption, statutory penalty exposure, and forced emergency re-architecture at peak cost.",
      signposts: [
        "Bilateral localization mandates split previously unified cloud/data planes.",
        "External auditors demand cryptographic provenance across delegated automated loops.",
        "Cross-border partner ecosystems require strict liability ring-fencing.",
      ],
      triggers: [
        "Execute Jurisdictional Dependency Heatmap & spin up portable enclave adapters.",
        "Enforce zero direct write permissions for unverified autonomous tools.",
      ],
    },
    {
      num: "III",
      title: `Accelerated Frontier Bifurcation (${ctx.exhibit3Lines[0]})`,
      horizon: "24–60 Months · Compounding Structural Advantage",
      mechanics: `Institutions combining ${lens.controlMechanism} with ${lens.capitalThesis} permanently reset unit-cost baselines. Compressing turnaround cycles while preserving verifiable provenance opens decisive market-share and valuation spreads.`,
      exposure: "Requires upfront leadership resolve to dismantle sacred middle-layer empires and sustain platform discipline.",
      signposts: [
        "Frontier peers expand revenue per employee sharply with stable or shrinking admin tiers.",
        "Self-serve internal API platforms shorten new-product integration cycles markedly.",
        "Capital shifts dynamically quarterly based on verified assumption falsification.",
      ],
      triggers: [
        "Ring-fence flagship strategic pods under dual-speed capital charters.",
        "Tie senior executive long-term incentives directly to structural simplification milestones.",
      ],
    },
  ];

  return `
  <!-- PAGE 40: EXHIBIT 3/9 HORIZON OVERVIEW -->
  <section class="section page-break">
    ${pageHeader("07.1 · Multi-Horizon Foresight Architecture (Anticipate)", ctx.page5ActionTitle)}
    <p style="font-size:9.3pt;">${esc(ctx.implicationsText)} Over a 24-to-60-month window, industry structures bifurcate sharply depending on whether executive boards resolve ${esc(lens.primaryFriction)} proactively or delay until forced by balance-sheet deterioration.</p>
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 10 · Foresight Horizon Trajectory</div>
        <div class="exhibit-title">${esc(ctx.exhibit3Title)}</div>
      </div>
      <svg width="100%" height="158" viewBox="0 0 600 158" xmlns="http://www.w3.org/2000/svg">
        <rect x="60" y="12" width="500" height="114" fill="#FCFBF8" stroke="#D4CEC2"/>
        <line x1="226" y1="12" x2="226" y2="126" stroke="#DCD6CA" stroke-dasharray="3 3"/>
        <line x1="393" y1="12" x2="393" y2="126" stroke="#DCD6CA" stroke-dasharray="3 3"/>
        <path d="M70 108 Q 220 92, 540 24" stroke="#9E1B1B" stroke-width="2.2" fill="none"/>
        <path d="M70 108 Q 240 90, 540 62" stroke="#14253A" stroke-width="1.8" fill="none"/>
        <path d="M70 108 Q 260 106, 540 102" stroke="#657B8D" stroke-width="1.4" stroke-dasharray="4 3" fill="none"/>
        <text x="532" y="21" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="8" font-weight="bold" fill="#9E1B1B">${esc(ctx.exhibit3Lines[0])}</text>
        <text x="532" y="57" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="8" font-weight="600" fill="#14253A">${esc(ctx.exhibit3Lines[1])}</text>
        <text x="532" y="96" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="8" fill="#657B8D">${esc(ctx.exhibit3Lines[2])}</text>
        <text x="140" y="143" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7.8" font-weight="bold" fill="#475868">0–12m · Foundation</text>
        <text x="310" y="143" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7.8" font-weight="bold" fill="#475868">12–36m · Scale</text>
        <text x="476" y="143" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="7.8" font-weight="bold" fill="#9E1B1B">36–60m · Compounding Advantage</text>
      </svg>
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Multi-Horizon Scenario Synthesis (${esc(report.title)}).</div>
    </div>
    <div class="zoom-box">
      <div class="zoom-kicker sans">Zoom-In · Core Scenario Thesis</div>
      <p style="margin:0;font-size:8.8pt;">${esc(ctx.scenariosText)}</p>
    </div>
  </section>

  <!-- PAGES 41-46: TWO PAGES PER SCENARIO (MECHANICS + SIGNPOSTS/TRIGGERS) -->
  ${scenarios
    .map(
      (sc, sIdx) => `
  <section class="section page-break">
    ${pageHeader(`07.${sIdx + 2}A · Scenario Regime ${sc.num}`, `${sc.title}: Systemic Mechanics &amp; Structural Exposure`, sc.horizon)}
    ${twoCol(
      `Under Scenario ${sc.num}, enterprise systems evolve under distinct equilibrium rules: ${sc.mechanics}`,
      `Strategic portfolio stress testing reveals clear concentration vulnerability: ${sc.exposure} Because ${lens.shockVector} unfolds asymmetrically across competitors, passive wait-and-see governance carries severe option decay.`
    )}
    <div class="callout" style="margin-top:8pt;">
      <div class="callout-title sans">Regime Exposure Assessment · Scenario ${sc.num}</div>
      <p style="margin:0;font-size:8.8pt;"><strong>Primary Risk Signature:</strong> ${esc(sc.exposure)}</p>
    </div>
  </section>

  <section class="section page-break">
    ${pageHeader(`07.${sIdx + 2}B · Scenario ${sc.num} Telemetry`, `Observable Market Signposts &amp; Pre-Committed Strategic Trigger Playbook`)}
    <p style="font-size:9.1pt;">Rather than waiting for consensus industry commentary, strategy committees monitor explicit early signposts signaling drift into Scenario ${sc.num}:</p>
    <table class="sans" style="margin-top:6pt;">
      <thead>
        <tr>
          <th>Monitoring Signpost</th>
          <th>Verification Channel</th>
          <th>Pre-Committed Strategic Action Trigger</th>
        </tr>
      </thead>
      <tbody>
        ${sc.signposts
          .map(
            (sp, i) => `<tr>
              <td><strong>${esc(sp)}</strong></td>
              <td>Quarterly ExCo Sensing &amp; Telemetry Packet</td>
              <td>${esc(sc.triggers[i % sc.triggers.length])}</td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
    <div class="zoom-box" style="margin-top:10pt;">
      <div class="zoom-kicker sans">Zoom-In · Pre-Commitment Discipline</div>
      <p style="margin:0;font-size:8.7pt;">Codifying trigger responses in advance inside the quarterly capital charter eliminates emotional denial when Scenario ${sc.num} signposts turn amber.</p>
    </div>
  </section>`
    )
    .join("\n")}

  <!-- PAGES 47-49: CROSS-SCENARIO STRESS TEST & PRE-MORTEM WORKBOOK -->
  <section class="section page-break">
    ${pageHeader("07.5 · Cross-Scenario Robustness Matrix", `Testing Strategic Initiatives Across Divergent 2026–2030 Operating Regimes`)}
    <p style="font-size:9.1pt;">Board capital committees should reject single-point base-case forecasts and score every major structural bet across all three scenario worlds:</p>
    <table class="sans" style="margin-top:6pt;">
      <thead>
        <tr>
          <th>Strategic Architecture Choice</th>
          <th>Scenario I (Extrapolation)</th>
          <th>Scenario II (Liability Shock)</th>
          <th>Scenario III (Frontier Bifurcation)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>${esc(ctx.recommendations[0])}</strong></td>
          <td>Positive · Reduces escalation drag</td>
          <td>High · Clarifies fiduciary owner</td>
          <td>Essential · Foundation for scaling</td>
        </tr>
        <tr>
          <td><strong>${esc(ctx.recommendations[1])}</strong></td>
          <td>Positive · Stabilizes platform spend</td>
          <td>Critical · Prevents audit halts</td>
          <td>High · Unlocks trusted automation</td>
        </tr>
        <tr>
          <td><strong>${esc(ctx.recommendations[2])}</strong></td>
          <td>Moderate · Surfaces idle capacity</td>
          <td>Positive · Isolates exposure pools</td>
          <td>High · Accelerates unit economics</td>
        </tr>
      </tbody>
    </table>
  </section>

  <section class="section page-break">
    ${pageHeader("07.6 · Executive Pre-Mortem Wargame Protocol", `Institutionalizing Assumption Invalidation Before Committing Irreversible Type-1 Capital`)}
    ${twoCol(
      `Cognitive uniformity is the primary silent threat in multi-year transformation programs. Conducting a structured two-hour pre-mortem before approving strategic initiatives assumes the initiative failed catastrophically 24 months post-launch and forces leaders to reconstruct plausible causal fractures.`,
      `Integrating written invalidation triggers directly into ${report.title} investment memos breaks sunk-cost momentum—making orderly capital recycling a standard governance triumph rather than an embarrassing political defeat.`
    )}
    <div class="callout">
      <div class="callout-title sans">Mandatory Pre-Mortem Stress Questions</div>
      <ul style="margin:0;font-size:8.6pt;">
        <li>What single regulatory or supply shock (${esc(lens.shockVector)}) invalidates our core unit-economic thesis?</li>
        <li>Where will middle-layer coordination drag re-emerge covertly if existing committees are not formally dissolved?</li>
        <li>Which objective metric triggers automatic tranche pause within 90 days of assumption breakdown?</li>
      </ul>
    </div>
  </section>

  <section class="section page-break">
    ${pageHeader("07.7 · Capital Exit &amp; Option Trigger Ledger", `Replacing Sunk-Cost Defense With Transparent Portfolio Sunset Criteria`)}
    <p style="font-size:9.1pt;">High-performing boards protect enterprise optionality by pre-registering explicit stop-loss and pivot rules at investment initiation:</p>
    <table class="sans">
      <thead>
        <tr>
          <th>Trigger Category</th>
          <th>Quantitative Threshold Type</th>
          <th>Mandatory Executive Response</th>
          <th>Responsible Arbiter</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Coordination Drag Surge</strong></td>
          <td>Cross-unit wait time exceeds target boundary for 2 consecutive months.</td>
          <td>Freeze new feature expansion; run interface SLA audit.</td>
          <td>${esc(ctx.recOwners[0])}</td>
        </tr>
        <tr>
          <td><strong>Compliance / Provenance Miss</strong></td>
          <td>Unverified write exception or unlogged decision cascade observed.</td>
          <td>Invoke automated circuit-breaker; lock write scope to human review.</td>
          <td>${esc(ctx.recOwners[2])}</td>
        </tr>
        <tr>
          <td><strong>Margin Elasticity Stall</strong></td>
          <td>Inference + verification overhead exceeds retired manual tier savings.</td>
          <td>Re-scope workflow pod or exercise tranche termination clause.</td>
          <td>${esc(ctx.recOwners[1])}</td>
        </tr>
      </tbody>
    </table>
  </section>`;
}

function buildRolePlaybooksPages(report: Report, ctx: MonographRenderContext, lens: CollectionLens): string {
  const roles = [
    {
      code: "01",
      title: "Chief Executive Officer & Board Chair",
      audienceNote: report.targetAudience[0] || "Executive Leadership",
      shift: `Transitions from operational tie-breaker to chief constitutional architect—guarding enterprise invariants, Type-1 capital allocation, and executive team cognitive dissent across ${report.title}.`,
      start: "Publish single-page Constitutional Authority Charter & pre-mortem dissent rule.",
      stop: "Arbitrating routine cross-departmental priority disputes better resolved by bilateral SLAs.",
      monitor: "Quarter-over-quarter ratio of board agenda devoted to structural leverage vs. backward reporting.",
    },
    {
      code: "02",
      title: "Chief Strategy & Transformation Officer",
      audienceNote: report.targetAudience[1] || "Corporate Strategy",
      shift: `Pivots from authoring static annual strategy binders to running continuous weak-signal sensing loops, scenario wargames, and time-boxed transformation wave sunsets.`,
      start: "Link rolling strategic assumption ledgers directly to quarterly uncommitted option pools.",
      stop: "Building permanent parallel PMO tracking bureaucracies that never hand accountability back to line leaders.",
      monitor: "Speed of capital reallocation following verified market or regulatory inflection signals.",
    },
    {
      code: "03",
      title: "Chief Operating Officer & Platform Lead",
      audienceNote: "Operations & Internal Infrastructure",
      shift: `Moves from supervising vertical cost-center headcount to architecting self-serve golden-path platform infrastructure backed by metered internal SLAs.`,
      start: "Measure shared enterprise infrastructure strictly on voluntary pod adoption and latency compression.",
      stop: "Permitting undocumented manual ticket queues and shadow spreadsheet bridges between core systems.",
      monitor: `End-to-end delivery throughput and ${lens.telemetryAnchor}.`,
    },
    {
      code: "04",
      title: "Chief Financial Officer & Capital Committee",
      audienceNote: "Finance & Capital Allocation",
      shift: `Evolves from enforcing rigid 12-month departmental budgets to stewarding persistent stream P&Ls, FinOps unit margins, and bottom-decile legacy harvesting triggers.`,
      start: "Account for inference, observability, and coordination taxes alongside payroll inside contribution margins.",
      stop: "Approving horizontal across-the-board cuts that starve high-leverage platform renewal uniformly.",
      monitor: "Structural overhead compression ratio and retained margin yield post-modernization.",
    },
    {
      code: "05",
      title: "Chief Risk, Legal & Compliance Officer",
      audienceNote: "Risk Governance & Audit",
      shift: `Shifts from downstream gatekeeping sign-offs to encoding policy-as-code constraints, exposure limits, and sovereign compliance enclaves directly into runtime substrates.`,
      start: "Codify Tier-A vs. Tier-C autonomy boundaries in machine-verifiable runtime schemas.",
      stop: "Generating review alert fatigue through blanket manual sign-off queues on low-risk tasks.",
      monitor: "Zero unlogged exception cascades paired with full statutory provenance readiness.",
    },
    {
      code: "06",
      title: "Chief Technology & People Officers (CTO / CHRO)",
      audienceNote: "Technology Architecture & Human Capability",
      shift: `Jointly rewire technical substrates and talent ladders—pairing clean internal API contracts with Technical Fellow prestige parity and modern apprenticeship academies.`,
      start: "Audit manager-to-contributor spans and eliminate non-decision administrative reporting layers.",
      stop: "Forcing top system architects into reluctant middle-management roles to unlock compensation progression.",
      monitor: "Senior architect retention, internal capability liquidity, and platform API maturity.",
    },
  ];

  // 6 roles * 2 pages = 12 pages!
  return roles
    .map(
      (r) => `
  <section class="section page-break">
    ${pageHeader(`08.${r.code}A · C-Suite Role Playbook`, `${r.title}: Redefining Mandate &amp; Fiduciary Accountability`, `Primary focus integration: ${r.audienceNote} · ${report.title}`)}
    ${twoCol(
      `Transforming ${ctx.collectionTitle} fails predictably when executive role charters remain rooted in legacy expectations. Under ${report.title}, the ${r.title} undergoes an explicit mandate inversion: ${r.shift}`,
      `By focusing strictly on ${lens.controlMechanism} rather than manual firefighting, the ${r.title} eliminates local escalation noise and stabilizes systemic accountability across ${ctx.comparisonCols[2]}.`
    )}
    <div class="pillars-3 sans">
      <div class="pillar-card">
        <div class="pillar-num">START IMMEDIATELY</div>
        <div class="pillar-head">Constitutional Action</div>
        <div style="font-size:7.6pt;line-height:1.38;color:#354350;">${esc(r.start)}</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">STOP PERMANENTLY</div>
        <div class="pillar-head">Entropy Elimination</div>
        <div style="font-size:7.6pt;line-height:1.38;color:#354350;">${esc(r.stop)}</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">MONITOR CONTINUOUSLY</div>
        <div class="pillar-head">Fiduciary Telemetry</div>
        <div style="font-size:7.6pt;line-height:1.38;color:#354350;">${esc(r.monitor)}</div>
      </div>
    </div>
    <div class="exhibit-card" style="margin-top:8pt;">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Mandate Interface Contract · Role ${r.code}</div>
        <div class="exhibit-title">Decision Boundaries &amp; Peer Escalation Alignment</div>
      </div>
      <table class="sans">
        <thead>
          <tr>
            <th>Boundary Dimension</th>
            <th>Reserved Sovereign Authority</th>
            <th>Mandatory Cross-Suite Interface</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Allocation &amp; Resources</strong></td>
            <td>Re-index internal capacity inside ${esc(r.audienceNote)} without hierarchy wait.</td>
            <td>Verify budget envelope bounds quarterly with CFO &amp; CSO.</td>
          </tr>
          <tr>
            <td><strong>Risk &amp; Verification</strong></td>
            <td>Enforce pre-agreed guardrail bounds (${esc(ctx.recGates[Number(r.code) % 3])}).</td>
            <td>Escalate irreversible Tier-C events directly to Board Audit &amp; CRO.</td>
          </tr>
          <tr>
            <td><strong>Structural Sunset</strong></td>
            <td>Decommission non-decision committees inside scope immediately.</td>
            <td>Synchronize post-retirement metrics with CEO &amp; COO review packet.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="section page-break">
    ${pageHeader(`08.${r.code}B · ${r.title} First-100-Day Schedule`, `Sequencing Governance Decisions &amp; Cross-Suite Interfaces for Role ${r.code}`)}
    <table class="sans">
      <thead>
        <tr>
          <th>Execution Window</th>
          <th>Priority Deliverable</th>
          <th>Co-Signing Counterpart</th>
          <th>Completion Evidence</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Days 1–30</strong></td>
          <td>${esc(r.start)}</td>
          <td>CEO / Board Risk Committee</td>
          <td>Signed role charter published internally.</td>
        </tr>
        <tr>
          <td><strong>Days 31–60</strong></td>
          <td>Execute initial elimination of: ${esc(r.stop)}</td>
          <td>${esc(ctx.recOwners[Number(r.code) % 3])}</td>
          <td>Deprecated ritual / committee ledger logged.</td>
        </tr>
        <tr>
          <td><strong>Days 61–100</strong></td>
          <td>Operationalize dashboard tracking: ${esc(r.monitor)}</td>
          <td>CFO / Telemetry Platform Core</td>
          <td>Live monthly packet verified in ExCo audit.</td>
        </tr>
      </tbody>
    </table>
    <div class="zoom-box" style="margin-top:10pt;">
      <div class="zoom-kicker sans">Zoom-In · Cross-Suite Friction Prevention</div>
      <p style="margin:0;font-size:8.7pt;">Role ${r.code} coordinates seamlessly with peer officers via bilateral interface SLAs—never via recurring status-review committees.</p>
    </div>
  </section>`
    )
    .join("\n");
}

function buildRoadmapAndRaciPages(report: Report, ctx: MonographRenderContext, lens: CollectionLens): string {
  const waves = [
    {
      num: "I",
      horizon: ctx.recHorizons[0],
      owner: ctx.recOwners[0],
      gate: ctx.recGates[0],
      objective: "Constitutional Alignment, Coordination Baseline & High-Friction Purge",
      actions: [
        ctx.recommendations[0],
        "Inventory every cross-functional committee and suspend non-statutory consensus forums.",
        "Measure end-to-end transaction cycle latency and handoff count across core revenue engines.",
      ],
      safeguard: "Zero premature platform announcements prior to publishing bounded delegation charters.",
    },
    {
      num: "II",
      horizon: ctx.recHorizons[1],
      owner: ctx.recOwners[1],
      gate: ctx.recGates[1],
      objective: "Substrate Construction, Policy Wrappers & Ring-Fenced Pilot Scaling",
      actions: [
        ctx.recommendations[1],
        "Launch metered self-serve golden-path platform infrastructure serving initial sovereign pods.",
        "Run live deterministic circuit-breaker and exception escalation drills under audit supervision.",
      ],
      safeguard: "Enforce hard write caps and telemetry completeness before migrating mission-critical flows.",
    },
    {
      num: "III",
      horizon: ctx.recHorizons[2],
      owner: ctx.recOwners[2],
      gate: ctx.recGates[2],
      objective: "Enterprise Re-Anchoring, Legacy Tier Retirement & TMO Sunset",
      actions: [
        ctx.recommendations[2],
        "Re-index quarterly capital allocation directly to stream P&Ls and verified structural margin yield.",
        "Execute formal Transformation Office sunset treaty transferring permanent accountability to line units.",
      ],
      safeguard: "Audit post-sunset governance quarterly to block shadow bureaucracy re-growth.",
    },
  ];

  const raciDecisions = [
    ["Publish Constitutional Authority Charter", "CEO", "CSO / General Counsel", "BU Heads", "All Staff"],
    ["Classify Type-1 vs Type-2 Capital Gates", "Board Chair", "CFO / CSO", "COO", "Pod Leads"],
    ["Approve Internal Platform SLA Pricing", "COO", "Platform Architect", "CFO / Pods", "ExCo"],
    ["Enforce Runtime Policy-as-Code Wrappers", "CRO", "CTO / AI Security", "Legal", "Unit Leads"],
    ["Reallocate Quarterly Uncommitted Option Pool", "CFO", "CSO / Portfolio Comm", "CEOs / Pods", "Board"],
    ["Authorize Production Write Scope Expansion", "CRO", "Pod Principal", "CTO / Audit", "Ops"],
    ["Deprecate Legacy Steering Committees", "CEO", "COO / Org Design", "HR / BU Heads", "Enterprise"],
    ["Approve Dual-Track Fellow Compensation Parity", "CHRO", "CTO / CEO", "CFO", "Senior ICs"],
    ["Audit Net Margin Yield Post-Compute", "CFO", "FinOps / Stream Lead", "COO", "Board Audit"],
    ["Execute Bottom-Decile Legacy Line Sunset", "CEO", "CFO / BU Head", "Legal / HR", "All Staff"],
    ["Conduct Pre-Mortem Assumption Review", "CSO", "Red-Team Sponsor", "ExCo", "Board"],
    ["Trigger Jurisdictional Enclave Failover", "COO", "General Counsel / Infra", "CRO", "CEO"],
  ];

  return `
  <!-- PAGE 62: ROADMAP OVERVIEW & EXHIBIT 10 SWIMLANE SVG -->
  <section class="section page-break">
    ${pageHeader("09.1 · Phased Transition Sequencing (Translate)", ctx.page6ActionTitle)}
    <p style="font-size:9.2pt;">Simultaneous big-bang reorganization collapses under legacy operational gravity. Sequencing transition across three disciplined waves protects ongoing cash generation while re-anchoring governance around ${esc(report.title)}.</p>
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Exhibit 11 · Three-Wave Implementation Swimlane</div>
        <div class="exhibit-title">Gated Transition Sequencing · ${esc(report.title)}</div>
      </div>
      ${renderTransitionSwimlaneSvg(ctx.recOwners, ctx.recHorizons)}
      <div class="exhibit-source sans">Source: Rahmani-Roudès Insights Transformation Sequencing Architecture.</div>
    </div>
    <table class="sans" style="margin-top:6pt;">
      <thead>
        <tr>
          <th>Wave</th>
          <th>Target Mandate</th>
          <th>Primary Owner</th>
          <th>Horizon</th>
          <th>Mandatory Release Gate</th>
        </tr>
      </thead>
      <tbody>
        ${ctx.recommendations
          .map(
            (r, i) => `<tr>
              <td><strong>0${i + 1}</strong></td>
              <td>${esc(r)}</td>
              <td>${esc(ctx.recOwners[i])}</td>
              <td>${esc(ctx.recHorizons[i])}</td>
              <td><strong>${esc(ctx.recGates[i])}</strong></td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
  </section>

  <!-- PAGES 63-68: 2 PAGES PER TRANSITION WAVE (CHARTER + WORKSTREAMS) -->
  ${waves
    .map(
      (w) => `
  <section class="section page-break">
    ${pageHeader(`09.${w.num}A · Transition Wave ${w.num}`, `${w.objective} (${w.horizon})`, `Named Owner: ${w.owner} · Verification Gate: ${w.gate}`)}
    ${twoCol(
      `Wave ${w.num} prevents transformation overload by narrowing organizational focus cleanly onto ${w.objective.toLowerCase()}. Rather than scattering partial initiatives across twenty departments, executive governance binds ${w.owner} to verifiable completion before advancing.`,
      `Critical anti-entropy guardrail during Wave ${w.num}: ${w.safeguard} Preserving this boundary ensures momentum around ${report.title} converts directly into structural capability without triggering operational disruption.`
    )}
    <div class="callout">
      <div class="callout-title sans">Wave ${w.num} Release Gate Verification · ${esc(w.gate)}</div>
      <p style="margin:0;font-size:8.7pt;">Capital tranche release into subsequent waves remains locked until <strong>${esc(w.owner)}</strong> demonstrates verifiable audit proof satisfying <em>${esc(w.gate)}</em>.</p>
    </div>
  </section>

  <section class="section page-break">
    ${pageHeader(`09.${w.num}B · Wave ${w.num} Workstream Execution`, `Concrete Deliverables &amp; Exit Criteria Governing ${w.horizon}`)}
    <table class="sans">
      <thead>
        <tr>
          <th>Workstream</th>
          <th>Concrete Action Mandate</th>
          <th>Accountable Lead</th>
          <th>Auditable Exit Artifact</th>
        </tr>
      </thead>
      <tbody>
        ${w.actions
          .map(
            (act, aIdx) => `<tr>
              <td><strong>WS-${w.num}.${aIdx + 1}</strong></td>
              <td>${esc(act)}</td>
              <td>${esc(w.owner)}</td>
              <td>Verified compliance inside ExCo Packet (${esc(w.gate)})</td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
    <div class="zoom-box" style="margin-top:10pt;">
      <div class="zoom-kicker sans">Zoom-In · Anti-Regression Safeguard</div>
      <p style="margin:0;font-size:8.7pt;">${esc(w.safeguard)} Instrumentation captures ${esc(lens.telemetryAnchor)} throughout execution.</p>
    </div>
  </section>`
    )
    .join("\n")}

  <!-- PAGES 69-71: INSTITUTIONAL RACI SCHEDULE & CADENCE -->
  <section class="section page-break">
    ${pageHeader("09.5 · Institutional RACI Schedule (Part 1 of 2)", `Explicit Single-Point Accountability Eliminates Ambiguity Across Core Governance Choices`)}
    <table class="sans">
      <thead>
        <tr>
          <th>Governance Decision</th>
          <th>A · Accountable</th>
          <th>R · Responsible</th>
          <th>C · Consulted</th>
          <th>I · Informed</th>
        </tr>
      </thead>
      <tbody>
        ${raciDecisions
          .slice(0, 6)
          .map(
            (row) => `<tr>
              <td><strong>${esc(row[0])}</strong></td>
              <td style="color:#9E1B1B;font-weight:bold;">${esc(row[1])}</td>
              <td>${esc(row[2])}</td>
              <td>${esc(row[3])}</td>
              <td>${esc(row[4])}</td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
  </section>

  <section class="section page-break">
    ${pageHeader("09.6 · Institutional RACI Schedule (Part 2 of 2)", `Binding Runtime Operations, Sunsets, and Contingency Triggers to Named Principals`)}
    <table class="sans">
      <thead>
        <tr>
          <th>Governance Decision</th>
          <th>A · Accountable</th>
          <th>R · Responsible</th>
          <th>C · Consulted</th>
          <th>I · Informed</th>
        </tr>
      </thead>
      <tbody>
        ${raciDecisions
          .slice(6, 12)
          .map(
            (row) => `<tr>
              <td><strong>${esc(row[0])}</strong></td>
              <td style="color:#9E1B1B;font-weight:bold;">${esc(row[1])}</td>
              <td>${esc(row[2])}</td>
              <td>${esc(row[3])}</td>
              <td>${esc(row[4])}</td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
  </section>

  <section class="section page-break">
    ${pageHeader("09.7 · Unified Operating Cadence Calendar", `Replacing Unstructured Status Meetings With Synchronized Governance Rhythms`)}
    <table class="sans">
      <thead>
        <tr>
          <th>Governance Rhythm</th>
          <th>Primary Purpose</th>
          <th>Mandatory Input Packet</th>
          <th>Explicit Output Decision</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Weekly Pod Telemetry</strong></td>
          <td>Track automated SLAs, latency drift &amp; exception rates.</td>
          <td>Zero slides; live dashboard extract only.</td>
          <td>Boundary patch or pause trigger invocation.</td>
        </tr>
        <tr>
          <td><strong>Monthly Stream Operations</strong></td>
          <td>Audit cross-platform SLA breaches &amp; coordination drag.</td>
          <td>Interface breach log + net margin telemetry.</td>
          <td>Contract updates or bottleneck retirement.</td>
        </tr>
        <tr>
          <td><strong>Quarterly Capital Option Gate</strong></td>
          <td>Reallocate uncommitted option capital &amp; review triggers.</td>
          <td>Assumption falsification &amp; pre-mortem updates.</td>
          <td>Tranche scale, hold, or sunset execution.</td>
        </tr>
        <tr>
          <td><strong>Annual Constitutional Audit</strong></td>
          <td>Prune accumulated committees &amp; renew reserved powers.</td>
          <td>Full entropy scan &amp; Talent Fellow retention audit.</td>
          <td>Re-ratified Enterprise Authority Charter.</td>
        </tr>
      </tbody>
    </table>
  </section>`;
}

function buildAppendixPages(report: Report, ctx: MonographRenderContext, lens: CollectionLens): string {
  const diagnostics = [
    ["01", "Can every C-suite executive state which strategic commitments require board approval versus local pod autonomy?", "Governance"],
    ["02", "Are internal shared-service teams benchmarked cleanly against external API or cost alternatives?", "Governance"],
    ["03", "Have all redundant cross-departmental alignment committees been retired or time-boxed?", "Governance"],
    ["04", "Does every cross-unit production interface run on versioned written SLAs rather than informal favors?", "Governance"],
    ["05", "Can a senior specialist reach top executive pay tiers without aggregating direct reports?", "Governance"],
    ["06", "Do project investment memos require independent written counter-theses prior to funding?", "Governance"],
    ["07", "Are compute, verification, and rework costs attributed directly into stream contribution margins?", "Economics"],
    ["08", "Is at least 15% of transformation capital held uncommitted for quarterly option reallocation?", "Economics"],
    ["09", "Do lagging legacy lines carry explicit quantitative sunset triggers?", "Economics"],
    ["10", "Has end-to-end decision wait-time been baselined before allocating software tooling budgets?", "Economics"],
    ["11", "Do automated workflows fail safely through deterministic state locks outside model reasoning?", "Telemetry"],
    ["12", "Is every autonomous external API mutation hashed with prompt, policy version, and human principal?", "Telemetry"],
    ["13", "Can sovereign data and inference planes fail over regionally without core product code forks?", "Telemetry"],
    ["14", "Are confidence drift and exception spike alerts routed to named principals under < 48h SLAs?", "Telemetry"],
    ["15", "Do junior cohorts train via structured simulation & senior audit despite routine task automation?", "Capability"],
    ["16", "Can pods access compliant infrastructure via self-serve pipelines without manual ticket queues?", "Capability"],
  ];

  const glossary = [
    ["Bounded Delegation", "Granting operational units rapid local execution autonomy strictly inside hard quantitative and statutory boundaries."],
    ["Coordination Tax", "Cumulative margin and time leakage spent synchronizing silos, status reviews, and multi-tier reconciliations."],
    ["Deterministic Wrapper", "Non-probabilistic software validation layer enforcing schemas, caps, and permissions outside AI inference."],
    ["Dual-Track Parity", "Compensatory career equality between Principal Technical Fellows and VP General Management tracks."],
    ["Interface Contract (SLA)", "Explicit service-level specification governing inputs, latency, and versioning between platforms and pods."],
    ["Operating Entropy", "Gradual drift back toward duplicated committees, defensive headcount bloat, and hidden bottlenecks."],
    ["Polycentric Federation", "Institutional model pairing minimal constitutional invariants with multiple autonomous sovereign business centers."],
    ["Pre-Mortem Wargame", "Structured dissent exercise assuming failure 24 months ahead to isolate unpriced execution vulnerabilities."],
    ["SCQA Framing", "Executive synthesis grammar moving strictly from Situation, Complication, Question, to decisive Answer."],
    ["Type-1 vs Type-2 Bet", "Distinction between high-cost irreversible strategic commitments and fast-reversible operational experiments."],
  ];

  return `
  <!-- PAGES 72-73: BOARD READINESS SCORECARD -->
  <section class="section page-break">
    ${pageHeader("10.1 · Board Readiness Diagnostic Scorecard (Part 1 of 2)", `Eight-Point Constitutional &amp; Economic Readiness Audit for ${report.title}`)}
    <p style="font-size:9pt;">Score each structural capability truthfully during Executive Committee self-audit (<strong>0 = Absent · 1 = Partial Pilot · 2 = Institutionally Enforced</strong>):</p>
    <table class="sans">
      <thead>
        <tr>
          <th style="width:7%;">ID</th>
          <th>Diagnostic Audit Criterion</th>
          <th style="width:16%;">Domain</th>
          <th style="width:14%;">Score (0–2)</th>
        </tr>
      </thead>
      <tbody>
        ${diagnostics
          .slice(0, 8)
          .map(
            (d) => `<tr>
              <td><strong>${d[0]}</strong></td>
              <td>${esc(d[1])}</td>
              <td>${d[2]}</td>
              <td>[ &nbsp; ] / 2</td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
  </section>

  <section class="section page-break">
    ${pageHeader("10.2 · Board Readiness Diagnostic Scorecard (Part 2 of 2)", `Eight-Point Telemetry &amp; Capability Readiness Audit + Scoring Interpretation`)}
    <table class="sans">
      <thead>
        <tr>
          <th style="width:7%;">ID</th>
          <th>Diagnostic Audit Criterion</th>
          <th style="width:16%;">Domain</th>
          <th style="width:14%;">Score (0–2)</th>
        </tr>
      </thead>
      <tbody>
        ${diagnostics
          .slice(8, 16)
          .map(
            (d) => `<tr>
              <td><strong>${d[0]}</strong></td>
              <td>${esc(d[1])}</td>
              <td>${d[2]}</td>
              <td>[ &nbsp; ] / 2</td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
    <div class="pillars-3 sans" style="margin-top:8pt;">
      <div class="pillar-card">
        <div class="pillar-num">0–12 POINTS</div>
        <div class="pillar-head">Fragile Legacy Posture</div>
        <div style="font-size:7.4pt;color:#354350;">Halt autonomous scaling; prioritize Wave I Constitutional Charters first.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">13–23 POINTS</div>
        <div class="pillar-head">Transitional Hybrid</div>
        <div style="font-size:7.4pt;color:#354350;">Retire dual-reporting committees and deploy Wave II self-serve telemetry.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">24–32 POINTS</div>
        <div class="pillar-head">Coherent Frontier</div>
        <div style="font-size:7.4pt;color:#354350;">Execute Wave III continuous capital recycling and expand market separation.</div>
      </div>
    </div>
  </section>

  <!-- PAGES 74-75: TEMPLATE WORKBOOKS -->
  <section class="section page-break">
    ${pageHeader("10.3 · Workbook: Initiative Charter &amp; Capital Memo Blueprint", `Standardized Two-Page Governance Template Ready for Executive Committee Circulation`)}
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Field Template A · Strategic Initiative Charter</div>
        <div class="exhibit-title">Decision Boundaries, Invalidation Triggers &amp; Single-Owner Sign-Off</div>
      </div>
      <table class="sans">
        <tbody>
          <tr><td style="width:28%;"><strong>Initiative Title &amp; Collection</strong></td><td>${esc(report.title)} Implementation Track · ${esc(ctx.collectionTitle)}</td></tr>
          <tr><td><strong>Classification (Type-1 / Type-2)</strong></td><td>[ &nbsp; ] Type-1 Irreversible Board Gate &nbsp;&nbsp;&nbsp; [ &nbsp; ] Type-2 Reversible Pod Probe</td></tr>
          <tr><td><strong>Named Single Principal</strong></td><td>Title: ________________________ &nbsp;&nbsp; Accountability Term: ________________</td></tr>
          <tr><td><strong>Boundary Caps (Spend / Scope)</strong></td><td>Max Quarterly Exposure: €__________ &nbsp;&nbsp; Max Autonomous Action Tier: ________</td></tr>
          <tr><td><strong>Mandatory Telemetry Anchor</strong></td><td>Tracked via live metric: ${esc(lens.telemetryAnchor)}</td></tr>
          <tr><td><strong>Pre-Committed Exit Trigger</strong></td><td>Automatic pause / unwind if: ________________________________________</td></tr>
          <tr><td><strong>Written Counter-Thesis Author</strong></td><td>Named Red-Team Reviewer: ___________________________________________</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="section page-break">
    ${pageHeader("10.4 · Workbook: Exception Escalation &amp; Audit Specification", `Runtime Boundary Charter Separating Autonomous Execution From Human Sign-Off`)}
    <div class="exhibit-card">
      <div class="exhibit-header sans">
        <div class="exhibit-id">Field Template B · Runtime Exception Charter</div>
        <div class="exhibit-title">Mandatory Telemetry &amp; Escalation Threshold Table</div>
      </div>
      <table class="sans">
        <thead>
          <tr>
            <th>Workflow Tier</th>
            <th>Permitted Action Scope</th>
            <th>Validation Layer</th>
            <th>Escalation SLA</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Tier A · Read &amp; Synthesize</strong></td>
            <td>Internal retrieval, structuring &amp; draft briefing generation.</td>
            <td>Automated citation &amp; schema check.</td>
            <td>Zero blocking gate; async audit log.</td>
          </tr>
          <tr>
            <td><strong>Tier B · Bounded Mutation</strong></td>
            <td>Reversible record updates within pre-funded budget ceilings.</td>
            <td>Deterministic state-lock &amp; exposure validator.</td>
            <td>Auto-alert exception above variance cap.</td>
          </tr>
          <tr>
            <td><strong>Tier C · Fiduciary Irreversible</strong></td>
            <td>External contractual, capital, statutory, or customer settlement actions.</td>
            <td>Dual deterministic rule + named human sign-off.</td>
            <td>Mandatory named principal ratification &lt; 24h.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="callout" style="margin-top:8pt;">
      <div class="callout-title sans">Deployment Verification Check</div>
      <p style="margin:0;font-size:8.6pt;">No workflow inside <strong>${esc(report.title)}</strong> may advance from Tier A into Tier B or C without verified immutable ledger retention.</p>
    </div>
  </section>

  <!-- PAGES 76-77: INSTITUTIONAL GLOSSARY -->
  <section class="section page-break">
    ${pageHeader("10.5 · Institutional Lexicon &amp; Conceptual Definitions (Part 1 of 2)", `Core Structural Vocabulary Standardized Across Rahmani-Roudès Insights`)}
    <table class="sans">
      <thead>
        <tr>
          <th style="width:28%;">Analytical Concept</th>
          <th>Institutional Definition &amp; Governance Meaning</th>
        </tr>
      </thead>
      <tbody>
        ${glossary
          .slice(0, 5)
          .map(
            (g) => `<tr>
              <td><strong>${esc(g[0])}</strong></td>
              <td>${esc(g[1])}</td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
  </section>

  <section class="section page-break">
    ${pageHeader("10.6 · Institutional Lexicon &amp; Conceptual Definitions (Part 2 of 2)", `Standardized Analytical Terms Applied to ${report.topics.join(" · ")}`)}
    <table class="sans">
      <thead>
        <tr>
          <th style="width:28%;">Analytical Concept</th>
          <th>Institutional Definition &amp; Governance Meaning</th>
        </tr>
      </thead>
      <tbody>
        ${glossary
          .slice(5, 10)
          .map(
            (g) => `<tr>
              <td><strong>${esc(g[0])}</strong></td>
              <td>${esc(g[1])}</td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
  </section>

  <!-- PAGES 78-80: TOPIC INDEX, BOARD QUICK-REF & COLOPHON -->
  <section class="section page-break">
    ${pageHeader("10.7 · Cross-Collection Topic Index &amp; Analytical Scope", `Locating Decision Modules Across All Eleven Monograph Chapters`)}
    <table class="sans">
      <thead>
        <tr>
          <th>Monograph Module</th>
          <th>RRI Framework Stage</th>
          <th>Executive Question Resolved</th>
          <th>Primary Reader Persona</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Sec 01–03</strong></td><td>Overview · SCQA &amp; Benchmark</td><td>Core paradox, Exhibit 1 topology &amp; Exhibit 2 matrix</td><td>Full Executive Committee</td></tr>
        <tr><td><strong>Sec 04</strong></td><td>Scan · Macro &amp; Regulatory Forces</td><td>External inflection dynamics &amp; leading entropy signals</td><td>CSO / Foresight Lead</td></tr>
        <tr><td><strong>Sec 05</strong></td><td>Analyze · Strategic Questions</td><td>Deep causal anatomy, trade-offs &amp; failure safeguards</td><td>${esc(report.targetAudience[0] || "C-Suite")}</td></tr>
        <tr><td><strong>Sec 06</strong></td><td>Decode · Operating Topologies</td><td>Control-plane blueprint, SLA contracts &amp; overhead curve</td><td>COO / Org Architects</td></tr>
        <tr><td><strong>Sec 07</strong></td><td>Decode · Unit Economics &amp; Maturity</td><td>Friction equations, value bridge &amp; 5-stage maturity ladder</td><td>CFO / Capital Comm</td></tr>
        <tr><td><strong>Sec 08</strong></td><td>Anticipate · Multi-Horizon Scenarios</td><td>60-month stress tests, pre-mortems &amp; exit ledgers</td><td>Board / Strategy</td></tr>
        <tr><td><strong>Sec 09–11</strong></td><td>Translate · Playbooks &amp; Governance</td><td>Role briefs, 3-wave roadmap, RACI &amp; readiness audit</td><td>CRO / CTO / CHRO / BU Leads</td></tr>
      </tbody>
    </table>
  </section>

  <section class="section page-break">
    ${pageHeader("10.8 · Boardroom Synthesis · One-Page Mandate Summary", `Immediate Fiduciary Priorities &amp; Verification Telemetry for ${report.title}`)}
    <div class="pull-quote">“${esc(ctx.recommendations[0])}”</div>
    <div class="pillars-3 sans">
      ${ctx.recommendations
        .slice(0, 3)
        .map(
          (rec, idx) => `<div class="pillar-card">
            <div class="pillar-num">MANDATE 0${idx + 1} · ${esc(ctx.recHorizons[idx])}</div>
            <div class="pillar-head">${esc(ctx.recOwners[idx])}</div>
            <div style="font-size:7.5pt;line-height:1.36;color:#354350;">${esc(rec)}<br/><strong style="color:#9E1B1B;">Gate:</strong> ${esc(ctx.recGates[idx])}</div>
          </div>`
        )
        .join("")}
    </div>
    <div class="zoom-box" style="margin-top:8pt;">
      <div class="zoom-kicker sans">Fiduciary Telemetry Anchor Summary</div>
      <p style="margin:0;font-size:8.7pt;">Monitor <strong>${esc(lens.telemetryAnchor)}</strong> strictly across monthly stream operations reviews and quarterly capital option gates.</p>
    </div>
  </section>

  <section class="section page-break">
    ${pageHeader("11 · Institutional Provenance, Integrity Standard & Licensing", `Colophon & Publication Governance for ${report.title}`)}
    ${twoCol(
      `Every monograph issued by Rahmani-Roudès Insights is engineered strictly as an independent structural research artifact under our five-stage RRI Research Framework (Scan, Analyze, Decode, Anticipate, Translate). In keeping with absolute intellectual honesty, all exhibits, causal loops, cost curves, and maturity rubrics represent theoretical and structural analytical models rather than fabricated empirical company statistics or invented survey numbers.`,
      `Licensed exclusively for internal executive and institutional governance use by the purchasing subscriber or corporate license holder. Redistribution, resale, or external commercial publication without written authorization from Rahmani-Roudès Insights is strictly prohibited.`
    )}
    <div class="pillars-3 sans" style="margin-top:8pt;">
      <div class="pillar-card">
        <div class="pillar-num">METHODOLOGICAL RIGOR</div>
        <div class="pillar-head">Zero Fabricated Statistics</div>
        <div style="font-size:7.4pt;line-height:1.36;color:#354350;">All curves and comparative topologies model verifiable structural mechanics rather than invented survey claims.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">COMMERCIAL INDEPENDENCE</div>
        <div class="pillar-head">Zero Advisory Conflict</div>
        <div style="font-size:7.4pt;line-height:1.36;color:#354350;">Published under a Service-as-Software mandate free from vendor sponsorship or consulting upsells.</div>
      </div>
      <div class="pillar-card">
        <div class="pillar-num">INSTITUTIONAL USAGE</div>
        <div class="pillar-head">Authorized Internal Seat</div>
        <div style="font-size:7.4pt;line-height:1.36;color:#354350;">Approved for executive committee briefings, board offsites, and enterprise internal architecture workshops.</div>
      </div>
    </div>
    <div class="callout" style="margin-top:10pt;">
      <div class="callout-title sans">Publication Attribution &amp; Edition Record</div>
      <p style="margin:0;font-size:8.9pt;">
        <strong>Title:</strong> ${esc(report.title)}<br/>
        <strong>Subtitle:</strong> ${esc(report.subtitle)}<br/>
        <strong>Collection:</strong> ${esc(ctx.collectionTitle)}<br/>
        <strong>Publisher:</strong> Jérôme M. Rahmani-Roudès · Rahmani-Roudès Insights (${esc(BRAND.positioning)})<br/>
        <strong>Publication Cycle:</strong> ${esc(report.publishedAt || "2026 Edition")} · Full Commercial Monograph
      </p>
    </div>
    <div class="zoom-box" style="margin-top:10pt;">
      <div class="zoom-kicker sans">Standard Citation Format</div>
      <p style="margin:0;font-size:8.5pt;">Rahmani-Roudès, J. M. (${esc((report.publishedAt || "2026").slice(0, 4))}). <em>${esc(report.title)}: ${esc(report.subtitle)}</em>. Rahmani-Roudès Insights, Collection ${esc(ctx.collectionTitle)}.</p>
    </div>
  </section>`;
}

export function renderFullMonographChapters(
  report: Report,
  collection: Collection | null,
  ctx: MonographRenderContext
): string {
  const lens = getLens(collection?.slug || report.collectionSlug);

  return [
    buildScanChapterPages(report, ctx, lens),
    buildQuestionsDeepDivePages(report, ctx, lens),
    buildArchetypesChapterPages(report, ctx, lens),
    buildEconomicsAndMaturityPages(report, ctx, lens),
    buildForesightChapterPages(report, ctx, lens),
    buildRolePlaybooksPages(report, ctx, lens),
    buildRoadmapAndRaciPages(report, ctx, lens),
    buildAppendixPages(report, ctx, lens),
  ].join("\n");
}
