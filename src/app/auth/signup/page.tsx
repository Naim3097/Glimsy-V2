"use client";

import Link from "next/link";
import { useState } from "react";

export default function SignUpPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  function update(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="font-display text-3xl font-bold text-rose-500">
            Glimsy
          </Link>
          <p className="text-stone-400 text-sm mt-2">Create your account to start shopping</p>
        </div>

        <div className="bg-white rounded-3xl border border-stone-100 shadow-xl p-8 space-y-6">
          {/* Social sign-up */}
          <div className="space-y-3">
            {[
              { label: "Continue with Google", bg: "bg-white border border-stone-200 text-stone-700 hover:border-rose-300" },
              { label: "Continue with Apple", bg: "bg-stone-900 text-white hover:bg-stone-800" },
            ].map((btn) => (
              <button
                key={btn.label}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${btn.bg}`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-stone-200" />
            <span className="text-xs text-stone-400 font-medium">or sign up with email</span>
            <div className="flex-1 h-px bg-stone-200" />
          </div>

          {/* Form */}
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                Full name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="your@email.com"
                className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                Password
              </label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                placeholder="At least 8 characters"
                className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
              />
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              By creating an account, you agree to our{" "}
              <Link href="#" className="text-rose-500 hover:underline">Terms of Service</Link>{" "}
              and{" "}
              <Link href="#" className="text-rose-500 hover:underline">Privacy Policy</Link>.
            </p>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm transition-colors shadow-sm shadow-rose-100"
            >
              Create Account
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-stone-400 mt-6">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-rose-500 font-semibold hover:text-rose-600">
            Sign In
          </Link>
        </p>

        {/* Creator CTA */}
        <div className="mt-8 p-5 rounded-2xl border border-rose-100 bg-rose-50/50 text-center">
          <p className="text-sm font-semibold text-stone-700 mb-1">Want to sell on Glimsy?</p>
          <p className="text-xs text-stone-400 mb-3">
            Join as a creator to list your preloved fashion, own brand, or curated picks
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <Link
              href="#"
              className="px-6 py-2 rounded-full bg-rose-500 text-white text-sm font-semibold hover:bg-rose-600 transition-colors"
            >
              Apply as Creator
            </Link>
            <Link
              href="#"
              className="px-6 py-2 rounded-full border-2 border-rose-300 text-rose-500 text-sm font-semibold hover:bg-rose-500 hover:text-white transition-all"
            >
              Download Creator App
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
