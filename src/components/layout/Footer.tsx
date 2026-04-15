import Link from "next/link";

const categories = ["Abaya", "Top", "Skirt", "Scarf", "Bottom"];
const shopTypes = ["Preloved Fashion", "Creator Brands", "Partner Picks"];
const companyLinks = ["About Glimsy", "Partner Brands", "Careers", "Contact"];
const creatorLinks = ["Apply as Creator", "Download Creator App", "Creator FAQs", "Success Stories"];

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="sm:col-span-2">
            <span className="font-display text-2xl font-bold text-white">Glimsy</span>
            <p className="text-sm text-stone-400 mt-3 max-w-sm leading-relaxed">
              A fashion marketplace built around the creators you love. Shop preloved, creator brands,
              and curated partner picks — all in one place.
            </p>
            <div className="flex gap-3 mt-6">
              {["Instagram", "TikTok", "Pinterest"].map((s) => (
                <Link
                  key={s}
                  href="#"
                  className="text-xs px-3.5 py-1.5 rounded-full bg-stone-800 text-stone-400 hover:bg-rose-500 hover:text-white transition-colors"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-5">
              Shop
            </p>
            <ul className="space-y-3 text-sm">
              {shopTypes.map((s) => (
                <li key={s}>
                  <Link href="/#categories" className="hover:text-white transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
              {categories.map((c) => (
                <li key={c}>
                  <Link href="/#categories" className="hover:text-white transition-colors">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Creators */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-5">
              Creators
            </p>
            <ul className="space-y-3 text-sm">
              {creatorLinks.map((c) => (
                <li key={c}>
                  <Link href="#" className="hover:text-white transition-colors">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-5">
              Company
            </p>
            <ul className="space-y-3 text-sm">
              {companyLinks.map((p) => (
                <li key={p}>
                  <Link href="#" className="hover:text-white transition-colors">
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Creator recruitment banner */}
        <div className="rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 p-6 sm:p-8 mb-10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-xl font-bold text-white mb-1">
              Got influence? Sell on Glimsy.
            </h3>
            <p className="text-rose-100 text-sm">
              Join 500+ creators selling preloved fashion, their own brands, and curated picks.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              href="#"
              className="px-6 py-2.5 rounded-full bg-white text-rose-600 font-semibold text-sm hover:bg-rose-50 transition-colors"
            >
              Apply Now
            </Link>
            <Link
              href="#"
              className="px-6 py-2.5 rounded-full border-2 border-white/50 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Download App
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600">
          <p>© 2026 Glimsy. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-stone-400 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-stone-400 transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-stone-400 transition-colors">Affiliate Disclosure</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
