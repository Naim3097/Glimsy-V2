"use client";

import Link from "next/link";
import { influencers, products, productTypeBadge, conditionLabel, formatPrice } from "@/lib/data";
import type { ProductType } from "@/lib/data";
import { notFound } from "next/navigation";
import { useState, use } from "react";

const categories = ["All", "Abaya", "Top", "Skirt", "Scarf", "Bottom"];
const typeFilters: { label: string; value: "all" | ProductType }[] = [
  { label: "All Types", value: "all", },
  { label: "Preloved", value: "preloved", },
  { label: "Her Brand", value: "own-brand", },
  { label: "Partner Picks", value: "affiliate", },
];
const sortOptions = [
  { label: "Best Selling", value: "best" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

export default function ShopPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = use(params);
  const influencer = influencers.find((i) => i.username === username);

  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState<"all" | ProductType>("all");
  const [sort, setSort] = useState("best");
  const [showFilters, setShowFilters] = useState(false);

  if (!influencer) notFound();

  const filtered = products
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => activeType === "all" || p.productType === activeType);

  return (
    <div className="bg-white min-h-screen">
      {/* Shop header */}
      <div className="bg-gradient-to-r from-rose-50 to-pink-50 border-b border-rose-100 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <img
            src={influencer.avatar}
            alt={influencer.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md shrink-0"
          />
          <div className="flex-1 min-w-0">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs text-stone-400 mb-2">
              <Link href="/" className="hover:text-rose-500 transition-colors">Home</Link>
              <span>/</span>
              <Link href={`/${username}`} className="hover:text-rose-500 transition-colors">{influencer.name}</Link>
              <span>/</span>
              <span className="text-stone-600">Shop</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-stone-900">
              {influencer.name}&apos;s Shop
            </h1>
            <p className="text-sm text-stone-500 mt-0.5 line-clamp-1">{influencer.tagline}</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-sm text-stone-400">
              <span className="font-semibold text-stone-700">{products.length}</span> products
            </span>
            <Link
              href={`/${username}`}
              className="text-sm font-semibold text-rose-500 hover:text-rose-600 transition-colors"
            >
              ← Profile
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Filter bar */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Category tabs */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1 w-full sm:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-rose-500 text-white shadow-sm"
                      : "bg-stone-100 text-stone-500 hover:bg-rose-50 hover:text-rose-500"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort + Filter toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-stone-200 text-sm font-medium text-stone-500 hover:border-rose-300 hover:text-rose-500 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/>
                </svg>
                Filters
              </button>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="px-4 py-2 rounded-full border border-stone-200 text-sm font-medium text-stone-600 bg-white outline-none hover:border-rose-300 transition-colors cursor-pointer"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Product type filter */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {typeFilters.map((tf) => (
              <button
                key={tf.value}
                onClick={() => setActiveType(tf.value)}
                className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                  activeType === tf.value
                    ? tf.value === "preloved" ? "bg-emerald-500 text-white border-emerald-500"
                    : tf.value === "own-brand" ? "bg-rose-500 text-white border-rose-500"
                    : tf.value === "affiliate" ? "bg-violet-500 text-white border-violet-500"
                    : "bg-stone-800 text-white border-stone-800"
                    : "bg-white text-stone-500 border-stone-200 hover:border-rose-300 hover:text-rose-500"
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="mb-8 p-5 rounded-2xl border border-stone-100 bg-rose-50/30">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Price Range</p>
                <div className="flex gap-2">
                  {["Under RM 50", "RM 50–100", "RM 100+"].map((r) => (
                    <button key={r} className="px-3 py-1.5 rounded-full border border-stone-200 bg-white text-xs font-medium text-stone-500 hover:border-rose-300 hover:text-rose-500 transition-colors">
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Size Range</p>
                <div className="flex flex-wrap gap-2">
                  {["XS/S", "M/L", "XL/XXL", "Extended Sizes"].map((s) => (
                    <button key={s} className="px-3 py-1.5 rounded-full border border-stone-200 bg-white text-xs font-medium text-stone-500 hover:border-rose-300 hover:text-rose-500 transition-colors">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Product Type</p>
                <div className="flex gap-2">
                  {["Her Brand", "Curated Pick"].map((t) => (
                    <button key={t} className="px-3 py-1.5 rounded-full border border-stone-200 bg-white text-xs font-medium text-stone-500 hover:border-rose-300 hover:text-rose-500 transition-colors">
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results count */}
        <p className="text-sm text-stone-400 mb-6">
          Showing <span className="font-semibold text-stone-600">{filtered.length}</span> products
        </p>

        {/* Product grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((product) => {
            const badge = productTypeBadge(product.productType);
            return (
              <Link
                key={product.id}
                href={`/${username}/shop/${product.slug}`}
                className="group rounded-2xl overflow-hidden bg-white border border-stone-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/5] bg-rose-50 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className={`absolute bottom-3 left-3 text-xs px-2 py-1 rounded-full font-semibold ${badge.bg} ${badge.text}`}>
                    {badge.label}
                  </span>
                  {product.productType === "preloved" && (
                    <span className="absolute bottom-3 right-3 text-xs px-2 py-1 rounded-full bg-amber-400 text-white font-semibold">
                      Only 1
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="absolute top-3 left-3 text-xs px-2 py-1 rounded-full bg-amber-400 text-white font-semibold">
                      Sale
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs text-stone-400 mb-1 truncate">{product.brand}</p>
                <h3 className="font-semibold text-stone-900 text-sm leading-tight line-clamp-2 min-h-[2.5rem]">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-stone-900">{formatPrice(product.price)}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-stone-400 line-through">{formatPrice(product.originalPrice)}</span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
