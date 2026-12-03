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
      <header className="sticky top-0 z-50 w-full bg-[#F7F5FC]/85 backdrop-blur-md border-b border-purple-100/70">
        <div className="mx-auto flex h-18 max-w-[1220px] items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center focus:outline-none">
            <img
              src="/wordmark-primary.svg"
              alt="Arbetto"
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[14px] font-medium text-[#374151] transition-colors hover:text-[#6D28D9]"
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
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-5 text-[14px] font-semibold text-white shadow-[0_6px_20px_rgba(109,40,217,0.28)] transition-all hover:brightness-105 hover:shadow-[0_8px_24px_rgba(109,40,217,0.36)] cursor-pointer"
            >
              Book a Demo
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex md:hidden items-center justify-center rounded-lg p-2 text-[#374151] hover:bg-purple-100/60"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-purple-100 bg-white/95 backdrop-blur-md px-5 py-4 space-y-3">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-[15px] font-medium text-[#111827] hover:text-[#6D28D9]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-purple-100">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setIsDemoOpen(true);
                }}
                className="w-full inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-5 text-[14px] font-semibold text-white cursor-pointer"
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
