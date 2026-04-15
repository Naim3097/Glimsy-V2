import Link from "next/link";
import { influencers, products, productTypeBadge, conditionLabel, formatPrice } from "@/lib/data";
import { notFound } from "next/navigation";
import InstagramCarousel from "@/components/profile/InstagramCarousel";
import ReelCard from "@/components/profile/ReelCard";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const influencer = influencers.find((i) => i.username === username);

  if (!influencer) notFound();

  const shopProducts = products.slice(0, 4);
  const prelovedCount = products.filter(p => p.productType === "preloved").length;
  const ownBrandCount = products.filter(p => p.productType === "own-brand").length;
  const affiliateCount = products.filter(p => p.productType === "affiliate").length;

  return (
    <div className="bg-white min-h-screen">
      {/* Cover */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={influencer.cover}
          alt="Cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Profile header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="relative -mt-16 sm:-mt-20 mb-6 flex items-end gap-5">
          <div className="relative shrink-0">
            <img
              src={influencer.avatar}
              alt={influencer.name}
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl object-cover border-4 border-white shadow-xl"
            />
            {influencer.verified && (
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center border-2 border-white shadow">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            )}
          </div>

          <div className="pb-2 min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
              {influencer.name}
            </h1>
            <p className="text-sm text-stone-500 mt-0.5">{influencer.tagline}</p>
          </div>

          <div className="hidden sm:flex items-center gap-3 ml-auto pb-2 shrink-0">
            <Link
              href={`/${username}/shop`}
              className="px-6 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold transition-colors shadow-sm"
            >
              Visit Shop
            </Link>
            <button className="px-6 py-2.5 rounded-full border border-stone-200 hover:border-rose-300 hover:text-rose-500 text-stone-600 text-sm font-semibold transition-colors">
              Follow
            </button>
          </div>
        </div>

        {/* Mobile CTAs */}
        <div className="flex sm:hidden gap-3 mb-6">
          <Link
            href={`/${username}/shop`}
            className="flex-1 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold transition-colors text-center"
          >
            Visit Shop
          </Link>
          <button className="flex-1 py-2.5 rounded-full border border-stone-200 text-stone-600 text-sm font-semibold">
            Follow
          </button>
        </div>

        {/* Stats */}
        <div className="flex gap-8 mb-8 pb-6 border-b border-stone-100">
          {[
            { label: "Followers", value: `${(influencer.followers / 1000).toFixed(0)}K` },
            { label: "Products", value: influencer.products },
            { label: "Sales", value: `${(influencer.totalSales / 1000).toFixed(1)}K` },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-2xl font-bold text-stone-900">{s.value}</p>
              <p className="text-xs text-stone-400 mt-0.5">{s.label}</p>
            </div>
          ))}

          {/* Socials */}
          <div className="ml-auto hidden sm:flex items-center gap-3">
            {influencer.socials.instagram && (
              <a href={`https://instagram.com/${influencer.socials.instagram}`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-full bg-stone-100 hover:bg-rose-100 hover:text-rose-600 text-stone-500 font-medium transition-colors">
                Instagram
              </a>
            )}
            {influencer.socials.tiktok && (
              <a href={`https://tiktok.com/@${influencer.socials.tiktok}`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-full bg-stone-100 hover:bg-rose-100 hover:text-rose-600 text-stone-500 font-medium transition-colors">
                TikTok
              </a>
            )}
            {influencer.socials.youtube && (
              <a href="#" className="text-xs px-3 py-1.5 rounded-full bg-stone-100 hover:bg-rose-100 hover:text-rose-600 text-stone-500 font-medium transition-colors">
                YouTube
              </a>
            )}
          </div>
        </div>

        {/* Bio + Instagram carousel */}
        <div className="mb-10 max-w-2xl">
          <p className="text-stone-600 leading-relaxed">{influencer.bio}</p>
        </div>

        <InstagramCarousel
          photos={influencer.instagramPhotos}
          handle={influencer.socials.instagram ?? influencer.username}
        />

        {/* Her Looks — reels */}
        {influencer.reels && influencer.reels.length > 0 && (
          <div className="mb-10">
            <h2 className="font-display text-lg font-bold text-stone-900 mb-4">Her Looks</h2>
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x">
              {influencer.reels.map((reel, i) => (
                <ReelCard key={i} thumb={reel.thumb} video={reel.video} title={reel.title} />
              ))}
            </div>
          </div>
        )}

        {/* Product Type Tabs */}
        <div className="mb-8">
          <div className="flex gap-3 overflow-x-auto pb-1">
            {[
              { label: "All", count: influencer.products },
              { label: "Preloved", count: prelovedCount, },
              { label: "Her Brand", count: ownBrandCount, },
              { label: "Partner Picks", count: affiliateCount, },
            ].map((tab) => (
              <Link
                key={tab.label}
                href={`/${username}/shop`}
                className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-200 text-sm font-medium text-stone-500 hover:border-rose-300 hover:text-rose-500 transition-colors"
              >
                {tab.label}
                <span className="text-xs text-stone-400">({tab.count})</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Featured products */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-7">
          <h2 className="font-display text-2xl font-bold text-stone-900">
            {influencer.name.split(" ")[0]}&apos;s picks
          </h2>
          <Link
            href={`/${username}/shop`}
            className="text-sm font-semibold text-rose-500 hover:text-rose-600 transition-colors"
          >
            See all {influencer.products} products →
          </Link>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x">
          {shopProducts.map((product) => {
            const badge = productTypeBadge(product.productType);
            return (
              <Link
                key={product.id}
                href={`/${username}/shop/${product.slug}`}
                className="group rounded-2xl overflow-hidden bg-white border border-stone-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 min-w-[200px] sm:flex-1 snap-start shrink-0"
              >
                <div className="relative aspect-[4/5] bg-rose-50 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className={`absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full font-semibold ${badge.bg} ${badge.text}`}>
                    {badge.label}
                  </span>
                  {product.productType === "preloved" && (
                    <span className="absolute top-3 right-3 text-xs px-2 py-1 rounded-full bg-amber-400 text-white font-semibold">Only 1</span>
                  )}
                  {product.condition && (
                    <span className="absolute bottom-3 left-3 text-xs px-2 py-1 rounded-full bg-white/90 text-stone-600 font-medium border border-stone-200">
                      {conditionLabel(product.condition)}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs text-stone-400 mb-1">{product.brand}</p>
                  <h3 className="font-semibold text-stone-900 text-sm leading-tight line-clamp-2">{product.name}</h3>
                  <div className="flex items-center justify-between mt-3">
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

      {/* About / Story */}
      <div className="bg-amber-50/60 border-y border-amber-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 flex flex-col md:flex-row gap-10 items-center">
          <img
            src={influencer.avatar}
            alt={influencer.name}
            className="w-32 h-32 rounded-3xl object-cover shadow-lg shrink-0"
          />
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-600 block mb-3">
              Her Story
            </span>
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-3">
              Why I created this shop
            </h2>
            <p className="text-stone-600 leading-relaxed">{influencer.story}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
