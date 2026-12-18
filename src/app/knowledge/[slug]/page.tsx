import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { NeswButton } from "@/components/ui/NeswButton";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { KNOWLEDGE_ARTICLES } from "@/data/knowledge";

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
  return {
    title: article.title,
    description: article.summary,
  };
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
      <article className="bg-white pt-32 pb-20 sm:pb-28">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8">
          <Link
            href="/knowledge"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#665F5B] hover:text-[#E44620] mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to all topics
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <BevelBadge variant="accent">{article.category}</BevelBadge>
            <span className="font-mono-tech text-xs text-[#665F5B]">{article.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#141414] leading-[1.08] mb-6">
            {article.title}
          </h1>

          <p className="text-lg text-[#4D4744] leading-relaxed pb-8 mb-10 border-b border-[#141414]/15">
            {article.summary}
          </p>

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
              </section>
            ))}
          </div>

          <div className="mt-14 p-7 sm:p-8 rounded-2xl bg-[#F5F5F5] border border-[#141414]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono-tech text-xs uppercase text-[#E44620] mb-1">
                DIRECT FLEET BOOKING
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#141414]">
                Ready to schedule a dispatch with S S Transport?
              </h3>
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
