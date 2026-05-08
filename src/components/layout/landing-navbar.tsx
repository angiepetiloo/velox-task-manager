"use client";
import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function LandingNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50 w-full">
      <nav className="flex items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-white text-lg">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                  fill="#22d3ee" stroke="#22d3ee" strokeWidth="1"
                  strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          VELOX
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <Link
            href="/login"
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center h-10 px-5 rounded-full
                       bg-white text-gray-900 text-sm font-semibold
                       hover:bg-gray-100 transition-colors"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile: theme icon + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center justify-center w-10 h-10 rounded-lg
                       text-gray-300 hover:text-white hover:bg-white/10
                       transition-colors focus:outline-none focus:ring-2 focus:ring-white/30"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                   strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                   strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {open && (
        <div className="md:hidden absolute top-full left-0 right-0
                        border-t border-white/10 bg-gray-900/95 backdrop-blur-sm
                        px-5 py-4 flex flex-col gap-3">
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center h-11 rounded-xl
                       text-sm font-medium text-gray-300 hover:text-white
                       hover:bg-white/10 transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center h-11 rounded-xl
                       bg-white text-gray-900 text-sm font-semibold
                       hover:bg-gray-100 transition-colors"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
}
