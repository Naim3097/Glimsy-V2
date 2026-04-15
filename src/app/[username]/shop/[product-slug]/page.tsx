"use client";

import Link from "next/link";
import { influencers, products, productTypeBadge, conditionLabel, formatPrice } from "@/lib/data";
import { notFound } from "next/navigation";
import { useState, use } from "react";
import { useCart } from "@/context/CartContext";

export default function ProductPage({
  params,
}: {
  params: Promise<{ username: string; "product-slug": string }>;
}) {
  const { username, "product-slug": productSlug } = use(params);

  const influencer = influencers.find((i) => i.username === username);
  const product = products.find((p) => p.slug === productSlug);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const { addItem } = useCart();

  if (!influencer || !product) notFound();

  // TypeScript guard — notFound() throws, so these are always defined beyond this point
  const resolvedProduct = product!;
  const resolvedInfluencer = influencer!;

  const relatedProducts = products.filter((p) => p.id !== resolvedProduct.id).slice(0, 3);

  function handleAddToCart() {
    const variantStr = Object.entries(selectedVariants)
      .map(([k, v]) => `${k}: ${v}`)
      .join(", ");

    addItem({
      productId: resolvedProduct.id,
      slug: resolvedProduct.slug,
      name: resolvedProduct.name,
      brand: resolvedProduct.brand,
      price: resolvedProduct.price,
      image: resolvedProduct.image,
      quantity,
      variant: variantStr || undefined,
      influencerName: resolvedInfluencer.name,
      influencerUsername: resolvedInfluencer.username,
    });

    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <nav className="flex items-center gap-1.5 text-xs text-stone-400">
          <Link href="/" className="hover:text-rose-500 transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/${username}`} className="hover:text-rose-500 transition-colors">{influencer.name}</Link>
          <span>/</span>
          <Link href={`/${username}/shop`} className="hover:text-rose-500 transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-stone-600 line-clamp-1">{product.name}</span>
        </nav>
      </div>

      {/* Product main */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden bg-rose-50">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === i
                        ? "border-rose-500 shadow-md"
                        : "border-stone-200 hover:border-rose-300"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="flex flex-col gap-6">
            {/* Brand + labels */}
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm text-stone-400">{product.brand}</span>
              {(() => {
                const badge = productTypeBadge(product.productType);
                return (
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${badge.bg} ${badge.text}`}>
                    {badge.label}
                  </span>
                );
              })()}
              {product.condition && (
                <span className="text-xs px-2.5 py-1 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 font-medium">
                  {conditionLabel(product.condition)}
                </span>
              )}
              {product.productType === "preloved" && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 font-semibold border border-amber-200">
                  Only 1 available
                </span>
              )}
            </div>

            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 leading-tight mb-4">
                {product.name}
              </h1>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-bold text-stone-900">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-stone-400 line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="text-sm px-2.5 py-1 rounded-full bg-rose-100 text-rose-600 font-semibold">
                    Save {formatPrice(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>

            {/* Curator Note */}
            <div className="relative bg-amber-50 border border-amber-200 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <img
                  src={influencer.avatar}
                  alt={influencer.name}
                  className="w-10 h-10 rounded-xl object-cover shrink-0 mt-0.5"
                />
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-stone-700">{influencer.name}</span>
                    <span className="text-xs text-amber-600 font-medium">says</span>
                    {influencer.verified && (
                      <div className="w-4 h-4 bg-rose-500 rounded-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed italic">
                    &ldquo;{product.curatorNote}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Variant selectors */}
            {product.variants.map((v) => (
              <div key={v.label}>
                <p className="text-sm font-semibold text-stone-700 mb-3">{v.label}</p>
                <div className="flex flex-wrap gap-2">
                  {v.options.map((option) => (
                    <button
                      key={option}
                      onClick={() =>
                        setSelectedVariants((prev) => ({ ...prev, [v.label]: option }))
                      }
                      className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                        selectedVariants[v.label] === option
                          ? "border-rose-500 bg-rose-500 text-white shadow-sm"
                          : "border-stone-200 bg-white text-stone-600 hover:border-rose-300"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 bg-stone-100 rounded-full px-2 py-1.5">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center text-stone-500 hover:text-rose-500 font-bold text-lg transition-colors"
                >
                  −
                </button>
                <span className="w-8 text-center font-semibold text-stone-800">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center text-stone-500 hover:text-rose-500 font-bold text-lg transition-colors"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 rounded-full font-semibold text-sm transition-all ${
                  addedFeedback
                    ? "bg-emerald-500 text-white"
                    : "bg-rose-500 hover:bg-rose-600 text-white shadow-sm shadow-rose-200"
                }`}
              >
                {addedFeedback ? "Added to Bag" : "Add to Bag"}
              </button>
            </div>

            {/* Buy now */}
            {product.productType === "affiliate" && product.affiliateUrl ? (
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full border-2 border-violet-200 hover:border-violet-400 bg-violet-50 text-violet-700 hover:text-violet-600 font-semibold text-sm text-center transition-all"
              >
                Shop on Partner Site →
              </a>
            ) : (
              <Link
                href="/checkout"
                className="w-full py-3.5 rounded-full border-2 border-stone-200 hover:border-rose-400 text-stone-700 hover:text-rose-500 font-semibold text-sm text-center transition-all"
              >
                Buy Now
              </Link>
            )}

            {/* Preloved notice */}
            {product.productType === "preloved" && (
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                <div>
                  <p className="text-sm font-semibold text-emerald-800">Preloved — one‑of‑a‑kind</p>
                  <p className="text-xs text-emerald-600 mt-0.5">
                    This item is unique and cannot be restocked once sold. Final sale — no returns.
                  </p>
                </div>
              </div>
            )}

            {/* Affiliate disclosure */}
            {product.productType === "affiliate" && (
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-violet-50 border border-violet-100">
                <div>
                  <p className="text-sm font-semibold text-violet-800">Partner Pick</p>
                  <p className="text-xs text-violet-600 mt-0.5">
                    {influencer.name} earns a commission when you shop through this link. You pay the same price.
                  </p>
                </div>
              </div>
            )}

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3">
              {["Free Returns", "Authentic Guarantee", "Secure Checkout"].map((badge) => (
                <span
                  key={badge}
                  className="flex items-center gap-1.5 text-xs text-stone-400"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="none" stroke="#a8a29e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {product.benefits.map((b) => (
            <div
              key={b}
              className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-rose-50 border border-rose-100"
            >
              <span className="text-rose-400 text-base"></span>
              <span className="text-xs font-medium text-stone-600">{b}</span>
            </div>
          ))}
        </div>

        {/* Details tabs */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-xl font-bold text-stone-900 mb-4">About this product</h2>
            <p className="text-stone-600 leading-relaxed text-sm">{product.description}</p>

            {product.styledFor.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">
                  Styled for
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.styledFor.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 rounded-full bg-rose-50 border border-rose-100 text-xs font-medium text-rose-600"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        <div className="mt-20">
          <h2 className="font-display text-2xl font-bold text-stone-900 mb-8">
            More from {influencer.name.split(" ")[0]}&apos;s shop
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {relatedProducts.map((p) => (
              <Link
                key={p.id}
                href={`/${username}/shop/${p.slug}`}
                className="group rounded-2xl overflow-hidden bg-white border border-stone-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-0.5"
              >
                <div className="aspect-[4/5] bg-rose-50 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xs text-stone-400">{p.brand}</p>
                    {(() => {
                      const b = productTypeBadge(p.productType);
                      return (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${b.bg} ${b.text}`}>
                          {b.label}
                        </span>
                      );
                    })()}
                  </div>
                  <h3 className="font-semibold text-stone-900 text-sm leading-tight line-clamp-2">{p.name}</h3>
                  <p className="font-bold text-stone-900 mt-2">{formatPrice(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-rose-100 px-4 py-3 flex items-center gap-3 z-30 shadow-xl">
        <div>
          <p className="font-semibold text-stone-900 text-sm line-clamp-1">{product.name}</p>
          <p className="font-bold text-rose-500">{formatPrice(product.price)}</p>
        </div>
        <button
          onClick={handleAddToCart}
          className={`ml-auto px-8 py-3 rounded-full font-semibold text-sm transition-all shrink-0 ${
            addedFeedback
              ? "bg-emerald-500 text-white"
              : "bg-rose-500 hover:bg-rose-600 text-white"
          }`}
        >
          {addedFeedback ? "Added" : "Add to Bag"}
        </button>
      </div>
    </div>
  );
}
