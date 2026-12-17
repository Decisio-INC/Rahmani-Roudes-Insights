"use client";

import { useEffect, useId, useRef, useState } from "react";

interface FreeSampleModalProps {
  reportSlug: string;
  reportTitle: string;
  triggerLabel?: string;
  triggerClassName?: string;
}

export function FreeSampleModal({
  reportSlug,
  reportTitle,
  triggerLabel = "Get free sample (PDF)",
  triggerClassName = "rri-btn-crimson",
}: FreeSampleModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const emailId = useId();
  const nameId = useId();
  const orgId = useId();

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/samples", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, fullName, organization, reportSlug }),
      });
      const data = (await res.json()) as {
        error?: string;
        downloadUrl?: string;
      };
      if (!res.ok || !data.downloadUrl) {
        setError(data.error || "Unable to prepare your free sample right now.");
      } else {
        setDownloadUrl(data.downloadUrl);
      }
    } catch {
      setError("Network error while generating your secure download link.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className={triggerClassName}
        onClick={() => {
          setError(null);
          dialogRef.current?.showModal();
        }}
      >
        {triggerLabel}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="rri-dialog"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-[#EAE5DA] pb-4 mb-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#657B8D]">
                Free Research · Demo Excerpt
              </p>
              <h2 id={titleId} className="font-serif-rri text-xl font-bold text-[#14253A] mt-1">
                {reportTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close modal"
              className="w-11 h-11 shrink-0 border border-[#DCD6CA] text-[#30343B] hover:bg-[#F6F4EE] flex items-center justify-center text-sm font-semibold cursor-pointer"
            >
              ✕
            </button>
          </div>

          {downloadUrl ? (
            <div role="status" aria-live="polite" className="space-y-4">
              <div className="bg-[#F6F4EE] border-l-4 border-[#14253A] p-4 text-sm">
                <p className="font-semibold text-[#14253A]">
                  Your temporary secure download link is ready.
                </p>
                <p className="text-[#30343B] mt-1">
                  This PDF excerpt is generated using the 11-section RRI publication template and
                  expires in 10 minutes. No newsletter subscription is required.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={downloadUrl}
                  className="rri-btn-primary"
                  download
                >
                  Download PDF Excerpt
                </a>
                <button
                  type="button"
                  className="rri-btn-outline"
                  onClick={() => dialogRef.current?.close()}
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-[#30343B]">
                Enter your email to unlock an immediate, temporary PDF download link. No recurring
                newsletter or sales outreach.
              </p>

              <div>
                <label htmlFor={emailId} className="block text-sm font-semibold text-[#14253A] mb-1">
                  Work email <span aria-hidden="true">*</span>
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  autoFocus
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rri-input"
                  placeholder="name@company.com"
                />
              </div>

              <div>
                <label htmlFor={nameId} className="block text-sm font-semibold text-[#14253A] mb-1">
                  Full name
                </label>
                <input
                  id={nameId}
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="rri-input"
                />
              </div>

              <div>
                <label htmlFor={orgId} className="block text-sm font-semibold text-[#14253A] mb-1">
                  Organization (optional)
                </label>
                <input
                  id={orgId}
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="rri-input"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-[#9E1B1B] font-medium">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  className="rri-btn-outline"
                  onClick={() => dialogRef.current?.close()}
                >
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="rri-btn-crimson">
                  {submitting ? "Generating PDF link..." : "Unlock Free Excerpt"}
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
