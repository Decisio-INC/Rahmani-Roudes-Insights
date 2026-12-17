"use client";

import { useState } from "react";
import Link from "next/link";
import { CURRENCY_DISPLAY } from "@/lib/data/seed";
import type { CurrencyCode, Offer } from "@/lib/types";
import { CheckoutButton } from "@/components/CheckoutButton";

interface OffersGridProps {
  offers: Offer[];
}

export function OffersGrid({ offers }: OffersGridProps) {
  const [currency, setCurrency] = useState<CurrencyCode>("EUR");
  const cfg = CURRENCY_DISPLAY[currency];

  function formatPrice(priceEur: number) {
    if (priceEur === 0) return `${cfg.symbol}0`;
    const converted = Math.round(priceEur * cfg.rateFromEur);
    return `${cfg.symbol}${converted.toLocaleString("en-US")}`;
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#DCD6CA]">
        <p className="text-xs text-[#657B8D]">
          Prices shown excl. VAT. Applicable EU/French or cross-border VAT is calculated at
          checkout.
        </p>
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-[#14253A]">Currency:</span>
          {(["EUR", "USD", "GBP"] as CurrencyCode[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              aria-pressed={currency === code}
              className={`min-h-[44px] min-w-[44px] px-3 py-2 md:min-h-0 md:min-w-0 md:px-2.5 md:py-1.5 border text-xs font-semibold cursor-pointer ${
                currency === code
                  ? "bg-[#14253A] text-white border-[#14253A]"
                  : "bg-white text-[#30343B] border-[#DCD6CA] hover:bg-[#F6F4EE]"
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {offers.map((offer) => (
          <article
            key={offer.id}
            className={`flex flex-col justify-between p-5 bg-white rri-editorial-card ${
              offer.highlighted
                ? "border-2 border-[#14253A]"
                : "border border-[#DCD6CA]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#657B8D]">
                  {offer.billingPeriod === "free"
                    ? "Entry"
                    : offer.billingPeriod === "one_time"
                    ? "Per Report"
                    : "Annual"}
                </span>
                {offer.highlighted && (
                  <span className="text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 bg-[#14253A] text-white">
                    Most Popular
                  </span>
                )}
              </div>

              <h3 className="font-serif-rri text-lg font-bold text-[#14253A] leading-snug">
                {offer.name}
              </h3>

              <div className="mt-3 mb-3 flex items-baseline gap-1">
                <span className="font-serif-rri text-3xl font-bold text-[#14253A]">
                  {formatPrice(offer.priceEur)}
                </span>
                {offer.billingPeriod === "annual" && (
                  <span className="text-xs text-[#657B8D]">/ year</span>
                )}
                {offer.billingPeriod === "one_time" && (
                  <span className="text-xs text-[#657B8D]">/ report</span>
                )}
              </div>

              <p className="text-xs text-[#30343B] leading-relaxed mb-4">{offer.tagline}</p>

              <ul className="space-y-1.5 text-xs text-[#30343B] border-t border-[#EAE5DA] pt-3 mb-4">
                {offer.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="text-[#14253A] font-bold" aria-hidden="true">
                      ✓
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {offer.exclusions.length > 0 && (
                <ul className="space-y-1 text-[11px] text-[#657B8D] border-t border-[#EAE5DA] pt-2.5 mb-4">
                  {offer.exclusions.map((exc) => (
                    <li key={exc}>· No {exc.toLowerCase()}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="pt-2">
              {offer.id === "free_research" ? (
                <Link
                  href="/reports/the-agentic-organization#free-sample"
                  className="rri-btn-outline w-full text-center"
                >
                  Download Free Excerpt
                </Link>
              ) : offer.id === "research_report" ? (
                <Link href="/library" className="rri-btn-outline w-full text-center">
                  Browse Reports
                </Link>
              ) : (
                <CheckoutButton
                  offerId={offer.id}
                  label={`Subscribe (${formatPrice(offer.priceEur)}/yr)`}
                  className={offer.highlighted ? "rri-btn-crimson w-full" : "rri-btn-primary w-full"}
                />
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
