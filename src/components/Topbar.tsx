'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Code2, LogIn, ShieldCheck, Menu, X, UserCircle, Braces,  } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const NAV_ITEMS = [
  { label: 'Snippets', href: '/snippet-feed', icon: Code2 },
  { label: 'Profile', href: '/user-profile', icon: UserCircle },
  { label: 'Admin', href: '/admin-panel', icon: ShieldCheck },
  { label: 'Sign In', href: '/sign-up-login', icon: LogIn },
];

export default function Topbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Subtle top accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      <div className="border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 lg:px-8 xl:px-10">
          {/* Logo */}
          <Link href="/snippet-feed" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25 group-hover:shadow-emerald-500/40 transition-all duration-200">
              <Braces size={16} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="font-sans text-base font-700 tracking-tight">
              <span className="text-zinc-100 group-hover:text-white transition-colors duration-150">Snippet</span>
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">Hub</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {NAV_ITEMS?.map((item) => {
              const Icon = item?.icon;
              const isActive = pathname === item?.href;
              return (
                <Link
                  key={`nav-${item?.href}`}
                  href={item?.href}
                  className={`relative flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-emerald-400' :'text-zinc-500 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 rounded-lg bg-emerald-500/10 ring-1 ring-emerald-500/20" />
                  )}
                  <Icon size={15} className="relative z-10" />
                  <span className="relative z-10">{item?.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/8 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              Live
            </span>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden rounded-lg p-2 text-zinc-400 hover:bg-zinc-800/80 hover:text-zinc-100 transition-all duration-150"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-zinc-800/80 bg-zinc-950/98 backdrop-blur-xl px-4 py-3 space-y-0.5 animate-slide-down">
          {NAV_ITEMS?.map((item) => {
            const Icon = item?.icon;
            const isActive = pathname === item?.href;
            return (
              <Link
                key={`mobile-nav-${item?.href}`}
                href={item?.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20' :'text-zinc-400 hover:bg-zinc-800/80 hover:text-zinc-100'
                }`}
              >
                <Icon size={16} />
                {item?.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}