"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState, useRef, useEffect } from "react";
import { products, influencers, productTypeBadge, formatPrice } from "@/lib/data";

export default function Navbar() {
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
        setSearchQuery("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const q = searchQuery.toLowerCase().trim();
  const matchedProducts = q.length > 1
    ? products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.tags.some(t => t.includes(q))).slice(0, 5)
    : [];
  const matchedCreators = q.length > 1
    ? influencers.filter(i => i.name.toLowerCase().includes(q) || i.username.toLowerCase().includes(q)).slice(0, 3)
    : [];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="font-display text-2xl font-bold text-rose-500 tracking-tight shrink-0">
          Glimsy
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-500">
          <Link href="/" className="hover:text-rose-500 transition-colors">Discover</Link>
          <Link href="/#categories" className="hover:text-rose-500 transition-colors">Categories</Link>
          <Link href="/#trending" className="hover:text-rose-500 transition-colors">Trending</Link>
          <Link href="/#creators" className="hover:text-rose-500 transition-colors">Creators</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          {/* Search */}
          <div ref={searchRef} className="relative">
            <button
              onClick={() => { setSearchOpen(!searchOpen); setSearchQuery(""); }}
              className="p-2.5 hover:bg-rose-50 rounded-full transition-colors text-stone-600 hover:text-rose-500"
              aria-label="Search"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
            </button>

            {searchOpen && (
              <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white border border-stone-200 rounded-2xl shadow-2xl overflow-hidden z-50">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-stone-100">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a29e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                  </svg>
                  <input
                    ref={inputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products, creators..."
                    className="flex-1 text-sm outline-none bg-transparent text-stone-800 placeholder-stone-400"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery("")} className="text-stone-300 hover:text-stone-500">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
                    </button>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {matchedCreators.length > 0 && (
                    <div className="px-4 pt-3 pb-2">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-stone-400 mb-2">Creators</p>
                      {matchedCreators.map(c => (
                        <Link key={c.username} href={`/${c.username}`} onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="flex items-center gap-3 py-2 hover:bg-rose-50 -mx-2 px-2 rounded-lg transition-colors">
                          <img src={c.avatar} alt={c.name} className="w-8 h-8 rounded-full object-cover" />
                          <div>
                            <p className="text-sm font-semibold text-stone-800">{c.name}</p>
                            <p className="text-xs text-stone-400">@{c.username}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                  {matchedProducts.length > 0 && (
                    <div className="px-4 pt-3 pb-3">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-stone-400 mb-2">Products</p>
                      {matchedProducts.map(p => {
                        const badge = productTypeBadge(p.productType);
                        return (
                          <Link key={p.id} href={`/${influencers[0].username}/shop/${p.slug}`} onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="flex items-center gap-3 py-2 hover:bg-rose-50 -mx-2 px-2 rounded-lg transition-colors">
                            <img src={p.image} alt={p.name} className="w-10 h-12 rounded-lg object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-stone-800 truncate">{p.name}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="font-bold text-stone-900 text-xs">{formatPrice(p.price)}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full border font-medium ${badge.soft}`}>{badge.label}</span>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                  {q.length > 1 && matchedProducts.length === 0 && matchedCreators.length === 0 && (
                    <div className="px-4 py-8 text-center">
                      <p className="text-sm text-stone-400">No results for &ldquo;{searchQuery}&rdquo;</p>
                    </div>
                  )}
                  {q.length <= 1 && (
                    <div className="px-4 py-6 text-center">
                      <p className="text-xs text-stone-400">Start typing to search...</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Login */}
          <Link
            href="/auth/login"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium text-stone-600 hover:text-rose-500 hover:bg-rose-50 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Sign In
          </Link>

          {/* Cart */}
          <button
            onClick={openCart}
            className="relative p-2.5 hover:bg-rose-50 rounded-full transition-colors text-stone-600 hover:text-rose-500"
            aria-label="Open shopping bag"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-rose-500 rounded-full text-white text-xs flex items-center justify-center font-bold leading-none">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </button>

          {/* Mobile menu */}
          <button
            className="md:hidden p-2.5 hover:bg-rose-50 rounded-full transition-colors text-stone-600"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <line x1="4" y1="8" x2="20" y2="8"/>
                <line x1="4" y1="16" x2="20" y2="16"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-rose-100 bg-white px-4 py-4 flex flex-col gap-1 text-sm font-medium text-stone-600">
          <Link href="/" onClick={() => setMobileOpen(false)} className="py-2.5 hover:text-rose-500 transition-colors">Discover</Link>
          <Link href="/#categories" onClick={() => setMobileOpen(false)} className="py-2.5 hover:text-rose-500 transition-colors">Categories</Link>
          <Link href="/#trending" onClick={() => setMobileOpen(false)} className="py-2.5 hover:text-rose-500 transition-colors">Trending</Link>
          <Link href="/#creators" onClick={() => setMobileOpen(false)} className="py-2.5 hover:text-rose-500 transition-colors">Creators</Link>
          <div className="border-t border-stone-100 mt-2 pt-3 flex gap-3">
            <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="flex-1 py-2.5 rounded-full border border-stone-200 text-center text-sm font-semibold hover:border-rose-300 hover:text-rose-500 transition-colors">Sign In</Link>
            <Link href="/auth/signup" onClick={() => setMobileOpen(false)} className="flex-1 py-2.5 rounded-full bg-rose-500 text-white text-center text-sm font-semibold hover:bg-rose-600 transition-colors">Sign Up</Link>
          </div>
        </div>
      )}
    </header>
  );
}
