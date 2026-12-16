import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/session";
import { isStripeConfigured, isSupabaseConfigured } from "@/lib/env";

export async function SiteHeader() {
  const user = await getCurrentUser();
  const sandboxMode = !isStripeConfigured() || !isSupabaseConfigured();

  return (
    <header className="border-b border-[#DCD6CA] bg-white">
      {sandboxMode && (
        <div className="bg-[#14253A] text-[#EAE5DA] text-xs py-1.5 px-4 text-center tracking-wide">
          <span className="font-semibold uppercase tracking-widest mr-2">Sandbox Environment</span>
          <span>
            Running in local demonstration mode (no live Stripe charges; sample &amp; template PDFs enabled).
          </span>
        </div>
      )}

      <div className="rri-wrap py-4 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 no-underline group">
          <span
            aria-hidden="true"
            className="w-10 h-10 bg-[#14253A] text-white flex items-center justify-center font-serif-rri font-bold text-base tracking-wider shrink-0"
          >
            RR
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif-rri text-sm sm:text-base font-bold tracking-[0.12em] text-[#14253A] uppercase">
              Rahmani-Roudès
            </span>
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#657B8D] uppercase mt-1">
              Insights
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link href="/library" className="text-[#30343B] hover:text-[#9E1B1B] font-medium no-underline">
            Library
          </Link>
          <Link href="/collections" className="text-[#30343B] hover:text-[#9E1B1B] font-medium no-underline">
            Collections
          </Link>
          <Link href="/methodology" className="text-[#30343B] hover:text-[#9E1B1B] font-medium no-underline">
            Methodology
          </Link>
          <Link href="/membership" className="text-[#30343B] hover:text-[#9E1B1B] font-medium no-underline">
            Membership
          </Link>
          <Link href="/about" className="text-[#30343B] hover:text-[#9E1B1B] font-medium no-underline">
            About
          </Link>
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  className="text-sm font-semibold text-[#9E1B1B] hover:underline px-2 py-2"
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
