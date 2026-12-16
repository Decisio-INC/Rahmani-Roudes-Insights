"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    const reportMatch = pathname.match(/^\/reports\/([^/]+)/);
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname,
        reportSlug: reportMatch ? reportMatch[1] : undefined,
        referrer: typeof document !== "undefined" ? document.referrer : undefined,
      }),
    }).catch(() => {
      /* ignore non-blocking telemetry errors */
    });
  }, [pathname]);

  return null;
}
