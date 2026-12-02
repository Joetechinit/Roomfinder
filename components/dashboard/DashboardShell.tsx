"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Menu, X, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { cn } from "@/lib/utils";

export interface DashboardNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
}

/**
 * Shared dashboard chrome: navy sidebar on desktop, slide-over
 * sidebar on mobile, page header with a demo badge. The public site
 * Header/Footer from the root layout still wrap the page.
 */
export function DashboardShell({
  brand,
  brandTagline,
  userName,
  userRole,
  navItems,
  activeId,
  onNavigate,
  title,
  subtitle,
  headerAction,
  children,
}: {
  brand: string;
  brandTagline: string;
  userName: string;
  userRole: string;
  navItems: DashboardNavItem[];
  activeId: string;
  onNavigate: (id: string) => void;
  title: string;
  subtitle?: string;
  headerAction?: ReactNode;
  children: ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const go = (id: string) => {
    onNavigate(id);
    setDrawerOpen(false);
  };

  const nav = (
    <nav aria-label="Dashboard" className="flex-1 overflow-y-auto px-4 py-4">
      <ul className="space-y-1">
        {navItems.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => go(item.id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-semibold transition-colors",
                  active
                    ? "bg-royal-600 text-white shadow-sm"
                    : "text-navy-100 hover:bg-navy-800 hover:text-white"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" aria-hidden />
                <span className="flex-1">{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="rounded-full bg-gold-500 px-2 py-0.5 text-[0.65rem] font-extrabold text-navy-950">
                    {item.badge}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return (
    <div className="bg-mist-50">
      {/* Mobile top bar */}
      <div className="sticky top-[4.5rem] z-40 flex items-center justify-between gap-3 border-b border-mist-200 bg-white px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open dashboard menu"
          className="flex h-11 w-11 items-center justify-center rounded-full text-navy-900 transition-colors hover:bg-mist-100"
        >
          <Menu className="h-6 w-6" aria-hidden />
        </button>
        <p className="min-w-0 flex-1 truncate text-base font-extrabold text-navy-900">{title}</p>
        <span className="rounded-full bg-gold-100 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-gold-600">
          Demo
        </span>
      </div>

      {/* Mobile slide-over */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard menu">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col bg-navy-900 shadow-2xl">
            <div className="flex items-center justify-between px-5 pb-2 pt-5">
              <Logo light />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-navy-800"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            {nav}
            <div className="border-t border-navy-800 p-5">
              <p className="text-sm font-bold text-white">{userName}</p>
              <p className="text-xs text-navy-100/70">{userRole}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl items-start gap-0 px-0 sm:px-6 lg:gap-8 lg:px-8">
        {/* Desktop sidebar */}
        <aside className="sticky top-24 hidden w-72 shrink-0 flex-col overflow-hidden rounded-3xl bg-navy-900 shadow-lg shadow-navy-900/10 lg:flex">
          <div className="px-5 pb-2 pt-6">
            <Logo light />
            <p className="mt-3 text-sm font-bold text-white">{brand}</p>
            <p className="text-xs leading-relaxed text-navy-100/70">{brandTagline}</p>
          </div>
          <div className="mt-2 flex max-h-[calc(100vh-16rem)] flex-col">{nav}</div>
          <div className="border-t border-navy-800 p-5">
            <p className="text-sm font-bold text-white">{userName}</p>
            <p className="text-xs text-navy-100/70">{userRole}</p>
            <Link
              href="/"
              className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-gold-400 transition-colors hover:text-gold-500"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              Back to RoomFinder
            </Link>
          </div>
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1 px-4 py-6 sm:px-0 lg:py-8">
          <div className="mb-6 hidden items-start justify-between gap-4 lg:flex">
            <div>
              <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">{title}</h1>
              {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
            </div>
            <div className="flex shrink-0 items-center gap-3">
              {headerAction}
              <span className="rounded-full bg-gold-100 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-wide text-gold-600">
                Demonstration data
              </span>
            </div>
          </div>
          {subtitle && (
            <p className="mb-5 text-sm text-slate-500 lg:hidden">{subtitle}</p>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
