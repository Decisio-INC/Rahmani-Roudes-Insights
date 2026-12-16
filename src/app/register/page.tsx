"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const nameId = useId();
  const orgId = useId();
  const emailId = useId();
  const passwordId = useId();
  const passwordHintId = useId();

  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, organization, email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Unable to create account.");
        setLoading(false);
        return;
      }
      router.push("/account");
      router.refresh();
    } catch {
      setError("Network error while creating account.");
      setLoading(false);
    }
  }

  return (
    <div className="rri-wrap py-14 max-w-md">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
        Customer Registration
      </p>
      <h1 className="font-serif-rri text-3xl font-bold text-[#14253A] mt-2 mb-2">
        Create Account
      </h1>
      <p className="text-sm text-[#30343B] mb-8">
        Set up your personal library space to manage purchased reports and memberships.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5 border border-[#DCD6CA] bg-white p-6 sm:p-7">
        <div>
          <label htmlFor={nameId} className="block text-sm font-semibold text-[#14253A] mb-1">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id={nameId}
            name="fullName"
            type="text"
            required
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

        <div>
          <label htmlFor={emailId} className="block text-sm font-semibold text-[#14253A] mb-1">
            Work email <span aria-hidden="true">*</span>
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rri-input"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor={passwordId} className="block text-sm font-semibold text-[#14253A]">
              Password <span aria-hidden="true">*</span>
            </label>
            <button
              type="button"
              aria-pressed={showPassword}
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-xs font-semibold text-[#657B8D] hover:text-[#14253A] cursor-pointer"
            >
              {showPassword ? "Hide" : "Show"} password
            </button>
          </div>
          <p id={passwordHintId} className="text-xs text-[#657B8D] mb-1.5">
            Minimum 8 characters.
          </p>
          <input
            id={passwordId}
            name="password"
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            aria-describedby={passwordHintId}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rri-input"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-[#9E1B1B]">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="rri-btn-primary w-full">
          {loading ? "Creating account..." : "Create Account"}
        </button>

        <p className="text-xs text-[#657B8D] text-center pt-2 border-t border-[#EAE5DA]">
          Already registered?{" "}
          <Link href="/login" className="text-[#14253A] font-semibold underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
