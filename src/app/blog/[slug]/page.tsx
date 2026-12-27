import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ReadingProgress } from "@/components/ReadingProgress";
import { BLOG_ARTICLES, getBlogBySlug } from "@/data/blog";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) notFound();

  const idx = BLOG_ARTICLES.findIndex((a) => a.slug === slug);
  const prevArticle = idx > 0 ? BLOG_ARTICLES[idx - 1] : null;
  const nextArticle =
    idx < BLOG_ARTICLES.length - 1 ? BLOG_ARTICLES[idx + 1] : null;

  return (
    <>
      <Navbar />
      <ReadingProgress />
      <main id="main-content" className="bg-white pt-10 pb-20 sm:pt-16">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#595959] hover:text-[#111111]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Blog</span>
          </Link>

          <header className="mt-6 border-b border-[#DADADA] pb-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#595959]">
              <span>{article.category}</span>
              <span>·</span>
              <span>{article.readTime}</span>
              <span>·</span>
              <span>{article.publishedNote}</span>
            </div>

            <h1 className="font-display mt-4 text-3xl font-extrabold text-[#111111] sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#595959]">
              {article.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#DADADA] bg-[#FAFAFA] px-3 py-0.5 font-mono text-[11px] text-[#111111]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#111111]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-base leading-relaxed text-[#595959]"
                  >
                    {p}
                  </p>
                ))}
                {section.codeSnippet && (
                  <div className="mono-card overflow-hidden bg-[#FAFAFA]">
                    <div className="border-b border-[#DADADA] px-4 py-2 font-mono text-[11px] text-[#595959]">
                      {section.codeSnippet.label}
                    </div>
                    <pre
                      tabIndex={0}
                      aria-label={section.codeSnippet.label}
                      className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#111111]"
                    >
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>

          <nav
            aria-label="Article pagination"
            className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#DADADA] pt-8"
          >
            {prevArticle ? (
              <Link
                href={`/blog/${prevArticle.slug}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{prevArticle.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {nextArticle && (
              <Link
                href={`/blog/${nextArticle.slug}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111] hover:underline"
              >
                <span>{nextArticle.title}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
