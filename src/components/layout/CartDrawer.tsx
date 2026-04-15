"use client";

import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/data";
import Link from "next/link";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total, itemCount } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-rose-100">
          <h2 className="font-display text-lg font-semibold text-stone-900">
            Your Bag{" "}
            <span className="font-sans text-base text-stone-400 font-normal">({itemCount})</span>
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-rose-50 rounded-full transition-colors text-stone-400 hover:text-stone-600"
            aria-label="Close cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-5 pb-16">
              <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center text-rose-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
              </div>
              <div>
                <p className="font-semibold text-stone-700 text-lg">Your bag is empty</p>
                <p className="text-sm text-stone-400 mt-1">Start shopping with your favourite creator</p>
              </div>
              <button
                onClick={closeCart}
                className="px-8 py-3 rounded-full bg-rose-500 text-white text-sm font-semibold hover:bg-rose-600 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 pb-5 border-b border-stone-100 last:border-0">
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-rose-50 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-rose-500 font-semibold mb-0.5 truncate">
                      {item.influencerName}&apos;s Shop
                    </p>
                    <p className="font-semibold text-stone-900 text-sm leading-tight">{item.name}</p>
                    {item.variant && (
                      <p className="text-xs text-stone-400 mt-0.5">{item.variant}</p>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 bg-rose-50 rounded-full px-1 py-0.5">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-rose-500 font-bold text-base transition-colors"
                        >
                          −
                        </button>
                        <span className="text-sm font-semibold text-stone-700 w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-rose-500 font-bold text-base transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <p className="font-bold text-stone-900 text-sm">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="self-start mt-1 p-1 text-stone-300 hover:text-rose-400 transition-colors"
                    aria-label="Remove item"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M18 6 6 18M6 6l12 12"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-rose-100 px-6 py-5 space-y-4 bg-rose-50/40">
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-500">Subtotal</span>
              <span className="font-bold text-stone-900">{formatPrice(total)}</span>
            </div>
            <p className="text-xs text-stone-400">Shipping and taxes calculated at checkout</p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full bg-rose-500 hover:bg-rose-600 text-white text-center py-3.5 rounded-full font-semibold text-sm transition-colors shadow-sm"
            >
              Proceed to Checkout — {formatPrice(total)}
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="block text-center text-sm text-stone-400 hover:text-rose-500 transition-colors py-1"
            >
              View full bag
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
