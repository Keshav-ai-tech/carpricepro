import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { sanityClient, urlFor, ARTICLE_BY_SLUG_QUERY, type ArticleFull } from "@/lib/sanity";
import { getArticleFallbackImage } from "@/lib/articleFallbacks";
import { resolveLegacySlug } from "@/lib/articleSlug";
import { sanitizeHref } from "@/lib/sanitize";
import { ArrowLeft } from "lucide-react";

const formatDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })
    : "";

const ptComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      return (
        <img
          src={urlFor(value).width(1200).auto("format").url()}
          alt={value.alt || ""}
          className="my-8 w-full rounded-lg"
          loading="lazy"
        />
      );
    },
  },
  block: {
    h2: ({ children }) => (
      <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0B1220] mt-12 mb-4 leading-tight">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-heading font-semibold text-xl sm:text-2xl text-[#0B1220] mt-9 mb-3 leading-snug">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 pl-6 italic border-l-[3px] border-[#0847F5] text-[#334155] text-lg">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="text-base sm:text-[17px] leading-[1.8] text-[#334155] mb-5">
        {children}
      </p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-6 mb-5 text-[#334155] space-y-1.5">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-6 mb-5 text-[#334155] space-y-1.5">{children}</ol>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const safeHref = sanitizeHref(value?.href);
      if (!safeHref) return <span>{children}</span>;
      return (
        <a
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0847F5] underline hover:text-[#FF9700]"
        >
          {children}
        </a>
      );
    },
    strong: ({ children }) => <strong className="text-[#0B1220] font-semibold">{children}</strong>,
  },
};

const ArticleDetail = () => {
  useScrollToTop();
  const { slug } = useParams<{ slug: string }>();
  const legacySlug = slug ? resolveLegacySlug(slug) : undefined;

  const { data: article, isLoading, error } = useQuery({
    queryKey: ["article", legacySlug],
    queryFn: () => sanityClient.fetch<ArticleFull | null>(ARTICLE_BY_SLUG_QUERY, { slug: legacySlug }),
    enabled: !!legacySlug,
    staleTime: 5 * 60 * 1000,
  });

  // SEO: title, description, OG/Twitter, canonical, JSON-LD
  useEffect(() => {
    if (!article) return;

    const title = `${article.title} | CarPricePro`;
    const description = article.excerpt.slice(0, 160);
    const ogImage =
      article.mainImage && (article.mainImage as { asset?: unknown }).asset
        ? urlFor(article.mainImage).width(1200).height(630).fit("crop").url()
        : `${window.location.origin}${getArticleFallbackImage(article.slug?.current)}`;
    const url = window.location.href;

    document.title = title;

    const setMeta = (selector: string, attr: string, name: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:image"]', "property", "og:image", ogImage);
    setMeta('meta[property="og:type"]', "property", "og:type", "article");
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", ogImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    const ldId = "article-jsonld";
    document.getElementById(ldId)?.remove();
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = ldId;
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description,
      image: [ogImage],
      datePublished: article.publishedAt,
      author: { "@type": "Person", name: article.author || "Keshav Sharma" },
      publisher: { "@type": "Organization", name: "CarPricePro" },
      mainEntityOfPage: url,
    });
    document.head.appendChild(ld);
  }, [article]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1220]">
      <Navbar />
      <main className="flex-grow">
        <div className="pt-28 pb-10 bg-[#0B1220] text-[#F8FAFC] studio-grid-dark">
          <div className="car-container max-w-4xl">
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> All articles
            </Link>

            {article && (
              <>
                <span className="eyebrow-dark block mt-6">{article.category}</span>
                <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white mt-3 leading-tight">
                  {article.title}
                </h1>
                <div className="flex items-center gap-3 mt-5 text-xs sm:text-sm text-[#94A3B8] tabular-nums">
                  <span>{article.author || "Keshav Sharma"}</span>
                  <span>·</span>
                  <span>{formatDate(article.publishedAt)}</span>
                  {article.readTime && (
                    <>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <article className="car-container max-w-4xl py-12 pb-20">
          {isLoading && <div className="text-[#475569]">Loading…</div>}

          {error && (
            <div className="text-[#DC2626]">
              Couldn&apos;t load this article. Please try again later.
            </div>
          )}

          {!isLoading && !error && !article && (
            <div className="text-[#475569]">
              Article not found.{" "}
              <Link to="/articles" className="text-[#0847F5] underline">
                Back to all articles
              </Link>
            </div>
          )}

          {article && (
            <>
              {(() => {
                const heroSrc =
                  article.mainImage && (article.mainImage as { asset?: unknown }).asset
                    ? urlFor(article.mainImage).width(1400).auto("format").url()
                    : getArticleFallbackImage(article.slug?.current);
                return (
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] aspect-[16/9] bg-[#0B1220] shadow-sm">
                    <img
                      src={heroSrc}
                      alt={article.title}
                      className="w-full h-full object-cover"
                      width={1400}
                      height={788}
                      decoding="async"
                      // @ts-expect-error fetchpriority is valid
                      fetchpriority="high"
                    />
                  </div>
                );
              })()}

              <p className="mt-10 text-lg sm:text-xl leading-relaxed text-[#334155] font-medium">
                {article.excerpt}
              </p>

              <div className="mt-8 border-t border-[#E2E8F0] pt-8">
                {Array.isArray(article.body) && (
                  <PortableText value={article.body as never} components={ptComponents} />
                )}
              </div>
            </>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default ArticleDetail;
