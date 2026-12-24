import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useReveal } from "@/hooks/useReveal";
import { useCanonical } from "@/hooks/useCanonical";
import { ArrowUpRight, Search, ArrowRight } from "lucide-react";
import { sanityClient, urlFor, ARTICLES_LIST_QUERY, type ArticleListItem } from "@/lib/sanity";
import { getArticleFallbackImage } from "@/lib/articleFallbacks";
import { toPublicSlug } from "@/lib/articleSlug";

import blog1 from "@/assets/redesign/blog-1.webp";
import blog2 from "@/assets/redesign/blog-2.webp";
import blog3 from "@/assets/redesign/blog-3.webp";
import blog4 from "@/assets/redesign/blog-4.webp";
import blog5 from "@/assets/redesign/blog-5.webp";
import blog6 from "@/assets/redesign/blog-6.webp";

type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  img: string;
  external?: boolean;
};

const STATIC_ARTICLES: Article[] = [
  {
    id: "best-price-selling-used-car",
    slug: "best-price-selling-used-car",
    title: "How to Get the Best Price When Selling Your Used Car",
    excerpt:
      "From documentation to first impressions — a practical playbook to maximise your resale price in the Indian market.",
    date: "December 2025",
    readTime: "6 min read",
    category: "Selling Guide",
    img: blog1,
  },
  {
    id: "what-affects-resale-value",
    slug: "what-affects-resale-value",
    title: "What Affects Your Car's Resale Value in India?",
    excerpt:
      "Brand, segment, fuel type, ownership history — we break down the seven factors buyers actually care about.",
    date: "November 2025",
    readTime: "8 min read",
    category: "Valuation",
    img: blog2,
  },
  {
    id: "pre-purchase-inspection",
    slug: "pre-purchase-inspection",
    title: "The Complete Pre-Purchase Inspection Checklist",
    excerpt:
      "Engine, body, electronics, paperwork — the 24-point inspection every buyer should perform before paying a rupee.",
    date: "November 2025",
    readTime: "10 min read",
    category: "Buying Guide",
    img: blog3,
  },
  {
    id: "rc-transfer-guide",
    slug: "rc-transfer-guide",
    title: "RC Transfer in India: A Step-by-Step Guide",
    excerpt:
      "Forms, fees, timelines and common pitfalls when transferring ownership of a used vehicle across states.",
    date: "October 2025",
    readTime: "7 min read",
    category: "Documentation",
    img: blog4,
  },
  {
    id: "car-loan-vs-cash",
    slug: "car-loan-vs-cash",
    title: "Car Loan or Cash? The Smart Buyer's Calculation",
    excerpt:
      "EMI math, opportunity cost and the small print of dealer financing — what actually saves you money.",
    date: "October 2025",
    readTime: "9 min read",
    category: "Finance",
    img: blog5,
  },
  {
    id: "first-car-family-guide",
    slug: "first-car-family-guide",
    title: "Buying Your First Family Car: What to Prioritise",
    excerpt:
      "Safety ratings, boot space, real-world mileage and after-sales — a practical framework for first-time buyers.",
    date: "September 2025",
    readTime: "8 min read",
    category: "Buying Guide",
    img: blog6,
  },
];

const CATEGORIES = ["All", "Buying Guide", "Selling Guide", "Valuation", "Finance", "Documentation"];

const formatMonthYear = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long" });

const Articles = () => {
  useScrollToTop();
  useCanonical("/articles");
  const head = useReveal<HTMLDivElement>();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const { data: cmsArticles = [], isLoading } = useQuery({
    queryKey: ["articles-list"],
    queryFn: () => sanityClient.fetch<ArticleListItem[]>(ARTICLES_LIST_QUERY),
    staleTime: 5 * 60 * 1000,
  });

  // Merge: CMS articles first (newest), then static fallback (de-dup by title-slug).
  const merged: Article[] = useMemo(() => {
    const fromCms: Article[] = cmsArticles.map((a) => ({
      id: a._id,
      slug: toPublicSlug(a.slug.current, a.title),
      title: a.title,
      excerpt: a.excerpt,
      date: formatMonthYear(a.publishedAt),
      readTime: a.readTime || "5 min read",
      category: a.category,
      img:
        a.mainImage && (a.mainImage as { asset?: unknown }).asset
          ? urlFor(a.mainImage).width(800).height(1000).fit("crop").auto("format").quality(75).url()
          : getArticleFallbackImage(a.slug.current),
    }));
    const cmsSlugs = new Set(fromCms.map((a) => a.slug));
    const staticOnly = STATIC_ARTICLES
      .map((a) => ({ ...a, slug: toPublicSlug(a.slug, a.title) }))
      .filter((a) => !cmsSlugs.has(a.slug));
    return [...fromCms, ...staticOnly];
  }, [cmsArticles]);

  const filtered = useMemo(() => {
    return merged.filter((a) => {
      const matchCat = active === "All" || a.category === active;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, active, merged]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1220]">
      <Navbar />
      <main className="flex-grow">
        {/* Dark studio hero */}
        <section className="pt-32 pb-16 bg-[#0B1220] text-[#F8FAFC] studio-grid-dark">
          <div className="car-container text-center max-w-3xl mx-auto">
            <span className="eyebrow-dark justify-center">
              <span className="w-2 h-2 rounded-full bg-[#FF9700]" />
              The Journal
            </span>
            <h1
              ref={head.ref}
              className={`font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mt-4 leading-[1.06] ${head.className}`}
            >
              Articles &amp; <span className="text-[#FF9700]">Insights</span>
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] mt-4 max-w-2xl mx-auto leading-relaxed">
              Research-backed guides on buying, selling, and understanding car resale values in
              India.
            </p>

            {/* Search */}
            <div className="mt-8 max-w-xl mx-auto">
              <div className="flex items-center gap-3 bg-[#172337] border border-white/15 rounded-full px-5 py-3 focus-within:border-[#0847F5]">
                <Search className="w-4 h-4 text-[#94A3B8]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles…"
                  className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-[#94A3B8]"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {CATEGORIES.map((c) => {
                const isActive = active === c;
                return (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className={`text-xs sm:text-sm font-medium px-4 py-2 rounded-full border transition ${
                      isActive
                        ? "bg-[#FF9700] border-[#FF9700] text-[#0B1220] font-semibold"
                        : "bg-[#172337]/60 border-white/15 text-[#94A3B8] hover:text-white hover:border-[#0847F5]"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured */}
        {featured && (
          <section className="py-14 md:py-16 bg-[#F8FAFC]">
            <div className="car-container">
              <Link
                to={`/articles/${featured.slug}`}
                className="group grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-center rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm hover:border-[#0847F5] transition"
              >
                <div className="overflow-hidden rounded-xl aspect-[4/3] bg-[#0B1220]">
                  <img
                    src={featured.img}
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width={1200}
                    height={900}
                    decoding="async"
                    loading="eager"
                    // @ts-expect-error fetchpriority is valid
                    fetchpriority="high"
                  />
                </div>
                <div>
                  <span className="eyebrow-light">Featured · {featured.category}</span>
                  <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1220] group-hover:text-[#0847F5] transition-colors mt-3 leading-tight">
                    {featured.title}
                  </h2>
                  <p className="text-[#475569] text-base leading-relaxed mt-4">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-3 mt-6 text-xs text-[#64748B] tabular-nums">
                    <span>{featured.date}</span>
                    <span>·</span>
                    <span>{featured.readTime}</span>
                  </div>
                  <span className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-[#0847F5]">
                    Read article <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* Grid */}
        <section className="py-10 pb-20 bg-[#F8FAFC]">
          <div className="car-container">
            <div className="flex items-baseline justify-between mb-10 border-t border-[#E2E8F0] pt-8">
              <span className="eyebrow-light">More articles</span>
              <span className="text-xs font-medium text-[#64748B] tabular-nums">
                {isLoading
                  ? "Loading…"
                  : `${filtered.length} article${filtered.length === 1 ? "" : "s"}`}
              </span>
            </div>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
                    <div className="aspect-[16/10] bg-[#E2E8F0] rounded-xl animate-pulse" />
                    <div className="h-3.5 w-2/5 bg-[#E2E8F0] mt-5 rounded" />
                    <div className="h-5 w-4/5 bg-[#E2E8F0] mt-3 rounded" />
                    <div className="h-3.5 w-11/12 bg-[#E2E8F0] mt-2.5 rounded" />
                  </div>
                ))}
              </div>
            ) : rest.length === 0 && !featured ? (
              <div className="text-center py-20 text-[#64748B]">
                No articles match your search.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {rest.map((a) => (
                  <Link
                    key={a.id}
                    to={`/articles/${a.slug}`}
                    className="group block rounded-2xl bg-white border border-[#E2E8F0] p-5 hover:border-[#0847F5] transition shadow-sm"
                  >
                    <div className="overflow-hidden aspect-[16/10] bg-[#0B1220] rounded-xl">
                      <img
                        src={a.img}
                        alt={a.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                        width={800}
                        height={500}
                      />
                    </div>
                    <p className="eyebrow-light mt-5 mb-2">
                      {a.category} · {a.date}
                    </p>
                    <h3 className="font-heading text-xl font-bold text-[#0B1220] group-hover:text-[#0847F5] transition-colors leading-snug">
                      {a.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed mt-2.5 line-clamp-3">
                      {a.excerpt}
                    </p>
                    <span className="text-xs text-[#64748B] mt-3 inline-block tabular-nums">
                      {a.readTime}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#0B1220] text-[#F8FAFC] py-20">
          <div className="car-container text-center max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
              Ready to know what your car is really worth?
            </h2>
            <p className="text-[#94A3B8] text-base mt-4">
              Configure your vehicle details and get an instant, multi-factor estimate.
            </p>
            <Link to="/" className="btn-racing mt-8 inline-flex">
              <span>Get Free Valuation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Articles;
