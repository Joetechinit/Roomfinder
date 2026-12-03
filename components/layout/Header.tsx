"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, X, UserRound, Building2 } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { fetchMyRole } from "@/components/owner/session";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Find Hotels", href: "/hotels" },
  { label: "Event Halls", href: "/event-halls" },
  { label: "Destinations", href: "/destinations" },
];

function displayName(user: User): string {
  const meta = user.user_metadata as Record<string, unknown> | undefined;
  const fullName = typeof meta?.full_name === "string" ? meta.full_name.trim() : "";
  if (fullName) return fullName.split(" ")[0] ?? fullName;
  return user.email?.split("@")[0] ?? "Account";
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  // Signed-in name, or null when signed out / auth not connected.
  // Starts null (the server render) and fills in on the client, so
  // hydration never mismatches.
  const [userName, setUserName] = useState<string | null>(null);
  // The signed-in user's role, so "List Your Property" can send an
  // owner straight to the claim list and everyone else to the short
  // owner sign-up. Null when signed out / not loaded yet.
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    let mounted = true;
    try {
      const supabase = getBrowserSupabase();
      supabase.auth.getSession().then(({ data }) => {
        if (mounted && data.session?.user) {
          setUserName(displayName(data.session.user));
          fetchMyRole().then((me) => {
            if (mounted) setUserRole(me?.role ?? null);
          });
        }
      });
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setUserName(session?.user ? displayName(session.user) : null);
        if (session?.user) {
          fetchMyRole().then((me) => {
            if (mounted) setUserRole(me?.role ?? null);
          });
        } else {
          setUserRole(null);
        }
      });
      return () => {
        mounted = false;
        subscription.unsubscribe();
      };
    } catch {
      return;
    }
  }, []);

  // Owners go straight to the two-option screen (edit an existing
  // hotel or register a new one); everyone else goes to the short
  // owner sign-up (username + email + password, then a code).
  const listPropertyHref =
    userRole === "hotel_owner" ? "/partner/start" : "/auth/list-property";

  const handleSignOut = async () => {
    try {
      if (isSupabaseConfigured()) {
        await getBrowserSupabase().auth.signOut();
      }
    } catch {
      // Sign-out is local-first; a failed call must not trap the user.
    }
    setUserName(null);
    setUserRole(null);
    setOpen(false);
    router.push("/");
    router.refresh();
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-mist-200 bg-white/95 shadow-[0_1px_0_rgba(10,37,64,0.04)] backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "bg-royal-50 text-royal-600"
                  : "text-slate-700 hover:bg-mist-100 hover:text-navy-900"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href={listPropertyHref}
            className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-mist-100 hover:text-navy-900"
          >
            <Building2 className="h-4 w-4" aria-hidden />
            List Your Property
          </Link>
          {userName ? (
            <>
              <Link
                href="/account"
                className="flex items-center gap-1.5 rounded-full border border-mist-300 px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
              >
                <UserRound className="h-4 w-4" aria-hidden />
                <span className="max-w-28 truncate">{userName}</span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-royal-600"
              >
                <LogOut className="h-4 w-4" aria-hidden />
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="flex items-center gap-1.5 rounded-full border border-mist-300 px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
              >
                <UserRound className="h-4 w-4" aria-hidden />
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="rounded-full bg-royal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-royal-700"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center rounded-full text-navy-900 transition-colors hover:bg-mist-100 lg:hidden"
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          className="border-t border-mist-200 bg-white px-4 pb-6 pt-2 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-xl px-3 py-3 text-base font-medium",
                    isActive(link.href)
                      ? "bg-royal-50 text-royal-600"
                      : "text-slate-700 hover:bg-mist-100"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-mist-200 pt-4">
            <Link
              href={listPropertyHref}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full border border-mist-300 px-4 py-3 text-sm font-semibold text-navy-900"
            >
              <Building2 className="h-4 w-4" aria-hidden />
              List Your Property
            </Link>
            {userName ? (
              <>
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-navy-900 px-4 py-3 text-center text-sm font-semibold text-navy-900"
                >
                  My account ({userName})
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex items-center justify-center gap-2 rounded-full bg-navy-900 px-4 py-3 text-sm font-semibold text-white"
                >
                  <LogOut className="h-4 w-4" aria-hidden />
                  Sign out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/auth/login"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-navy-900 px-4 py-3 text-center text-sm font-semibold text-navy-900"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/signup"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-royal-600 px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
