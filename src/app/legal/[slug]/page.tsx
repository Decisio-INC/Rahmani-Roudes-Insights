import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLegalDoc, LEGAL_DOCS } from "@/lib/data/legal";

export async function generateStaticParams() {
  return LEGAL_DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) return { title: "Legal Document Not Found" };
  return {
    title: doc.title,
    description: doc.summary,
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) notFound();

  return (
    <div className="rri-wrap py-12 max-w-4xl">
      <div className="flex flex-wrap gap-2 mb-8 border-b border-[#DCD6CA] pb-4 text-xs">
        {LEGAL_DOCS.map((item) => (
          <Link
            key={item.slug}
            href={`/legal/${item.slug}`}
            className={`px-3 py-1.5 border no-underline font-medium ${
              item.slug === doc.slug
                ? "bg-[#14253A] text-white border-[#14253A]"
                : "bg-white text-[#30343B] border-[#DCD6CA] hover:bg-[#F6F4EE]"
            }`}
          >
            {item.title}
          </Link>
        ))}
      </div>

      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
        Legal &amp; Governance
      </p>
      <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A] mt-2">
        {doc.title}
      </h1>
      <p className="text-base text-[#657B8D] mt-2">{doc.summary}</p>

      <hr className="rri-hair my-8" />

      <div className="space-y-7">
        {doc.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-2">
              {section.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#30343B] leading-relaxed">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
