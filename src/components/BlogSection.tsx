"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLOG_ARTICLES, type BlogArticle } from "@/data/blog";
import { WordReveal, ClipReveal } from "./ScrollReveal";

const CATEGORIES = ["All", "AI/ML", "Cybersecurity", "Linux", "Development"] as const;

export function BlogSection({ standalone = false }: { standalone?: boolean }) {
  const [category, setCategory] = useState<string>("All");

  const visibleArticles = BLOG_ARTICLES.filter((article) =>
    category === "All" ? true : article.category === category
  );

  return (
    <section
      id="blog"
      className="border-b border-[#DADADA] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#595959]">
              Blog &amp; Notes
            </p>
            <WordReveal
              text="Technical writing on AI, security, Linux & systems craft."
              as="h2"
              className="font-display mt-3 text-3xl font-bold text-[#111111] sm:text-4xl"
            />
            <p className="mt-3 text-base text-[#595959]">
              Concise engineering notes distilled directly from building IRIS, SIH26146, and
              full-stack applications.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap gap-1.5 rounded-full border border-[#DADADA] bg-[#FAFAFA] p-1"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`min-h-[36px] rounded-full px-3.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#111111] text-white"
                      : "text-[#595959] hover:text-[#111111]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <ClipReveal className="mt-10 grid gap-5 md:grid-cols-2">
          {visibleArticles.map((article: BlogArticle, idx: number) => (
            <article
              key={article.slug}
              className="mono-card mono-card-interactive group flex flex-col justify-between overflow-hidden p-6"
            >
              <div>
                {/* Minimal Editorial Monochrome Thumbnail Banner */}
                <div className="mb-5 overflow-hidden rounded-xl border border-[#DADADA] bg-[#FAFAFA] p-3.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#595959] transition-transform duration-300 group-hover:scale-[1.02]">
                    <span>NOTE 0{idx + 1} · {article.category.toUpperCase()}</span>
                    <span>{article.tags.slice(0, 2).join(" / ")}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#595959]">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-display mt-3 text-xl font-bold text-[#111111]">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#595959]">
                  {article.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#DADADA] pt-4">
                <span className="font-mono text-[11px] text-[#595959]">
                  {article.publishedNote}
                </span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:underline"
                >
                  <span>Read Article</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </ClipReveal>

        {!standalone && (
          <div className="mt-10 flex justify-center">
            <Link href="/blog" className="btn-mono-outline group">
              <span>View All Articles</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
