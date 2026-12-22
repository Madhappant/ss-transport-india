import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { NeswButton } from "@/components/ui/NeswButton";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found on S S Transport.",
  robots: { index: false, follow: false },
};

const RECOVERY_LINKS = [
  { href: "/services", label: "Fleet & Services" },
  { href: "/corridors", label: "Pan-India Corridors" },
  { href: "/faq", label: "Freight & Booking FAQ" },
  { href: "/knowledge", label: "Logistics Guides" },
  { href: "/contact", label: "Request a Quote" },
];

export default function NotFound() {
  return (
    <section className="min-h-[75vh] bg-[#0E0E10] text-white pt-36 pb-24 flex items-center">
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 space-y-8">
        <BevelBadge variant="accent">ERROR 404</BevelBadge>
        <div className="space-y-4">
          <h1 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05]">
            This route doesn&apos;t exist.
          </h1>
          <p className="text-[#C9C4C0] text-base sm:text-lg max-w-xl leading-relaxed">
            The page may have moved or been mistyped. Jump back to S S Transport&apos;s fleet
            services, Pan-India corridors, or contact our Mettur Dam dispatch desk directly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <NeswButton href="/" variant="accent" size="lg">
            Back to Homepage
          </NeswButton>
          <a
            href={`tel:${BRAND.phones[0].raw}`}
            className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 font-mono-tech text-xs uppercase tracking-wider text-white transition-colors"
          >
            <Phone className="w-4 h-4 text-[#F2541B]" aria-hidden="true" />
            Call {BRAND.phones[0].display}
          </a>
        </div>

        <nav aria-label="Suggested pages" className="pt-6 border-t border-white/12">
          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#A19994] mb-4">
            QUICK LINKS
          </p>
          <ul className="flex flex-wrap gap-3">
            {RECOVERY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-[#D4D0CD] hover:text-white transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F2541B]" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
