import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/data/seed";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Jérôme M. Rahmani-Roudès & the Institute",
  description:
    "Founder's letter and institutional mandate of Rahmani-Roudès Insights, independent strategic research on operating models, agentic governance, and executive foresight.",
};

export default function AboutPage() {
  return (
    <div className="rri-wrap py-12 sm:py-16 max-w-5xl">
      <div className="max-w-3xl mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="inline-block w-8 h-[2px] bg-[#9E1B1B]" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E1B1B]">
            Founder&rsquo;s Note &amp; Institutional Mandate
          </p>
        </div>
        <h1 className="font-serif-rri text-3xl sm:text-[42px] font-bold text-[#14253A] leading-[1.12]">
          Built for Leaders Confronting Structural Discontinuity
        </h1>
        <p className="font-editorial-body text-lg sm:text-xl text-[#475868] italic mt-3">
          {BRAND.positioning}
        </p>
      </div>

      <hr className="rri-hair mb-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Executive Portrait Column */}
        <aside className="lg:col-span-4 space-y-4">
          <figure className="border border-[#D4CEC2] bg-[#FCFBF8] p-3 shadow-[0_18px_38px_rgba(20,37,58,0.08)]">
            <Image
              src="/images/jerome-rahmani-roudes.jpg"
              alt="Portrait of Jérôme M. Rahmani-Roudès, Founder & Managing Editor"
              width={640}
              height={640}
              priority
              className="w-full h-auto block object-cover aspect-square"
            />
            <figcaption className="pt-3.5 pb-1 border-t border-[#EAE5DA] mt-3">
              <p className="font-serif-rri text-base font-bold text-[#14253A]">
                Jérôme M. Rahmani-Roudès
              </p>
              <p className="text-xs uppercase tracking-[0.12em] text-[#9E1B1B] font-semibold mt-1">
                Founder &amp; Managing Editor
              </p>
              <p className="text-xs text-[#657B8D] mt-1">
                Rahmani-Roudès Insights · Paris &amp; International
              </p>
            </figcaption>
          </figure>

          <div className="border border-[#DCD6CA] bg-[#F6F4EE] p-5 text-xs text-[#30343B] leading-relaxed">
            <p className="font-bold uppercase tracking-[0.12em] text-[#14253A] mb-2">
              Editorial Independence
            </p>
            <p>
              Every publication is financed exclusively by reader and institutional subscriptions, free
              from software-vendor sponsorships, paid placements, or advisory upsell agendas.
            </p>
          </div>
        </aside>

        {/* Signed First-Person Manifesto */}
        <article className="lg:col-span-8 space-y-6 text-base text-[#30343B] leading-[1.78]">
          <p className="font-editorial-body text-lg sm:text-[19px] text-[#14253A] leading-relaxed">
            Organizations rarely fail because leaders lack information. They stall when operating
            models, decision rights, and accountability architectures silently diverge from the
            velocity of the markets they serve.
          </p>

          <p>
            Today&rsquo;s executive committees are navigating three compounding discontinuities at
            once: the transition toward AI-native workflows and bounded agentic delegation, the
            erosion of multi-tier coordination hierarchies, and compressed capital-reallocation
            cycles that punish slow institutional adaptation. Yet decision-makers remain caught
            between two flawed alternatives: ephemeral headline commentary devoid of causal mechanics,
            or protracted six-figure advisory mandates whose findings arrive after competitive
            windows have already shifted.
          </p>

          <p>
            I founded <strong className="text-[#14253A]">Rahmani-Roudès Insights</strong> to establish
            a third discipline: independent, board-grade organizational intelligence engineered for
            immediate strategic utility. Each monograph strips away industry rhetoric to isolate
            structural cause and effect: diagnosing operating-model entropy, decision latency,
            polycentric governance trade-offs, and asymmetric capability economics across
            24-to-60-month foresight horizons.
          </p>

          <p>
            Every publication follows our standardized five-stage{" "}
            <strong className="text-[#14253A]">RRI Research Framework</strong> (Scan, Analyze,
            Decode, Anticipate, Translate) and our uniform 11-section monograph architecture. We
            never invent client statistics or mask hypotheses as settled empirical findings. Our sole
            mandate is to equip Chief Strategy Officers, Chief Operating Officers, CHROs, founders,
            and board directors with the structural foresight required to govern resilient,
            high-velocity institutions.
          </p>

          {/* Handwritten Signature Block */}
          <div className="pt-6 mt-8 border-t border-[#DCD6CA]">
            <div className="inline-block bg-white py-1">
              <Image
                src="/images/signature-jerome-rahmani-roudes.png"
                alt="Handwritten signature of Jérôme M. Rahmani-Roudès"
                width={360}
                height={140}
                className="h-24 sm:h-28 w-auto block mix-blend-multiply contrast-150 brightness-110"
              />
            </div>
            <p className="font-serif-rri text-lg font-bold text-[#14253A] mt-3">
              Jérôme M. Rahmani-Roudès
            </p>
            <p className="text-xs uppercase tracking-[0.14em] text-[#657B8D] mt-0.5">
              Founder &amp; Managing Editor · Rahmani-Roudès Insights
            </p>
          </div>
        </article>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
        <div className="border border-[#DCD6CA] p-6 bg-white rri-editorial-card">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9E1B1B] mb-2">
            Core Research Scope
          </p>
          <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-2">
            Six Prospective Intelligence Pillars
          </h2>
          <p className="text-sm text-[#30343B] leading-relaxed">
            Comparative, causal studies spanning Organization Design, AI-Native Organizations, Future
            of Leadership, Strategic Foresight, Organizational Transformation, and Organization
            Intelligence.
          </p>
        </div>

        <div className="border border-[#DCD6CA] p-6 bg-[#F6F4EE] rri-editorial-card">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9E1B1B] mb-2">
            Institutional Rigor
          </p>
          <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-2">
            Transparent Method &amp; Direct Licensing
          </h2>
          <p className="text-sm text-[#30343B] leading-relaxed">
            Instantaneous PDF monograph delivery, automated corporate seat governance for executive
            teams, and explicit analytical separation between structural models and verified primary
            disclosures.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/library" className="rri-btn-primary">
          Browse Research Library
        </Link>
        <Link href="/methodology" className="rri-btn-outline">
          Read RRI Research Framework
        </Link>
        <Link href="/membership" className="rri-btn-outline">
          View Licensing &amp; Plans
        </Link>
      </div>
    </div>
  );
}
