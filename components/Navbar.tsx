"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#111111]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-10 py-6 flex justify-between items-center">

        {/* BRAND */}
        <div className="flex flex-col leading-tight">
          <Link href="/" className="text-sm tracking-[0.35em] uppercase">
            David Quinn Group
          </Link>
          <span className="text-[11px] tracking-[0.4em] text-gray-500 uppercase mt-2">
            Compass
          </span>
          <span className="text-[10px] tracking-[0.3em] text-gray-600 uppercase">
            The Pedal Group
          </span>
        </div>

        {/* NAV ITEMS */}
        <div className="hidden md:flex gap-14 text-sm tracking-widest">

          {/* PROPERTIES */}
<div
  onMouseEnter={() => setOpenMenu("properties")}
  onMouseLeave={() => setOpenMenu(null)}
  className="relative cursor-pointer py-2"
>
  Properties
  {openMenu === "properties" && (
    <div className="absolute top-full left-0 bg-[#1a1a1a] p-8 space-y-4 min-w-[220px] shadow-2xl border border-white/5">
      <Link href="/properties" className="block">
        View Properties
      </Link>
    </div>
  )}
</div>

{/* BUY & SELL */}
<div
  onMouseEnter={() => setOpenMenu("buy-sell")}
  onMouseLeave={() => setOpenMenu(null)}
  className="relative cursor-pointer py-2"
>
  Buy & Sell
  {openMenu === "buy-sell" && (
    <div className="absolute top-full left-0 bg-[#1a1a1a] p-8 space-y-4 min-w-[260px] shadow-2xl border border-white/5">
      <Link href="/sellers-hub" className="block">
        Sellers Hub
      </Link>
      <Link href="/home-value" className="block">
        What's My Home Worth
      </Link>
    </div>
  )}
</div>

          {/* ABOUT */}
          <div
            onMouseEnter={() => setOpenMenu("about")}
            onMouseLeave={() => setOpenMenu(null)}
            className="relative cursor-pointer py-2"
          >
            About
            {openMenu === "about" && (
              <div className="absolute top-full left-0 bg-[#1a1a1a] p-8 space-y-4 min-w-[240px] shadow-2xl border border-white/5">
                <Link href="/about" className="block">
                  About David
                </Link>
                <Link href="/construction-advantage" className="block">
                  Construction Advantage
                </Link>
                <Link href="/success-stories" className="block">
                  Success Stories
                </Link>
                <Link href="/pedal-group" className="block">
                  The Pedal Group
                </Link>
                <Link href="/blog" className="block">
                  Blog
                </Link>
              </div>
            )}
          </div>

          {/* CONTACT */}
          <Link href="/contact">Contact</Link>

        </div>
      </div>
    </nav>
  );
}