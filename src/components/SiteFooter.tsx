import Link from "next/link";
import { BRAND, INITIAL_COLLECTIONS } from "@/lib/data/seed";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#14253A] bg-[#F6F4EE] text-[#30343B] mt-20">
      <div className="rri-wrap py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="w-9 h-9 bg-[#14253A] text-white flex items-center justify-center font-serif-rri font-bold text-sm"
            >
              RR
            </span>
            <div>
              <p className="font-serif-rri text-sm font-bold tracking-[0.12em] uppercase text-[#14253A]">
                Rahmani-Roudès Insights
              </p>
              <p className="text-xs text-[#657B8D]">{BRAND.positioning}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[#30343B]">
            {BRAND.tagline} Independent research publications structured for executives, strategy
            teams, and organizational architects.
          </p>
          <p className="text-xs text-[#657B8D]">
            Operated from France · International Digital Research Institute
          </p>
        </div>

        <div className="md:col-span-4">
          <h2 className="text-xs font-sans font-bold uppercase tracking-[0.14em] text-[#14253A] mb-4">
            Research Collections
          </h2>
          <ul className="space-y-2 text-sm">
            {INITIAL_COLLECTIONS.map((col) => (
              <li key={col.slug}>
                <Link
                  href={`/collections/${col.slug}`}
                  className="text-[#30343B] hover:text-[#9E1B1B] no-underline"
                >
                  {col.code} — {col.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xs font-sans font-bold uppercase tracking-[0.14em] text-[#14253A] mb-4">
            Platform
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/library" className="hover:text-[#9E1B1B]">
                Research Library
              </Link>
            </li>
            <li>
              <Link href="/membership" className="hover:text-[#9E1B1B]">
                Offers &amp; Pricing
              </Link>
            </li>
            <li>
              <Link href="/methodology" className="hover:text-[#9E1B1B]">
                RRI Framework
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#9E1B1B]">
                About the Institute
              </Link>
            </li>
            <li>
              <Link href="/account" className="hover:text-[#9E1B1B]">
                Customer Account
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xs font-sans font-bold uppercase tracking-[0.14em] text-[#14253A] mb-4">
            Legal &amp; Governance
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/legal/terms" className="hover:text-[#9E1B1B]">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link href="/legal/privacy" className="hover:text-[#9E1B1B]">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/legal/cookies" className="hover:text-[#9E1B1B]">
                Cookie Policy
              </Link>
            </li>
            <li>
              <Link href="/legal/refund" className="hover:text-[#9E1B1B]">
                Refund Policy
              </Link>
            </li>
            <li>
              <Link href="/legal/license" className="hover:text-[#9E1B1B]">
                License Terms
              </Link>
            </li>
            <li>
              <Link href="/legal/notice" className="hover:text-[#9E1B1B]">
                Legal Notice
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#DCD6CA]">
        <div className="rri-wrap py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#657B8D]">
          <span>© 2026 Rahmani-Roudès Insights. All rights reserved.</span>
          <span>Research once. Package intelligently. Sell continuously.</span>
        </div>
      </div>
    </footer>
  );
}
