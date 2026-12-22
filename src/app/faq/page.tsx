import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { AEO_FAQS, FAQ_CATEGORIES } from "@/data/faq";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";
import { buildFaqJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Freight & Booking FAQ — Mettur & Salem",
  description:
    "Direct answers on S S Transport routes, FTL vs PTL, BharatBenz containers, freight rate factors, GST invoicing, E-Way bills, and booking across India.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(AEO_FAQS)} />

      <section className="bg-[#0E0E10] text-white pt-32 pb-16 sm:pb-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <Breadcrumbs dark items={[{ name: "FAQ", path: "/faq" }]} />
          <BevelBadge variant="accent">ANSWER-FIRST KNOWLEDGE BASE</BevelBadge>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold max-w-4xl leading-[1.06]">
            Transport &amp; Freight FAQs
          </h1>
          <p className="text-[#C9C4C0] text-base sm:text-lg max-w-2xl leading-relaxed">
            Clear, direct answers to the 15 most common questions factory managers, traders,
            and shippers ask before booking trucks from Mettur Dam, Salem, or across India.
          </p>

          <nav aria-label="FAQ categories" className="pt-2 flex flex-wrap gap-2.5">
            {FAQ_CATEGORIES.map((category) => (
              <a
                key={category}
                href={`#${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="min-h-[40px] inline-flex items-center px-4 rounded-full bg-white/8 hover:bg-[#F2541B] border border-white/15 font-mono-tech text-xs uppercase tracking-wider text-white transition-colors"
              >
                {category}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F6F6F4]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-16">
          {FAQ_CATEGORIES.map((category) => {
            const items = AEO_FAQS.filter((faq) => faq.category === category);
            const sectionId = category.toLowerCase().replace(/[^a-z0-9]+/g, "-");

            return (
              <div key={category} id={sectionId} className="scroll-mt-28 space-y-6">
                <div className="flex items-center justify-between border-b border-[#0E0E10]/15 pb-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E0E10]">
                    {category}
                  </h2>
                  <span className="font-mono-tech text-xs text-[#665F5B] tabular-nums">
                    {items.length} {items.length === 1 ? "QUESTION" : "QUESTIONS"}
                  </span>
                </div>

                <div className="space-y-4">
                  {items.map((faq) => (
                    <article
                      key={faq.id}
                      id={faq.id}
                      className="bg-white border border-[#0E0E10]/12 rounded-2xl p-6 sm:p-8 space-y-3 shadow-xs"
                    >
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0E0E10] leading-snug">
                        {faq.question}
                      </h3>
                      <p className="text-sm sm:text-base text-[#3A3532] leading-relaxed">
                        {faq.answer}
                      </p>
                      {faq.relatedHref && faq.relatedLabel && (
                        <div className="pt-1">
                          <Link
                            href={faq.relatedHref}
                            className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-[#E44620] hover:underline underline-offset-4"
                          >
                            <span>{faq.relatedLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="bg-[#0E0E10] text-white rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="font-mono-tech text-xs uppercase tracking-wider text-[#F5B727]">
                DIRECT DISPATCH SUPPORT (ENGLISH &amp; TAMIL)
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                Still have a specific load or route question?
              </h2>
              <p className="text-sm text-[#C9C4C0]">
                Speak with {BRAND.proprietor}&apos;s dispatch desk for lane confirmation,
                vehicle availability, and GST billing queries.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${BRAND.phones[0].raw}`}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-lg bg-white/10 hover:bg-white/18 border border-white/20 text-white font-mono-tech text-xs uppercase tracking-wider transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F2541B]" aria-hidden="true" />
                Call Dispatch
              </a>
              <a
                href={buildWhatsAppUrl("Hello S S Transport, I have a question about booking a freight truck.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-lg bg-[#F2541B] hover:bg-[#C94012] text-white font-mono-tech text-xs uppercase tracking-wider font-semibold transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBanner
        eyebrow="READY TO DISPATCH"
        headline="Get direct truck pricing for your next Pan-India load."
        ctaLabel="Request Fleet Quote"
        ctaHref="/contact"
      />
    </>
  );
}
