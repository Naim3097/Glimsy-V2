"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/data";
import { useState } from "react";
import { useRouter } from "next/navigation";

const steps = ["Contact", "Shipping", "Payment"] as const;
type Step = typeof steps[number];

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState<Step>("Contact");
  const [form, setForm] = useState({
    email: "",
    subscribe: false,
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postcode: "",
    country: "Malaysia",
    phone: "",
    delivery: "standard",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCVV: "",
  });

  const stepIndex = steps.indexOf(currentStep);
  const shipping = form.delivery === "express" ? 18 : form.delivery === "tracked" ? 12 : total > 150 ? 0 : 8;
  const orderTotal = total + shipping;

  function update(key: keyof typeof form, value: string | boolean) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleNext() {
    if (currentStep === "Contact") setCurrentStep("Shipping");
    else if (currentStep === "Shipping") setCurrentStep("Payment");
    else if (currentStep === "Payment") {
      clearCart();
      router.push(`/order/confirmation/GLM-${Date.now().toString(36).toUpperCase()}`);
    }
  }

  if (items.length === 0 && typeof window !== "undefined") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5">
        <p className="text-stone-500">Your bag is empty.</p>
        <Link href="/" className="px-6 py-3 rounded-full bg-rose-500 text-white font-semibold text-sm">
          Back to Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Minimal checkout header */}
      <div className="bg-white border-b border-stone-100 py-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-display text-xl font-bold text-rose-500">
            Glimsy
          </Link>
          <div className="hidden sm:flex items-center gap-3">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      i < stepIndex
                        ? "bg-emerald-500 text-white"
                        : i === stepIndex
                        ? "bg-rose-500 text-white"
                        : "bg-stone-200 text-stone-400"
                    }`}
                  >
                    {i < stepIndex ? "" : i + 1}
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      i === stepIndex ? "text-rose-500" : i < stepIndex ? "text-stone-500" : "text-stone-300"
                    }`}
                  >
                    {s}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`w-8 h-px ${i < stepIndex ? "bg-emerald-400" : "bg-stone-200"}`} />
                )}
              </div>
            ))}
          </div>
          <Link href="/cart" className="text-sm text-stone-400 hover:text-rose-500 transition-colors">
            ← Back to bag
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3 space-y-8">
            {/* Contact */}
            {currentStep === "Contact" && (
              <div className="bg-white rounded-2xl border border-stone-100 p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-2xl font-bold text-stone-900">Contact</h2>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                    Email address
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all bg-white"
                  />
                </div>
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <div
                    onClick={() => update("subscribe", !form.subscribe)}
                    className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-all ${
                      form.subscribe ? "bg-rose-500 border-rose-500" : "border-stone-300"
                    }`}
                  >
                    {form.subscribe && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-stone-600">
                    Stay updated with drops and offers from your creator
                  </span>
                </label>
              </div>
            )}

            {/* Shipping */}
            {currentStep === "Shipping" && (
              <div className="bg-white rounded-2xl border border-stone-100 p-6 sm:p-8 space-y-6">
                <h2 className="font-display text-2xl font-bold text-stone-900">Shipping address</h2>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { key: "firstName" as const, label: "First name", span: 1 },
                    { key: "lastName" as const, label: "Last name", span: 1 },
                  ].map((f) => (
                    <div key={f.key}>
                      <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                        {f.label}
                      </label>
                      <input
                        type="text"
                        value={form[f.key]}
                        onChange={(e) => update(f.key, e.target.value)}
                        className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder="Street address, apartment, unit..."
                    className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => update("city", e.target.value)}
                      className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                      Postcode
                    </label>
                    <input
                      type="text"
                      value={form.postcode}
                      onChange={(e) => update("postcode", e.target.value)}
                      className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                    Country
                  </label>
                  <select
                    value={form.country}
                    onChange={(e) => update("country", e.target.value)}
                    className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all bg-white cursor-pointer"
                  >
                    {["Malaysia", "Singapore", "Brunei", "Indonesia", "Thailand"].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="+60 12 345 6789"
                    className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                  />
                </div>

                {/* Delivery options */}
                <div>
                  <h3 className="font-semibold text-stone-800 mb-4">Delivery method</h3>
                  <div className="space-y-3">
                    {[
                      { value: "standard", label: "Standard", eta: "5–7 business days", price: total > 150 ? "Free" : "RM 8.00" },
                      { value: "tracked", label: "Tracked", eta: "3–5 business days", price: "RM 12.00" },
                      { value: "express", label: "Express", eta: "1–2 business days", price: "RM 18.00" },
                    ].map((d) => (
                      <label
                        key={d.value}
                        className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          form.delivery === d.value
                            ? "border-rose-500 bg-rose-50"
                            : "border-stone-200 hover:border-rose-200"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                              form.delivery === d.value ? "border-rose-500" : "border-stone-300"
                            }`}
                          >
                            {form.delivery === d.value && (
                              <div className="w-2 h-2 rounded-full bg-rose-500" />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-stone-800 text-sm">{d.label}</p>
                            <p className="text-xs text-stone-400">{d.eta}</p>
                          </div>
                        </div>
                        <span className={`font-semibold text-sm ${d.price === "Free" ? "text-emerald-600" : "text-stone-700"}`}>
                          {d.price}
                        </span>
                        <input
                          type="radio"
                          name="delivery"
                          value={d.value}
                          checked={form.delivery === d.value}
                          onChange={(e) => update("delivery", e.target.value)}
                          className="sr-only"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Payment */}
            {currentStep === "Payment" && (
              <div className="bg-white rounded-2xl border border-stone-100 p-6 sm:p-8 space-y-6">
                <h2 className="font-display text-2xl font-bold text-stone-900">Payment</h2>

                {/* Express payment */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Apple Pay", bg: "bg-black text-white" },
                    { label: "Google Pay", bg: "bg-white text-stone-700 border border-stone-200" },
                  ].map((p) => (
                    <button
                      key={p.label}
                      className={`py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity ${p.bg}`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-stone-200" />
                  <span className="text-xs text-stone-400 font-medium">or pay by card</span>
                  <div className="flex-1 h-px bg-stone-200" />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                    Name on card
                  </label>
                  <input
                    type="text"
                    value={form.cardName}
                    onChange={(e) => update("cardName", e.target.value)}
                    placeholder="As printed on card"
                    className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                    Card number
                  </label>
                  <input
                    type="text"
                    value={form.cardNumber}
                    onChange={(e) => update("cardNumber", e.target.value)}
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                    className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                      Expiry
                    </label>
                    <input
                      type="text"
                      value={form.cardExpiry}
                      onChange={(e) => update("cardExpiry", e.target.value)}
                      placeholder="MM / YY"
                      maxLength={7}
                      className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      value={form.cardCVV}
                      onChange={(e) => update("cardCVV", e.target.value)}
                      placeholder="•••"
                      maxLength={4}
                      className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all font-mono"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-stone-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  Your payment is secured by 256-bit SSL encryption
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between gap-4">
              {stepIndex > 0 ? (
                <button
                  onClick={() => setCurrentStep(steps[stepIndex - 1])}
                  className="text-sm font-semibold text-stone-400 hover:text-rose-500 transition-colors"
                >
                  ← Back
                </button>
              ) : (
                <div />
              )}
              <button
                onClick={handleNext}
                className="ml-auto px-10 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm transition-colors shadow-sm shadow-rose-100"
              >
                {currentStep === "Payment"
                  ? `Place Order — ${formatPrice(orderTotal)}`
                  : "Continue"}
              </button>
            </div>
          </div>

          {/* Order summary sidebar */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-2xl border border-stone-100 bg-white p-6 space-y-5">
              <h3 className="font-display text-lg font-bold text-stone-900">Order Summary</h3>

              <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-14 h-16 rounded-lg overflow-hidden bg-rose-50 shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-stone-800 line-clamp-1">{item.name}</p>
                      {item.variant && (
                        <p className="text-xs text-stone-400 mt-0.5">{item.variant}</p>
                      )}
                      <p className="text-xs text-rose-500 font-medium mt-0.5">
                        {item.influencerName}
                      </p>
                    </div>
                    <p className="font-semibold text-stone-800 text-sm shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-stone-100 pt-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal</span>
                  <span className="font-semibold text-stone-700">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Shipping</span>
                  <span className={`font-semibold ${shipping === 0 ? "text-emerald-600" : "text-stone-700"}`}>
                    {shipping === 0 ? "Free" : formatPrice(shipping)}
                  </span>
                </div>
              </div>

              <div className="border-t border-stone-100 pt-4 flex justify-between">
                <span className="font-bold text-stone-900">Total</span>
                <span className="font-display font-bold text-xl text-stone-900">
                  {formatPrice(orderTotal)}
                </span>
              </div>

              {/* Trust badges */}
              <div className="space-y-2 pt-2">
                {["Free 30-day returns", "Authentic products guaranteed", "Secure SSL checkout"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-xs text-stone-400">
                    <span className="text-emerald-500"></span>
                    {b}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
