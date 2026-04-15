import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center mx-auto">
          <span className="font-display text-4xl font-bold text-rose-300">404</span>
        </div>

        <div>
          <h1 className="font-display text-3xl font-bold text-stone-900 mb-3">
            Page not found
          </h1>
          <p className="text-stone-400 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back on track.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-8 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm transition-colors shadow-sm shadow-rose-100"
          >
            Back to Home
          </Link>
          <Link
            href="/#creators"
            className="px-8 py-3.5 rounded-full border-2 border-stone-200 hover:border-rose-300 text-stone-600 hover:text-rose-500 font-semibold text-sm transition-all"
          >
            Browse Creators
          </Link>
        </div>
      </div>
    </div>
  );
}
