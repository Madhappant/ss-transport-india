import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { NeswButton } from "@/components/ui/NeswButton";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { KNOWLEDGE_ARTICLES } from "@/data/knowledge";
import { BRAND } from "@/data/brand";
import { buildArticleJsonLd, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return KNOWLEDGE_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Guide Not Found" };
  return buildMetadata({
    title: article.seoTitle,
    description: article.summary,
    path: `/knowledge/${article.slug}`,
    ogType: "article",
  });
}

export default async function KnowledgeArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd
        data={buildArticleJsonLd({
          slug: article.slug,
          headline: article.title,
          description: article.summary,
          category: article.category,
        })}
      />

      <article className="bg-white pt-32 pb-20 sm:pb-28">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8">
          <Breadcrumbs
            className="mb-6"
            items={[
              { name: "Knowledge Base", path: "/knowledge" },
              { name: article.seoTitle, path: `/knowledge/${article.slug}` },
            ]}
          />

          <Link
            href="/knowledge"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#665F5B] hover:text-[#E44620] mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to all topics
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <BevelBadge variant="accent">{article.category}</BevelBadge>
            <span className="font-mono-tech text-xs text-[#665F5B]">{article.readTime}</span>
            <span className="font-mono-tech text-xs text-[#665F5B]">
              By {BRAND.proprietor}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#141414] leading-[1.08] mb-6">
            {article.title}
          </h1>

          {/* TL;DR Executive Summary Box (AEO Extractable Answer) */}
          <aside
            aria-label="Key takeaway"
            className="mb-10 p-6 rounded-2xl bg-[#F6F6F4] border-l-4 border-[#F2541B] space-y-2"
          >
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#E44620] font-semibold">
              TL;DR — QUICK ANSWER
            </p>
            <p className="text-sm sm:text-base text-[#141414] leading-relaxed font-medium">
              {article.tldr}
            </p>
          </aside>

          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141414]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, i) => (
                  <p key={i} className="text-base sm:text-lg text-[#3A3532] leading-relaxed">
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pt-2">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[#3A3532]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#F2541B] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Contextual Internal Links */}
          <nav
            aria-label="Related guides and services"
            className="mt-12 pt-8 border-t border-[#141414]/12 space-y-4"
          >
            <p className="font-mono-tech text-xs uppercase tracking-wider text-[#665F5B]">
              CONTINUE EXPLORING
            </p>
            <div className="flex flex-wrap gap-3">
              {article.relatedLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F6F6F4] hover:bg-[#0E0E10] text-sm font-medium text-[#141414] hover:text-white border border-[#141414]/12 transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F2541B]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </nav>

          <div className="mt-12 p-7 sm:p-8 rounded-2xl bg-[#F5F5F5] border border-[#141414]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono-tech text-xs uppercase text-[#E44620] mb-1">
                DIRECT FLEET BOOKING
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#141414]">
                Ready to schedule a dispatch with S S Transport?
              </h2>
            </div>
            <NeswButton href="/contact" variant="dark">
              Get a Quote
            </NeswButton>
          </div>
        </div>
      </article>

      <ClosingCtaBanner />
    </>
  );
}
