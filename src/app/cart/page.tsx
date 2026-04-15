"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { products, influencers, productTypeBadge, formatPrice } from "@/lib/data";

const upsellProducts = products.slice(4, 7);

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, itemCount } = useCart();

  const shipping = total > 150 ? 0 : 8;
  const orderTotal = total + shipping;

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="border-b border-stone-100 py-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="font-display text-4xl font-bold text-stone-900 mb-1">Your Bag</h1>
          <p className="text-stone-400 text-sm">{itemCount} item{itemCount !== 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {items.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-24 text-center gap-6">
            <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center text-rose-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-stone-800 mb-2">Your bag is empty</h2>
              <p className="text-stone-400">Discover products from your favourite creators</p>
            </div>
            <Link
              href="/"
              className="px-8 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-1">
              {/* Group by influencer */}
              {(() => {
                const groups = items.reduce<Record<string, typeof items>>(
                  (acc, item) => {
                    const key = item.influencerUsername;
                    if (!acc[key]) acc[key] = [];
                    acc[key].push(item);
                    return acc;
                  },
                  {}
                );

                return Object.entries(groups).map(([username, groupItems]) => (
                  <div key={username} className="mb-8">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xs font-semibold uppercase tracking-widest text-rose-500">
                        {groupItems[0].influencerName}&apos;s Shop
                      </span>
                    </div>

                    <div className="space-y-4">
                      {groupItems.map((item) => {
                        const fullProduct = products.find((p) => p.id === item.productId);
                        const isPreloved = fullProduct?.productType === "preloved";
                        const badge = fullProduct ? productTypeBadge(fullProduct.productType) : null;

                        return (
                        <div
                          key={item.id}
                          className="flex gap-4 p-4 rounded-2xl border border-stone-100 hover:border-rose-100 bg-white transition-colors"
                        >
                          <div className="w-24 h-28 rounded-xl overflow-hidden bg-rose-50 shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <div className="flex items-center gap-2 mb-0.5">
                                  <p className="font-semibold text-stone-900 leading-tight">{item.name}</p>
                                  {badge && (
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${badge.bg} ${badge.text}`}>
                                      {badge.label}
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm text-stone-400 mt-0.5">{item.brand}</p>
                                {item.variant && (
                                  <p className="text-xs text-stone-400 mt-1 bg-stone-50 px-2.5 py-1 rounded-full inline-block border border-stone-100">
                                    {item.variant}
                                  </p>
                                )}
                                {isPreloved && (
                                  <p className="text-[11px] text-emerald-600 mt-1.5">
                                    Unique preloved item — final sale
                                  </p>
                                )}
                              </div>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="p-1.5 text-stone-300 hover:text-rose-400 transition-colors rounded-lg hover:bg-rose-50 shrink-0"
                                aria-label="Remove"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                  <path d="M18 6 6 18M6 6l12 12"/>
                                </svg>
                              </button>
                            </div>

                            <div className="flex items-center justify-between mt-4">
                              {isPreloved ? (
                                <span className="text-xs text-stone-400 italic">Qty: 1</span>
                              ) : (
                              <div className="flex items-center gap-1 bg-stone-100 rounded-full px-2 py-1">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-rose-500 font-bold text-base transition-colors"
                                >
                                  −
                                </button>
                                <span className="w-6 text-center font-semibold text-stone-700 text-sm">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-rose-500 font-bold text-base transition-colors"
                                >
                                  +
                                </button>
                              </div>
                              )}
                              <p className="font-bold text-stone-900">
                                {formatPrice(item.price * item.quantity)}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                      })}
                    </div>
                  </div>
                ));
              })()}

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 pt-4 mt-4 border-t border-stone-100">
                {[
                  "Free 30-day returns",
                  "Secure checkout",
                  "Authentic products",
                ].map((text) => (
                  <div key={text} className="flex items-center gap-2 text-sm text-stone-400">
                    <span className="text-emerald-500">&#10003;</span>
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-stone-100 bg-stone-50/50 p-6 space-y-5">
                <h2 className="font-display text-xl font-bold text-stone-900">Order Summary</h2>

                {/* Promo code */}
                <div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo code"
                      className="flex-1 rounded-xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-rose-400 transition-colors bg-white"
                    />
                    <button className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-900 text-white text-sm font-semibold transition-colors">
                      Apply
                    </button>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal ({itemCount} items)</span>
                    <span className="font-semibold text-stone-800">{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? "text-emerald-600 font-semibold" : "font-semibold text-stone-800"}>
                      {shipping === 0 ? "FREE" : formatPrice(shipping)}
                    </span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-xs text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
                      You qualify for free shipping!
                    </p>
                  )}
                  {shipping > 0 && (
                    <p className="text-xs text-stone-400">
                      Add {formatPrice(150 - total)} more for free shipping
                    </p>
                  )}
                </div>

                <div className="border-t border-stone-200 pt-4 flex justify-between">
                  <span className="font-bold text-stone-900">Total</span>
                  <span className="font-display font-bold text-xl text-stone-900">
                    {formatPrice(orderTotal)}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full bg-rose-500 hover:bg-rose-600 text-white text-center py-4 rounded-full font-semibold text-sm transition-colors shadow-sm shadow-rose-100"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  href="/"
                  className="block text-center text-sm text-stone-400 hover:text-rose-500 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Upsell section */}
      {items.length > 0 && (
        <div className="border-t border-stone-100 py-16 px-4 sm:px-6 bg-rose-50/30">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-8">
              Complete your routine
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {upsellProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/${influencers[0].username}/shop/${product.slug}`}
                  className="group rounded-2xl overflow-hidden bg-white border border-stone-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 flex gap-4 p-4"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-rose-50 shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-stone-900 text-sm leading-tight line-clamp-2">
                      {product.name}
                    </p>
                    <p className="text-sm font-bold text-rose-500 mt-1">{formatPrice(product.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
