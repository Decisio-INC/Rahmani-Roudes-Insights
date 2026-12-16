"use client";

import { useState } from "react";

interface SecureDownloadButtonProps {
  reportSlug: string;
  label?: string;
  className?: string;
}

export function SecureDownloadButton({
  reportSlug,
  label = "Download Edition (PDF)",
  className = "rri-btn-primary w-full",
}: SecureDownloadButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDownload() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/reports/${encodeURIComponent(reportSlug)}/download?kind=full`);
      const data = (await res.json()) as { downloadUrl?: string; error?: string };
      if (!res.ok || !data.downloadUrl) {
        setError(data.error || "Unable to issue temporary download link.");
      } else {
        window.location.href = data.downloadUrl;
      }
    } catch {
      setError("Network error while requesting secure download link.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button type="button" onClick={handleDownload} disabled={loading} className={className}>
        {loading ? "Issuing secure link..." : label}
      </button>
      {error && (
        <p role="alert" className="text-xs text-[#9E1B1B] mt-2">
          {error}
        </p>
      )}
    </div>
  );
}
