"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const emailId = useId();
  const passwordId = useId();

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
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as {
        error?: string;
        user?: { role?: string };
      };
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        setLoading(false);
        return;
      }
      router.push(data.user?.role === "admin" ? "/admin" : "/account");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  }

  return (
    <div className="rri-wrap py-14 max-w-md">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
        Customer &amp; Institutional Access
      </p>
      <h1 className="font-serif-rri text-3xl font-bold text-[#14253A] mt-2 mb-2">Sign In</h1>
      <p className="text-sm text-[#30343B] mb-8">
        Access your acquired PDF reports, annual membership, invoices, and corporate seats.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5 border border-[#DCD6CA] bg-white p-6 sm:p-7">
        <div>
          <label htmlFor={emailId} className="block text-sm font-semibold text-[#14253A] mb-1">
            Email address <span aria-hidden="true">*</span>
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
          <input
            id={passwordId}
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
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
          {loading ? "Signing in..." : "Sign in"}
        </button>

        <p className="text-xs text-[#657B8D] text-center pt-2 border-t border-[#EAE5DA]">
          New to Rahmani-Roudès INSIGHTS?{" "}
          <Link href="/register" className="text-[#14253A] font-semibold underline">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}
