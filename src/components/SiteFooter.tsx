import Link from "next/link";
import { BRAND, INITIAL_COLLECTIONS } from "@/lib/data/seed";
import { BrandLockup } from "@/components/BrandMark";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#475868] bg-[#EAEEF2] text-[#354350] mt-20">
      <div className="rri-wrap py-14 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
        <div className="md:col-span-5 space-y-4">
          <div className="space-y-2.5">
            <Link href="/" className="inline-flex items-center no-underline">
              <BrandLockup size="md" variant="dark" />
            </Link>
            <p className="text-xs font-medium tracking-wide text-[#546677]">
              {BRAND.positioning}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-[#354350] max-w-md">
            {BRAND.tagline} Independent strategic research monographs engineered for executives,
            strategy committees, and organizational architects.
          </p>
          <p className="text-xs text-[#546677]">
            Operated from France · International Digital Research Institute
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-xs font-sans font-bold uppercase tracking-[0.14em] text-[#475868] mb-4">
            Research Collections
          </h2>
          <ul className="space-y-0.5 md:space-y-2.5 text-sm">
            {INITIAL_COLLECTIONS.map((col) => (
              <li key={col.slug}>
                <Link
                  href={`/collections/${col.slug}`}
                  className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B] no-underline"
                >
                  {col.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xs font-sans font-bold uppercase tracking-[0.14em] text-[#475868] mb-4">
            Platform
          </h2>
          <ul className="space-y-0.5 md:space-y-2.5 text-sm">
            <li>
              <Link href="/library" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                Research Library
              </Link>
            </li>
            <li>
              <Link href="/membership" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                Offers &amp; Pricing
              </Link>
            </li>
            <li>
              <Link href="/methodology" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                RRI Framework
              </Link>
            </li>
            <li>
              <Link href="/about" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                About the Institute
              </Link>
            </li>
            <li>
              <Link href="/account" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                Customer Account
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xs font-sans font-bold uppercase tracking-[0.14em] text-[#475868] mb-4">
            Legal &amp; Governance
          </h2>
          <ul className="space-y-0.5 md:space-y-2.5 text-sm">
            <li>
              <Link href="/legal/terms" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link href="/legal/privacy" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/legal/cookies" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                Cookie Policy
              </Link>
            </li>
            <li>
              <Link href="/legal/refund" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                Refund Policy
              </Link>
            </li>
            <li>
              <Link href="/legal/license" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                License Terms
              </Link>
            </li>
            <li>
              <Link href="/legal/notice" className="inline-flex items-center min-h-[44px] md:min-h-0 md:inline text-[#354350] hover:text-[#9E1B1B]">
                Legal Notice
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#CFD7DF] bg-[#E4E9EF]">
        <div className="rri-wrap py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#475868]">
          <span>© 2026 Rahmani-Roudès Insights. All rights reserved.</span>
          <span>Published by Jérôme M. Rahmani-Roudès</span>
        </div>
      </div>
    </footer>
  );
}
