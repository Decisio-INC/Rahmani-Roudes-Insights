import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/session";
import { isStripeConfigured, isSupabaseConfigured } from "@/lib/env";
import { BrandMark } from "@/components/BrandMark";

export async function SiteHeader() {
  const user = await getCurrentUser();
  const sandboxMode = !isStripeConfigured() || !isSupabaseConfigured();

  return (
    <header className="bg-white border-b border-[#14253A]">
      <div className="bg-[#14253A] text-[#EAE5DA] text-[11px] py-1.5 px-4">
        <div className="rri-wrap flex flex-wrap items-center justify-between gap-2 tracking-wide">
          <span className="font-medium">
            Independent Strategic Research &amp; Organizational Intelligence
          </span>
          {sandboxMode ? (
            <span className="opacity-90">
              Demonstration Sandbox · Sample &amp; Template Editions Active
            </span>
          ) : (
            <span className="opacity-90">International Edition · France</span>
          )}
        </div>
      </div>

      <div className="rri-wrap py-5 flex flex-wrap items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-3.5 no-underline group">
          <BrandMark size={46} variant="dark" />
          <span className="flex flex-col leading-none">
            <span className="font-serif-rri text-lg sm:text-xl font-bold tracking-tight text-[#14253A]">
              Rahmani-Roudès
            </span>
            <span className="text-[11px] font-semibold tracking-[0.26em] text-[#9E1B1B] mt-1">
              Insights
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[13px] tracking-[0.02em]"
        >
          <Link href="/library" className="text-[#14253A] hover:text-[#9E1B1B] font-medium no-underline">
            Library
          </Link>
          <Link href="/collections" className="text-[#14253A] hover:text-[#9E1B1B] font-medium no-underline">
            Collections
          </Link>
          <Link href="/methodology" className="text-[#14253A] hover:text-[#9E1B1B] font-medium no-underline">
            Methodology
          </Link>
          <Link href="/membership" className="text-[#14253A] hover:text-[#9E1B1B] font-medium no-underline">
            Membership
          </Link>
          <Link href="/about" className="text-[#14253A] hover:text-[#9E1B1B] font-medium no-underline">
            About
          </Link>
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  className="text-xs font-semibold uppercase tracking-wider text-[#9E1B1B] hover:underline px-2 py-2"
                >
                  Admin
                </Link>
              )}
              <Link href="/account" className="rri-btn-outline">
                My Library
              </Link>
            </>
          ) : (
            <Link href="/login" className="text-sm font-medium text-[#14253A] hover:text-[#9E1B1B] px-2 py-2">
              Sign in
            </Link>
          )}
          <Link href="/reports/the-agentic-organization#free-sample" className="rri-btn-crimson">
            Get Free Sample
          </Link>
        </div>
      </div>
    </header>
  );
}
