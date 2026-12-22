import React from "react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { BevelBadge } from "./BevelBadge";
import { NeswButton } from "./NeswButton";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";

interface ClosingCtaBannerProps {
  eyebrow?: string;
  headline?: string;
  subcopy?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function ClosingCtaBanner({
  eyebrow = "READY FOR DISPATCH",
  headline = "Let’s move your freight forward.",
  subcopy = "Direct fleet placement from Mettur & Salem to every major industrial corridor in India. GST registered (33FMQPS2722N1ZE) and Aadhaar verified.",
  ctaLabel = "Request Freight Quote",
  ctaHref = "/contact",
}: ClosingCtaBannerProps) {
  return (
    <section className="px-4 sm:px-6 lg:px-8 pb-10 bg-[#0F151C] pt-16">
      <div className="max-w-[1360px] mx-auto relative rounded-2xl overflow-hidden bg-[#151E22] border border-white/10 min-h-[390px] sm:min-h-[460px] flex items-center">
        <Image
          src="/images/studio/ss-highway-corridor.webp"
          alt="SS Transport BharatBenz container truck moving on Indian expressway at dusk"
          fill
          className="object-cover object-right opacity-90"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D11]/95 via-[#0A0D11]/75 to-transparent" />

        <div className="relative z-10 p-7 sm:p-12 lg:p-16 max-w-2xl">
          <BevelBadge variant="accent" className="mb-5">
            {eyebrow}
          </BevelBadge>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-[1.08] mb-4">
            {headline}
          </h2>
          <p className="text-[#D4D0CD] text-base sm:text-lg leading-relaxed mb-8">
            {subcopy}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <NeswButton href={ctaHref} variant="light" size="lg">
              {ctaLabel}
            </NeswButton>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[52px] px-5 rounded-[6px] border border-white/25 bg-black/40 hover:bg-white/10 text-white font-mono-tech text-xs uppercase tracking-[0.1em] transition-colors"
            >
              WhatsApp {BRAND.phones[0].display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
