import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/lib/data/seed";
import { getEditorialPage } from "@/lib/db/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Rahmani-Roudès Insights",
  description: BRAND.positioning,
};

export default function AboutPage() {
  const page = getEditorialPage("about");

  return (
    <div className="rri-wrap py-12 max-w-4xl">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
        Institutional Profile
      </p>
      <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A] mt-2">
        {page?.title || `About ${BRAND.name}`}
      </h1>
      <p className="text-lg text-[#657B8D] mt-2">{page?.subtitle || BRAND.positioning}</p>

      <hr className="rri-hair my-8" />

      <div className="space-y-5 text-base text-[#30343B] leading-relaxed whitespace-pre-line">
        {page?.bodyMarkdown}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        <div className="border border-[#DCD6CA] p-6 bg-white">
          <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-2">
            What We Publish
          </h2>
          <p className="text-sm text-[#30343B] leading-relaxed">
            Analytical, comparative, and prospective studies across organization design, AI-native
            companies, distributed leadership, corporate transformation, and operating model
            benchmarks.
          </p>
        </div>
        <div className="border border-[#DCD6CA] p-6 bg-[#F6F4EE]">
          <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-2">
            Our Operating Model
          </h2>
          <p className="text-sm text-[#30343B] leading-relaxed">
            <strong>{BRAND.principle}</strong> Everything is standardized for instant self-serve
            digital access—no consulting engagements, no custom research retainers, and no manual
            fulfillment.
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
      </div>
    </div>
  );
}
