import Link from "next/link";
import { influencers, products, formatPrice } from "@/lib/data";

const suggestedProducts = products.slice(1, 4);
const influencer = influencers[0];

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ "order-id": string }>;
}) {
  const { "order-id": orderId } = await params;
  const estimatedDelivery = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(
    "en-GB",
    { weekday: "long", day: "numeric", month: "long" }
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Confirmation hero */}
      <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 pt-16 pb-20 px-4 sm:px-6 text-center">
        <div className="max-w-lg mx-auto">
          {/* Animated checkmark */}
          <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-emerald-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-bold text-stone-900 mb-3">
            Order Confirmed!
          </h1>
          <p className="text-stone-500 text-lg mb-6">
            Thank you for your order. We&apos;re getting it ready for you.
          </p>

          <div className="inline-flex items-center gap-2 bg-white border border-stone-200 rounded-full px-5 py-2.5 text-sm">
            <span className="text-stone-400">Order</span>
            <span className="font-bold text-stone-800 font-mono">#{orderId}</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        {/* Influencer Thank You Note */}
        <div className="relative bg-amber-50 border border-amber-200 rounded-3xl p-7 sm:p-8">
          <div className="absolute -top-5 left-8">
            <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </div>
          </div>

          <div className="flex items-start gap-4 mt-2">
            <img
              src={influencer.avatar}
              alt={influencer.name}
              className="w-14 h-14 rounded-2xl object-cover shadow-md shrink-0"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 mb-1">
                A note from {influencer.name}
              </p>
              <p className="font-display text-lg sm:text-xl font-bold text-stone-900 mb-3">
                &ldquo;You&apos;re going to love this.&rdquo;
              </p>
              <p className="text-stone-600 text-sm leading-relaxed">
                Thank you so much for trusting my recommendations — it genuinely means the world to
                me. I only share products I believe in, and I really think you&apos;re going to see a
                difference. If you have any questions or want to share your results, come find me on
                Instagram. I&apos;d love to hear from you! </p>
              <div className="flex items-center gap-3 mt-4">
                <span className="text-sm font-semibold text-stone-700">{influencer.name}</span>
                {influencer.verified && (
                  <div className="w-4 h-4 bg-rose-500 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Order details */}
        <div className="rounded-2xl border border-stone-100 overflow-hidden">
          <div className="bg-stone-50 px-6 py-4 border-b border-stone-100">
            <h2 className="font-semibold text-stone-800">Order Details</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-400 font-semibold mb-1">Order ID</p>
                <p className="font-mono font-semibold text-stone-700">#{orderId}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-400 font-semibold mb-1">Date</p>
                <p className="font-semibold text-stone-700">
                  {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-400 font-semibold mb-1">Est. Delivery</p>
                <p className="font-semibold text-stone-700">{estimatedDelivery}</p>
              </div>
            </div>
          </div>
        </div>

        {/* What happens next */}
        <div className="rounded-2xl border border-stone-100 overflow-hidden">
          <div className="bg-stone-50 px-6 py-4 border-b border-stone-100">
            <h2 className="font-semibold text-stone-800">What happens next</h2>
          </div>
          <div className="p-6">
            <div className="space-y-0">
              {[
                {
                  step: "Order Confirmed",
                  detail: "We&apos;ve received your order and are processing it now.",
                  status: "done",
                },
                {
                  step: "Processing",
                  detail: "Your items are being carefully packed.",
                  status: "active",
                },
                {
                  step: "Shipped",
                  detail: "You&apos;ll receive a tracking link via email.",
                  status: "pending",
                },
                {
                  step: "Delivered",
                  detail: estimatedDelivery,
                  status: "pending",
                },
              ].map((t, i) => (
                <div key={t.step} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs border-2 ${
                        t.status === "done"
                          ? "bg-emerald-500 border-emerald-500 text-white"
                          : t.status === "active"
                          ? "bg-rose-500 border-rose-500 text-white"
                          : "bg-white border-stone-200 text-stone-300"
                      }`}
                    >
                      {t.status === "done" ? "" : i + 1}
                    </div>
                    {i < 3 && (
                      <div
                        className={`w-0.5 h-8 mt-1 ${
                          t.status === "done" ? "bg-emerald-300" : "bg-stone-100"
                        }`}
                      />
                    )}
                  </div>
                  <div className="pb-5">
                    <p
                      className={`font-semibold text-sm mb-0.5 ${
                        t.status === "done"
                          ? "text-emerald-700"
                          : t.status === "active"
                          ? "text-rose-600"
                          : "text-stone-300"
                      }`}
                    >
                      {t.step}
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: t.detail.replace(/&apos;/g, "'") }}
                      style={{ color: t.status === "pending" ? "#d6d3d1" : "#78716c" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Email confirmation */}
        <div className="flex items-center gap-3 p-5 rounded-2xl bg-blue-50 border border-blue-100 text-sm text-blue-700">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          A confirmation email with your order details has been sent to your inbox.
        </div>

        {/* Follow & share */}
        <div className="rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 p-7 text-white text-center">
          <h2 className="font-display text-2xl font-bold mb-2">
            Follow {influencer.name.split(" ")[0]} for more
          </h2>
          <p className="text-rose-100 text-sm mb-6">
            Get first access to new drops and daily style inspiration
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={`/${influencer.username}`}
              className="px-6 py-2.5 rounded-full bg-white text-rose-500 font-semibold text-sm hover:bg-rose-50 transition-colors"
            >
              Follow on Glimsy
            </Link>
            {influencer.socials.instagram && (
              <a
                href={`https://instagram.com/${influencer.socials.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full border-2 border-white/50 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                Instagram
              </a>
            )}
          </div>
        </div>

        {/* Suggested products */}
        <div>
          <h2 className="font-display text-2xl font-bold text-stone-900 mb-6">
            You might also love
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {suggestedProducts.map((product) => (
              <Link
                key={product.id}
                href={`/${influencer.username}/shop/${product.slug}`}
                className="group rounded-2xl overflow-hidden border border-stone-100 hover:border-rose-100 hover:shadow-md transition-all bg-white"
              >
                <div className="aspect-square bg-rose-50 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3">
                  <p className="font-semibold text-stone-900 text-xs leading-tight line-clamp-2">
                    {product.name}
                  </p>
                  <p className="font-bold text-rose-500 text-sm mt-1">{formatPrice(product.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-stone-100">
          <Link
            href="/"
            className="flex-1 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm text-center transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href={`/${influencer.username}/shop`}
            className="flex-1 py-3.5 rounded-full border-2 border-stone-200 hover:border-rose-300 text-stone-600 hover:text-rose-500 font-semibold text-sm text-center transition-all"
          >
            Back to {influencer.name.split(" ")[0]}&apos;s Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
