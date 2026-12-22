import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { KNOWLEDGE_ARTICLES, KNOWLEDGE_CATEGORIES } from "@/data/knowledge";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Logistics & Road Freight Guides",
  description:
    "Operator guides on Full Truckload (FTL), closed container vs open lorry selection, Mettur/Salem dispatch, GST billing, and E-Way Bill rules across India.",
  path: "/knowledge",
});

export default function KnowledgePage() {
  return (
    <>
      <section className="bg-[#141414] text-white pt-32 pb-16 sm:pb-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
          <Breadcrumbs dark items={[{ name: "Knowledge Base", path: "/knowledge" }]} />
          <BevelBadge variant="accent">LOGISTICS LIBRARY</BevelBadge>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold max-w-4xl leading-[1.06]">
            How Pan-India Road Freight Works
          </h1>
          <p className="text-[#C9C4C0] text-base sm:text-lg max-w-2xl leading-relaxed">
            Practical dispatch guides for factory logistics managers, traders, and cargo
            owners shipping from Tamil Nadu and across India.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          {KNOWLEDGE_CATEGORIES.map((category) => {
            const articles = KNOWLEDGE_ARTICLES.filter((a) => a.category === category);
            if (articles.length === 0) return null;

            return (
              <div key={category} className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#141414]/15 pb-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141414]">
                    {category}
                  </h2>
                  <span className="font-mono-tech text-xs text-[#665F5B] tabular-nums">
                    {articles.length} {articles.length === 1 ? "GUIDE" : "GUIDES"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {articles.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/knowledge/${article.slug}`}
                      className="group bg-white border border-[#141414]/12 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-[#E44620] transition-colors shadow-xs"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <BevelBadge variant="outline-light">{article.category}</BevelBadge>
                          <span className="font-mono-tech text-[11px] text-[#665F5B]">
                            {article.readTime}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[#141414] group-hover:text-[#E44620] transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-sm text-[#4D4744] leading-relaxed">
                          {article.summary}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#141414] group-hover:text-[#E44620]">
                        Read Guide
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ClosingCtaBanner
        eyebrow="TALK TO DISPATCH"
        headline="Have a specific route or load requirement?"
        ctaLabel="Get Freight Quote"
        ctaHref="/contact"
      />
    </>
  );
}
