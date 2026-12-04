"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BookDemoModal } from "./BookDemoModal";

const navLinks = [
  { label: "Features", href: "/#operations" },
  { label: "Demo", href: "/#workforce-demo" },
  { label: "How it Works", href: "/#roles" },
  { label: "AI", href: "/#intelligence" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
        <div className="pointer-events-auto mx-auto flex h-15 max-w-[1200px] items-center justify-between rounded-2xl border border-purple-200/70 bg-white/80 px-4 sm:px-6 shadow-[0_8px_32px_rgba(109,40,217,0.08)] backdrop-blur-xl">
          <Link href="/" className="flex items-center focus:outline-none">
            <img
              src="/wordmark-primary.svg"
              alt="Arbetto"
              className="h-6 sm:h-[26px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-xl px-3.5 py-2 text-[13.5px] font-semibold text-[#374151] transition-all hover:bg-purple-50/90 hover:text-[#6D28D9]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <button
              type="button"
              onClick={() => setIsDemoOpen(true)}
              className="group relative overflow-hidden inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-5 text-[13.5px] font-semibold text-white shadow-[0_6px_20px_rgba(109,40,217,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(109,40,217,0.38)] cursor-pointer"
            >
              <span className="absolute inset-0 w-full h-full bg-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
              <span className="relative z-10">Book a Demo</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.2} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex md:hidden items-center justify-center rounded-xl p-2 text-[#374151] hover:bg-purple-50"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="pointer-events-auto md:hidden mx-auto mt-2 max-w-[1200px] rounded-2xl border border-purple-200/70 bg-white/95 backdrop-blur-xl px-5 py-4 shadow-xl space-y-2">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-[15px] font-semibold text-[#111827] hover:bg-purple-50 hover:text-[#6D28D9]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-purple-100">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setIsDemoOpen(true);
                }}
                className="w-full inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-5 text-[14px] font-semibold text-white cursor-pointer"
              >
                Book a Demo
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      <BookDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </>
  );
}
