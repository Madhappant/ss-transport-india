"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, KeyRound, ShieldCheck } from "lucide-react";
import { BrandCrest } from "@/components/ui/BrandCrest";
import { BRAND } from "@/data/brand";

export default function PortalLoginPage() {
  const router = useRouter();
  const [authMode, setAuthMode] = useState<"password" | "otp">("password");
  const [identifier, setIdentifier] = useState("");
  const [secret, setSecret] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError("Enter your registered business email or mobile number.");
      return;
    }
    if (authMode === "otp" && !otpSent) {
      setError(null);
      setOtpSent(true);
      return;
    }
    if (!secret.trim()) {
      setError(
        authMode === "otp"
          ? "Enter the 6-digit demo OTP code (any 4–6 digits work in preview mode)."
          : "Enter your portal password."
      );
      return;
    }

    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        "ss_dispatchpro_user",
        JSON.stringify({ identifier: identifier.trim(), mode: authMode })
      );
    }
    router.push("/portal/dashboard");
  };

  const handleDemoEnter = () => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        "ss_dispatchpro_user",
        JSON.stringify({ identifier: "demo-shipper@sstransport.in", mode: "demo" })
      );
    }
    router.push("/portal/dashboard");
  };

  return (
    <div
      className="min-h-screen bg-[#141414] text-white flex flex-col justify-between px-5 py-8"
      style={{ colorScheme: "dark" }}
    >
      <div className="max-w-[1200px] w-full mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#A19994] hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Website
        </Link>
        <span className="font-mono-tech text-[11px] text-[#A19994] hidden sm:inline">
          GSTIN: {BRAND.gstin}
        </span>
      </div>

      {/* Centered Dark SaaS Card (mirrors pro.registix.com/login) */}
      <div className="w-full max-w-[440px] mx-auto my-10 bg-[#1A1A1A] border border-white/12 rounded-2xl p-7 sm:p-9 shadow-2xl space-y-7">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <BrandCrest darkSurface />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded bg-[#E44620]/15 text-[#E44620] border border-[#E44620]/30">
              DISPATCHPRO
            </span>
          </div>

          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Welcome back.
            </h1>
            <p className="text-sm text-[#A19994] mt-1.5">
              Sign in to inspect active dispatches, Lorry Receipts, and GST billing records.
            </p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            aria-live="polite"
            className="p-3.5 rounded-lg bg-[#E44620]/15 border border-[#E44620] text-xs text-white"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label htmlFor="portalId" className="block font-mono-tech text-xs uppercase text-[#D4D0CD]">
              Business Email or Phone
            </label>
            <input
              id="portalId"
              name="portalId"
              type="text"
              autoComplete="username"
              spellCheck={false}
              placeholder="shipper@company.in or +91… "
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg bg-[#141414] border border-white/15 text-white text-sm"
            />
          </div>

          {(authMode === "password" || otpSent) && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="portalSecret"
                  className="block font-mono-tech text-xs uppercase text-[#D4D0CD]"
                >
                  {authMode === "otp" ? "One-Time Verification Code" : "Password"}
                </label>
                {authMode === "password" && (
                  <Link
                    href="/contact"
                    className="font-mono-tech text-[11px] text-[#A19994] hover:text-[#E44620]"
                  >
                    Forgot?
                  </Link>
                )}
              </div>
              <input
                id="portalSecret"
                name="portalSecret"
                type={authMode === "otp" ? "text" : "password"}
                inputMode={authMode === "otp" ? "numeric" : "text"}
                autoComplete={authMode === "otp" ? "one-time-code" : "current-password"}
                placeholder={authMode === "otp" ? "Enter 6-digit code…" : "••••••••"}
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                className="w-full min-h-[46px] px-3.5 rounded-lg bg-[#141414] border border-white/15 text-white text-sm"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-lg bg-[#E44620] hover:bg-[#C23514] text-white font-mono-tech text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {authMode === "otp" && !otpSent ? "Send Verification Code" : "Sign In to DispatchPro"}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <div className="space-y-3 pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              setAuthMode(authMode === "password" ? "otp" : "password");
              setOtpSent(false);
              setError(null);
            }}
            className="w-full min-h-[44px] rounded-lg bg-white/6 hover:bg-white/10 border border-white/10 text-white font-mono-tech text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5 text-[#E44620]" aria-hidden="true" />
            {authMode === "password" ? "Sign in with a code instead" : "Use password instead"}
          </button>

          <button
            type="button"
            onClick={handleDemoEnter}
            className="w-full min-h-[44px] rounded-lg border border-[#E44620]/45 hover:bg-[#E44620]/10 text-[#E44620] font-mono-tech text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            Open Interactive Preview Dashboard &rarr;
          </button>
        </div>

        <div className="flex items-center justify-between text-xs text-[#A19994] pt-2">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
            Aadhaar &amp; GST Verified
          </span>
          <Link href="/contact" className="text-white hover:text-[#E44620] underline">
            Request Shipper Account &rarr;
          </Link>
        </div>
      </div>

      <p className="text-center font-mono-tech text-[11px] text-[#665F5B]">
        S.S TRANSPORT &bull; METTUR DAM, SALEM, TAMIL NADU &bull; {BRAND.phones[0].display}
      </p>
    </div>
  );
}
