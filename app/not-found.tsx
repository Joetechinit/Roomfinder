import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-mist-50 px-4 py-16">
      <div className="max-w-lg text-center">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-navy-900">
          <Compass className="h-10 w-10 text-gold-400" aria-hidden />
        </span>
        <p className="mt-6 text-sm font-bold uppercase tracking-widest text-royal-600">
          404 — Page not found
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
          This stay doesn&apos;t exist — yet.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          The page you are looking for was moved, removed, or never existed. Let&apos;s get
          you back to finding your perfect stay.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/hotels"
            className="flex items-center gap-2 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
          >
            <Search className="h-4 w-4" aria-hidden />
            Search hotels
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full border-2 border-navy-900 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
          >
            <Home className="h-4 w-4" aria-hidden />
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
