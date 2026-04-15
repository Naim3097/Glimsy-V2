"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="font-display text-3xl font-bold text-rose-500">
            Glimsy
          </Link>
          <p className="text-stone-400 text-sm mt-2">Welcome back — sign in to continue</p>
        </div>

        <div className="bg-white rounded-3xl border border-stone-100 shadow-xl p-8 space-y-6">
          {/* Social sign-in */}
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
            <span className="text-xs text-stone-400 font-medium">or sign in with email</span>
            <div className="flex-1 h-px bg-stone-200" />
          </div>

          {/* Email form */}
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
              />
            </div>
            <div className="flex justify-end">
              <Link href="#" className="text-xs text-rose-500 hover:text-rose-600 font-medium">
                Forgot password?
              </Link>
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm transition-colors shadow-sm shadow-rose-100"
            >
              Sign In
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-stone-400 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/auth/signup" className="text-rose-500 font-semibold hover:text-rose-600">
            Sign Up
          </Link>
        </p>

        {/* Creator CTA */}
        <div className="mt-8 p-5 rounded-2xl border border-rose-100 bg-rose-50/50 text-center">
          <p className="text-sm font-semibold text-stone-700 mb-1">Are you a creator?</p>
          <p className="text-xs text-stone-400 mb-3">
            Download the Glimsy Creator App to manage your shop on the go
          </p>
          <Link
            href="#"
            className="inline-block px-6 py-2 rounded-full border-2 border-rose-300 text-rose-500 text-sm font-semibold hover:bg-rose-500 hover:text-white transition-all"
          >
            Download Creator App
          </Link>
        </div>
      </div>
    </div>
  );
}
