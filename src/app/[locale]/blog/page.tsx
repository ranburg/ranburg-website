import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { isAppLocale } from "@/i18n/routing";
import { BLOG_POSTS } from "@/lib/blogConfig";
import { isIndexableBlogPost } from "@/lib/seoGrowthConfig";
import BlogList from "@/components/blog/BlogList";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import AdPlaceholder from "@/components/ui/AdPlaceholder";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isAppLocale(raw) ? raw : "en";
  return buildMetadata({
    title: "Blog — Calculators, Creator Revenue & Salesforce | Ranburg",
    description:
      "Original Ranburg guides on SIP and EMI planning, creator revenue, CSS and code tools, and Salesforce delivery — written to be used with the free calculators.",
    path: "/blog",
    locale,
    noIndex: locale !== "en",
    keywords: [
      "SIP calculator guide",
      "EMI calculator",
      "XIRR vs CAGR",
      "Salesforce Industries",
      "Ranburg blog",
    ],
  });
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  setRequestLocale(isAppLocale(raw) ? raw : "en");
  const posts = BLOG_POSTS.filter(isIndexableBlogPost);
  return (
    <div className="pb-24">
      <PageHero
        eyebrow="Insights & guides"
        title={
          <>
            The Ranburg <span className="text-gradient-accent font-semibold">Blog</span>
          </>
        }
        lede={
          <>
            Original explainers on calculators, creator revenue, and Salesforce delivery. Each one is written around
            a worked example you can rerun in a free Ranburg tool.
          </>
        }
      >
        <div className="flex flex-wrap gap-2 text-sm text-theme-muted">
          <span className="rounded-full border border-theme-subtle bg-theme-surface px-4 py-1.5">
            {posts.length} original guides
          </span>
          <span className="rounded-full border border-theme-subtle bg-theme-surface px-4 py-1.5">
            Free tool guides
          </span>
          <span className="rounded-full border border-theme-subtle bg-theme-surface px-4 py-1.5">
            Updated regularly
          </span>
        </div>
      </PageHero>

      <AdPlaceholder placement="between-sections" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" />

      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogList posts={posts} />
        </div>
      </section>
    </div>
  );
}
