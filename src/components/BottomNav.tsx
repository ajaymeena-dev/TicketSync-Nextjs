"use client";

import Link from "next/link";

export function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 rounded-t-lg bg-surface/60 backdrop-blur-xl border-t border-outline-variant/10 shadow-[0_-8px_32px_0_rgba(0,0,0,0.08)]">
      <div className="flex justify-around items-center py-3 px-2 pb-safe">
        <Link
          className="flex flex-col items-center justify-center text-primary bg-secondary-container/50 rounded-xl px-4 py-1 scale-90 duration-200"
          href="/"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            home
          </span>
          <span className="font-label-sm text-label-sm-mobile md:text-label-sm mt-1">Home</span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center text-on-secondary-container px-4 py-1 hover:bg-surface-variant/30 transition-colors"
          href="/"
        >
          <span className="material-symbols-outlined">search</span>
          <span className="font-label-sm text-label-sm-mobile md:text-label-sm mt-1">Search</span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center text-on-secondary-container px-4 py-1 hover:bg-surface-variant/30 transition-colors"
          href="/profile"
        >
          <span className="material-symbols-outlined">confirmation_number</span>
          <span className="font-label-sm text-label-sm-mobile md:text-label-sm mt-1">Tickets</span>
        </Link>
        <Link
          className="flex flex-col items-center justify-center text-on-secondary-container px-4 py-1 hover:bg-surface-variant/30 transition-colors"
          href="/profile"
        >
          <span className="material-symbols-outlined">person</span>
          <span className="font-label-sm text-label-sm-mobile md:text-label-sm mt-1">Profile</span>
        </Link>
      </div>
    </nav>
  );
}
