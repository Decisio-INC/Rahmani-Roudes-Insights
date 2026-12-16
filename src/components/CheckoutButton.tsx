"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { OfferId } from "@/lib/types";

interface CheckoutButtonProps {
  offerId: OfferId;
  reportSlug?: string;
  label: string;
  className?: string;
}

export function CheckoutButton({
  offerId,
  reportSlug,
  label,
  className = "rri-btn-primary w-full",
}: CheckoutButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ offerId, reportSlug }),
      });
      const data = (await res.json()) as { checkoutUrl?: string; error?: string };
      if (!res.ok || !data.checkoutUrl) {
        setError(data.error || "Unable to start checkout.");
        setLoading(false);
        return;
      }
      if (data.checkoutUrl.startsWith("http")) {
        window.location.href = data.checkoutUrl;
      } else {
        router.push(data.checkoutUrl);
      }
    } catch {
      setError("Network error while starting checkout.");
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className={className}
      >
        {loading ? "Preparing checkout..." : label}
      </button>
      {error && (
        <p role="alert" className="text-xs text-[#9E1B1B] mt-2">
          {error}
        </p>
      )}
    </div>
  );
}
