"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface MobileNavMenuProps {
  isSignedIn: boolean;
  isAdmin: boolean;
}

const NAV_LINKS = [
  { href: "/library", label: "Library" },
  { href: "/collections", label: "Collections" },
  { href: "/methodology", label: "Methodology" },
  { href: "/membership", label: "Membership" },
  { href: "/about", label: "About" },
];

export function MobileNavMenu({ isSignedIn, isAdmin }: MobileNavMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="rri-mobile-nav-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="w-11 h-11 inline-flex items-center justify-center border border-[#14253A] bg-white text-[#14253A] hover:bg-[#F6F4EE] cursor-pointer"
      >
        {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
      </button>

      {open && (
        <div
          id="rri-mobile-nav-drawer"
          className="absolute left-0 right-0 top-full z-50 bg-white border-t border-b-2 border-[#14253A] shadow-[0_24px_48px_rgba(20,37,58,0.16)] max-h-[calc(100dvh-100px)] overflow-y-auto px-5 py-6 flex flex-col justify-between"
        >
          <nav aria-label="Mobile Primary" className="divide-y divide-[#EAE5DA]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between min-h-[48px] py-3 text-base font-medium text-[#14253A] hover:text-[#9E1B1B] no-underline"
              >
                <span>{item.label}</span>
                <span className="text-[#9E1B1B] text-sm" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </nav>

          <div className="pt-6 mt-6 border-t border-[#DCD6CA] space-y-3">
            {isSignedIn ? (
              <>
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="rri-btn-outline w-full text-center text-[#9E1B1B] border-[#9E1B1B]"
                  >
                    Admin Console
                  </Link>
                )}
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="rri-btn-outline w-full text-center"
                >
                  My Library
                </Link>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rri-btn-outline w-full text-center"
              >
                Sign in
              </Link>
            )}
            <Link
              href="/reports/the-agentic-organization#free-sample"
              onClick={() => setOpen(false)}
              className="rri-btn-crimson w-full text-center"
            >
              Get Free Sample
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
