import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, RRI_FRAMEWORK_STAGES } from "@/lib/data/seed";
import { getEditorialPage } from "@/lib/db/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "RRI Research Framework · Methodology",
  description:
    "Discover the five-stage RRI Research Framework (Scan, Analyze, Decode, Anticipate, Translate) powering Rahmani-Roudès Insights.",
};

export default function MethodologyPage() {
  const page = getEditorialPage("methodology");

  return (
    <div className="rri-wrap py-12">
      <div className="max-w-3xl mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
          Proprietary Methodology
        </p>
        <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A] mt-2">
          {page?.title || BRAND.frameworkName}
        </h1>
        <p className="text-lg text-[#30343B] mt-3 leading-relaxed">
          {page?.subtitle}
        </p>
        {page?.bodyMarkdown && (
          <div className="mt-5 text-sm sm:text-base text-[#30343B] whitespace-pre-line leading-relaxed">
            {page.bodyMarkdown}
          </div>
        )}
      </div>

      <div className="space-y-4 mb-14">
        {RRI_FRAMEWORK_STAGES.map((stage) => (
          <div
            key={stage.code}
            className="border border-[#DCD6CA] bg-white p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center rri-editorial-card"
          >
            <div className="md:col-span-3">
              <span className="text-xs font-bold tracking-[0.16em] text-[#657B8D]">
                STAGE {stage.code}
              </span>
              <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] mt-1">
                {stage.step} <span className="text-[#9E1B1B] font-normal">· {stage.verb}</span>
              </h2>
            </div>
            <p className="md:col-span-9 text-sm sm:text-base text-[#30343B] leading-relaxed">
              {stage.description}
            </p>
          </div>
        ))}
      </div>

      <section className="bg-[#F6F4EE] border border-[#DCD6CA] p-7">
        <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] mb-4">
          11-Section Institutional Report Architecture
        </h2>
        <p className="text-sm text-[#30343B] mb-5">
          Every full publication follows a uniform 11-section blueprint (25–50 pages standard, 50–80
          pages for Executive dossiers):
        </p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-sm text-[#14253A] font-medium">
          <li>01. Cover Page</li>
          <li>02. Executive Summary</li>
          <li>03. Context &amp; Strategic Signals</li>
          <li>04. Research &amp; Evidence</li>
          <li>05. Emerging Organizational Models</li>
          <li>06. Corporate Case Studies</li>
          <li>07. Comparative Analysis</li>
          <li>08. Strategic Implications</li>
          <li>09. Scenarios &amp; Foresight</li>
          <li>10. Recommendations</li>
          <li>11. Sources &amp; References</li>
        </ol>
        <div className="mt-6">
          <Link href="/library" className="rri-btn-primary">
            Explore Publications
          </Link>
        </div>
      </section>
    </div>
  );
}
