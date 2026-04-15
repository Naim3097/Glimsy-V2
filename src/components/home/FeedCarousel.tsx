import Link from "next/link";
import { influencers, products, productTypeBadge, conditionLabel, formatPrice } from "@/lib/data";

const ITEMS = products.map((product, i) => ({
  product,
  influencer: influencers[i % influencers.length],
}));

export default function FeedCarousel() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
      {ITEMS.map(({ product, influencer }) => {
        const badge = productTypeBadge(product.productType);
        const productUrl = `/${influencer.username}/shop/${product.slug}`;

        return (
          <Link
            key={product.id}
            href={productUrl}
            className="group rounded-2xl overflow-hidden bg-white border border-stone-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            {/* Product image */}
            <div className="relative aspect-[4/5] bg-rose-50 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span
                className={`absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full font-semibold ${badge.bg} ${badge.text}`}
              >
                {badge.label}
              </span>
              {product.productType === "preloved" && (
                <span className="absolute top-3 right-3 text-xs px-2 py-1 rounded-full bg-amber-400 text-white font-semibold">
                  Only 1
                </span>
              )}
              {product.condition && (
                <span className="absolute bottom-3 left-3 text-xs px-2 py-1 rounded-full bg-white/90 text-stone-600 font-medium border border-stone-200">
                  {conditionLabel(product.condition)}
                </span>
              )}
            </div>

            {/* Product info */}
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <img
                  src={influencer.avatar}
                  alt={influencer.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span className="text-[11px] text-stone-400 truncate">
                  @{influencer.username}
                </span>
              </div>

              <p className="text-xs text-stone-400 mb-0.5">{product.brand}</p>
              <h3 className="font-semibold text-stone-900 text-sm leading-tight line-clamp-2 min-h-[2.5rem]">
                {product.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="font-bold text-stone-900">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-xs text-stone-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
