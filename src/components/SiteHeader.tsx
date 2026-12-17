import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/session";
import { isStripeConfigured, isSupabaseConfigured } from "@/lib/env";
import { BrandLockup } from "@/components/BrandMark";
import { MobileNavMenu } from "@/components/MobileNavMenu";

export async function SiteHeader() {
  const user = await getCurrentUser();
  const sandboxMode = !isStripeConfigured() || !isSupabaseConfigured();

  return (
    <header className="relative bg-white border-b border-[#14253A]">
      <div className="bg-[#14253A] text-[#EAE5DA] text-[11px] py-1.5 px-4">
        <div className="rri-wrap flex items-center justify-between gap-2 tracking-wide">
          <span className="font-medium truncate">
            <span className="sm:hidden">Strategic Research &amp; Intelligence</span>
            <span className="hidden sm:inline">
              Independent Strategic Research &amp; Organizational Intelligence
            </span>
          </span>
          {sandboxMode ? (
            <span className="hidden md:inline opacity-90 shrink-0">
              Demonstration Sandbox · Sample &amp; Template Editions Active
            </span>
          ) : (
            <span className="hidden md:inline opacity-90 shrink-0">
              International Edition · France
            </span>
          )}
        </div>
      </div>

      <div className="rri-wrap py-3.5 md:py-5 flex items-center justify-between gap-4 md:gap-5">
        <Link href="/" className="flex items-center no-underline group shrink-0">
          <span className="md:hidden">
            <BrandLockup size="md" variant="dark" />
          </span>
          <span className="hidden md:inline-flex">
            <BrandLockup size="lg" variant="dark" />
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex flex-wrap items-center gap-x-7 gap-y-2 text-[13px] tracking-[0.02em]"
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

        <div className="hidden md:flex flex-wrap items-center gap-3">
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

        <MobileNavMenu isSignedIn={Boolean(user)} isAdmin={user?.role === "admin"} />
      </div>
    </header>
  );
}
