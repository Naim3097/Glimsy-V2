import Link from "next/link";
import { influencers, products, productTypeBadge, conditionLabel, formatPrice } from "@/lib/data";
import FeedCarousel from "@/components/home/FeedCarousel";

const garmentCategories = [
  { name: "Abaya", color: "bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200" },
  { name: "Top", color: "bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200" },
  { name: "Skirt", color: "bg-pink-50 hover:bg-pink-100 text-pink-700 border-pink-200" },
  { name: "Scarf", color: "bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200" },
  { name: "Bottom", color: "bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200" },
];

const shopTypes = [
  { type: "preloved" as const, title: "Preloved", desc: "One-of-a-kind pieces from creators' own wardrobes", color: "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200" },
  { type: "own-brand" as const, title: "Creator Brands", desc: "Original products designed & sold by influencers", color: "bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200" },
  { type: "affiliate" as const, title: "Partner Picks", desc: "Curated favourites from brands creators trust", color: "bg-violet-50 hover:bg-violet-100 text-violet-700 border-violet-200" },
];

export default function HomePage() {
  const trendingProducts = products.slice(0, 4);
  const prelovedProducts = products.filter(p => p.productType === "preloved");
  const featuredCreators = influencers;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 px-4 sm:px-6 pt-20 pb-28">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-pink-200/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-rose-600 bg-rose-100 px-3.5 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
              Fashion by the people you follow
            </span>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-stone-900 leading-tight mb-6">
              Shop fashion{" "}
              <span className="text-rose-500 italic">the way</span>{" "}
              you follow
            </h1>

            <p className="text-lg text-stone-500 leading-relaxed mb-10 max-w-lg">
              Glimsy is a fashion marketplace built around creators you follow. Preloved gems, original brands, and curated picks — each with a personal styling note.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="#creators"
                className="px-8 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm transition-colors shadow-sm shadow-rose-200"
              >
                Explore Creators
              </Link>
              <Link
                href="#preloved"
                className="px-8 py-3.5 rounded-full border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold text-sm transition-colors"
              >
                Shop Preloved
              </Link>
              <Link
                href="#trending"
                className="px-8 py-3.5 rounded-full border border-stone-200 bg-white text-stone-700 hover:border-rose-300 hover:text-rose-500 font-semibold text-sm transition-colors"
              >
                Trending Now
              </Link>
            </div>
          </div>

          {/* Floating product cards — desktop only */}
          <div className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 gap-4 pointer-events-none">
            <div className="flex flex-col gap-4 translate-y-6">
              {[products[0], products[4]].map((p) => {
                const badge = productTypeBadge(p.productType);
                return (
                  <div key={p.id} className="w-44 rounded-2xl bg-white shadow-xl overflow-hidden pointer-events-auto">
                    <div className="relative">
                      <img src={p.image} alt={p.name} className="w-full h-36 object-cover" />
                      <span className={`absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded-full font-semibold ${badge.bg} ${badge.text}`}>{badge.label}</span>
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-semibold text-stone-800 leading-tight line-clamp-1">{p.name}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-xs text-rose-500 font-bold">{formatPrice(p.price)}</span>
                      {p.originalPrice && <span className="text-[10px] text-stone-400 line-through">{formatPrice(p.originalPrice)}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex flex-col gap-4 -translate-y-6">
              {[products[1], products[5]].map((p) => {
                const badge = productTypeBadge(p.productType);
                return (
                  <div key={p.id} className="w-44 rounded-2xl bg-white shadow-xl overflow-hidden pointer-events-auto">
                    <div className="relative">
                      <img src={p.image} alt={p.name} className="w-full h-36 object-cover" />
                      <span className={`absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded-full font-semibold ${badge.bg} ${badge.text}`}>{badge.label}</span>
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-semibold text-stone-800 leading-tight line-clamp-1">{p.name}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-xs text-rose-500 font-bold">{formatPrice(p.price)}</span>
                        {p.originalPrice && <span className="text-[10px] text-stone-400 line-through">{formatPrice(p.originalPrice)}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Social proof bar */}
      <div className="border-y border-rose-100 bg-rose-50/50 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm text-stone-500">
          {[
            { label: "Creator storefronts", value: "2,400+" },
            { label: "Verified products", value: "18,000+" },
            { label: "Happy customers", value: "140K+" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <span className="font-bold text-stone-800">{s.value}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Product Types */}
      <section id="categories" className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold text-stone-900 mb-3">Three ways to shop</h2>
          <p className="text-stone-400 max-w-lg mx-auto">Every product on Glimsy falls into one of three categories — each with a different story</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
          {shopTypes.map((st) => (
            <Link
              key={st.type}
              href="#trending"
              className={`group relative rounded-3xl border p-7 text-center transition-all hover:shadow-lg hover:-translate-y-1 ${st.color}`}
            >
              <h3 className="font-semibold text-lg mb-2">{st.title}</h3>
              <p className="text-sm opacity-75 leading-relaxed">{st.desc}</p>
            </Link>
          ))}
        </div>

        <div className="text-center mb-8">
          <h3 className="font-display text-2xl font-bold text-stone-900 mb-3">Shop by garment</h3>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {garmentCategories.map((cat) => (
            <Link
              key={cat.name}
              href="/#trending"
              className={`flex items-center gap-2.5 px-6 py-3.5 rounded-full border text-sm font-semibold transition-all ${cat.color}`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Preloved Finds */}
      <section id="preloved" className="py-20 bg-gradient-to-b from-emerald-50/60 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full mb-3">
                Sustainable Fashion
              </span>
              <h2 className="font-display text-4xl font-bold text-stone-900 mb-2">Preloved finds</h2>
              <p className="text-stone-400">One-of-a-kind pieces from creators&apos; own wardrobes. Once they&apos;re gone, they&apos;re gone.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {prelovedProducts.map((product) => {
              const badge = productTypeBadge(product.productType);
              return (
                <Link
                  key={product.id}
                  href={`/${influencers[0].username}/shop/${product.slug}`}
                  className="group rounded-2xl overflow-hidden bg-white border border-stone-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/5] bg-emerald-50 overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className={`absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full font-semibold ${badge.bg} ${badge.text}`}>{badge.label}</span>
                    <span className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full bg-amber-400 text-white font-semibold">Only 1</span>
                    {product.condition && (
                      <span className="absolute bottom-3 left-3 text-xs px-2.5 py-1 rounded-full bg-white/90 text-stone-600 font-medium border border-stone-200">
                        {conditionLabel(product.condition)}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-stone-400 mb-1">{product.brand}</p>
                    <h3 className="font-semibold text-stone-900 text-sm leading-tight line-clamp-2">{product.name}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="font-bold text-stone-900">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <>
                          <span className="text-xs text-stone-400 line-through">{formatPrice(product.originalPrice)}</span>
                          <span className="text-xs text-emerald-600 font-semibold">
                            Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Creators */}
      <section id="creators" className="py-20 bg-gradient-to-b from-rose-50/60 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-4xl font-bold text-stone-900 mb-2">Meet the creators</h2>
              <p className="text-stone-400">Women-led shops, curated with love</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCreators.map((creator) => (
              <Link
                key={creator.username}
                href={`/${creator.username}`}
                className="group rounded-3xl overflow-hidden bg-white border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-28 overflow-hidden">
                  <img
                    src={creator.cover}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="px-5 pb-5">
                  <div className="relative -mt-8 mb-3">
                    <img
                      src={creator.avatar}
                      alt={creator.name}
                      className="w-16 h-16 rounded-2xl object-cover border-4 border-white shadow-md"
                    />
                    {creator.verified && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-rose-500 rounded-full flex items-center justify-center shadow">
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <h3 className="font-semibold text-stone-900 text-base">{creator.name}</h3>
                  <p className="text-xs text-stone-400 mt-0.5 leading-tight line-clamp-2">{creator.tagline}</p>

                  <div className="flex items-center gap-2 mt-3 text-xs text-stone-400">
                    <span className="font-semibold text-stone-600">
                      {(creator.followers / 1000).toFixed(0)}K
                    </span>{" "}
                    followers
                    <span className="text-stone-200">&middot;</span>
                    <span className="font-semibold text-stone-600">{creator.products}</span>{" "}products
                  </div>

                  <div className="mt-4 w-full py-2 rounded-full bg-rose-50 group-hover:bg-rose-500 text-rose-500 group-hover:text-white text-xs font-semibold border border-rose-200 group-hover:border-rose-500 transition-all text-center">
                    Visit Shop
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products (Feed) */}
      <section id="trending" className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display text-4xl font-bold text-stone-900 mb-2">From the feed</h2>
            <p className="text-stone-400">Shop every look, straight from the creators</p>
          </div>
          <Link
            href="/amanina_zakaria/shop"
            className="hidden sm:inline-flex text-sm font-semibold text-rose-500 hover:text-rose-600 transition-colors"
          >
            View all 
          </Link>
        </div>

        <FeedCarousel />
      </section>

      {/* Why Glimsy */}
      <section className="py-20 bg-stone-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-4 block">
            Why Glimsy
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            Fashion with a face behind it
          </h2>
          <p className="text-stone-400 max-w-xl mx-auto mb-16">
            Every piece on Glimsy has been worn, styled, and recommended by a real creator — someone
            whose taste, values, and authenticity you already trust.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "Shop preloved",
                desc: "Unique pieces straight from creators' wardrobes. Sustainable, affordable, one-of-a-kind.",
              },
              {
                title: "Verified & authentic",
                desc: "Products are vetted for authenticity. No counterfeits, no mystery suppliers.",
              },
              {
                title: "Curator notes",
                desc: "Every product comes with a personal styling note — not just a product description.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-stone-800 p-7 bg-stone-900/50">
                <h3 className="font-semibold text-white text-lg mb-2">{item.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Creator CTA — Influencer recruitment */}
      <section id="become-creator" className="py-20 bg-gradient-to-br from-amber-50 via-rose-50 to-pink-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-white border border-rose-100 shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-10 md:p-14 flex flex-col justify-center">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-amber-600 bg-amber-100 px-3 py-1.5 rounded-full mb-5 w-fit">
                  For Influencers & Creators
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 mb-4 leading-tight">
                  Turn your influence into income
                </h2>
                <p className="text-stone-500 leading-relaxed mb-6">
                  Sell your preloved pieces, launch your own brand, or earn commission on products you genuinely love. Glimsy gives you a storefront, inventory tools, and a community — all from one app.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    "Sell 3 ways: preloved, own brand, affiliate",
                    "Simple inventory management from your phone",
                    "Get paid directly — transparent commissions",
                    "Your own branded storefront on Glimsy",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-stone-600">
                      <span className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-bold shrink-0"></span>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/auth/signup"
                    className="px-8 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm transition-colors shadow-sm shadow-rose-200"
                  >
                    Apply as Creator
                  </Link>
                  <button className="px-8 py-3.5 rounded-full border border-stone-200 text-stone-600 font-semibold text-sm hover:border-rose-300 hover:text-rose-500 transition-colors">
                    Download Creator App
                  </button>
                </div>
              </div>

              <div className="hidden md:block relative bg-gradient-to-br from-rose-100 to-amber-100">
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
                    {influencers.slice(0, 4).map((c) => (
                      <div key={c.username} className="rounded-2xl bg-white shadow-lg p-3 flex flex-col items-center text-center">
                        <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-xl object-cover mb-2" />
                        <p className="text-xs font-semibold text-stone-800 line-clamp-1">{c.name}</p>
                        <p className="text-[10px] text-stone-400 mt-0.5">{(c.totalSales / 1000).toFixed(1)}K sales</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-rose-500 to-pink-500">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-3">Stay in style</h2>
          <p className="text-rose-100 mb-8">
            New drops, creator looks, preloved alerts, and exclusive deals — straight to your inbox.
          </p>
          <form className="flex gap-3 max-w-md mx-auto" action="#">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 rounded-full px-5 py-3 text-sm outline-none bg-white/20 text-white placeholder-rose-200 border border-white/30 focus:border-white transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-white text-rose-500 font-semibold text-sm hover:bg-rose-50 transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
