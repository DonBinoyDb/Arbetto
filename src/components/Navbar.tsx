"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X, Globe } from "lucide-react";
import { BookDemoModal } from "./BookDemoModal";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  const navLinks =
    lang === "sv"
      ? [
          { label: "Funktioner", href: "/#operations" },
          { label: "AI", href: "/#intelligence" },
          { label: "Verktyg", href: "/#tools" },
          { label: "Demo", href: "/#workforce-demo" },
          { label: "Plattform", href: "/platform-details" },
          { label: "Om oss", href: "/about" },
        ]
      : [
          { label: "Features", href: "/#operations" },
          { label: "AI", href: "/#intelligence" },
          { label: "Tools", href: "/#tools" },
          { label: "Demo", href: "/#workforce-demo" },
          { label: "Platform", href: "/platform-details" },
          { label: "About", href: "/about" },
        ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
        <div className="pointer-events-auto mx-auto flex h-15 max-w-[1200px] items-center justify-between rounded-2xl border border-purple-200/70 bg-white/85 px-4 sm:px-6 shadow-[0_8px_32px_rgba(109,40,217,0.08)] backdrop-blur-xl">
          <Link href="/" className="flex items-center focus:outline-none">
            <img
              src="/wordmark-primary.svg"
              alt="Arbetto"
              className="h-6 sm:h-[26px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 text-[13.5px] font-semibold text-[#374151] transition-all hover:bg-purple-50/90 hover:text-[#6D28D9]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right: Language Switcher + CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <div
              className="inline-flex items-center rounded-xl border border-purple-200/80 bg-[#FAF9FF] p-0.5 text-[12px] font-bold"
              role="group"
              aria-label="Language switcher"
            >
              <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-[#7C3AED]" />
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-lg px-2 py-1 transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-white text-[#6D28D9] shadow-xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("sv")}
                className={`rounded-lg px-2 py-1 transition-all cursor-pointer ${
                  lang === "sv"
                    ? "bg-white text-[#6D28D9] shadow-xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                SV
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsDemoOpen(true)}
              className="group relative overflow-hidden inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-5 text-[13.5px] font-semibold text-white shadow-[0_6px_20px_rgba(109,40,217,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(109,40,217,0.38)] cursor-pointer"
            >
              <span className="absolute inset-0 w-full h-full bg-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
              <span className="relative z-10">{lang === "sv" ? "Boka demo" : "Book a Demo"}</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.2} />
            </button>
          </div>

          {/* Mobile Right: Segmented EN | SV Switcher + Menu */}
          <div className="flex md:hidden items-center gap-2">
            <div
              className="inline-flex items-center rounded-xl border border-purple-200 bg-[#FAF9FF] p-0.5 text-[11.5px] font-bold"
              role="group"
              aria-label="Mobile language switcher"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-lg px-2 py-1 transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-[#6D28D9] text-white shadow-xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("sv")}
                className={`rounded-lg px-2 py-1 transition-all cursor-pointer ${
                  lang === "sv"
                    ? "bg-[#6D28D9] text-white shadow-xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                SV
              </button>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex items-center justify-center rounded-xl p-2 text-[#374151] hover:bg-purple-50"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="pointer-events-auto md:hidden mx-auto mt-2 max-w-[1200px] rounded-2xl border border-purple-200/70 bg-white/95 backdrop-blur-xl px-5 py-4 shadow-xl space-y-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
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
                {lang === "sv" ? "Boka demo" : "Book a Demo"}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Floating Mobile Action Bar: Book a Demo + Onboard Restaurant */}
      <div className="md:hidden fixed bottom-4 inset-x-4 z-40 flex items-center gap-2 rounded-2xl border border-purple-200/80 bg-white/90 p-1.5 shadow-[0_14px_34px_rgba(109,40,217,0.24)] backdrop-blur-xl">
        <button
          type="button"
          onClick={() => setIsDemoOpen(true)}
          className="flex-1 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-3 text-[13px] font-semibold text-white shadow-sm transition-transform active:scale-95 cursor-pointer"
        >
          <span>{lang === "sv" ? "Boka demo" : "Book a Demo"}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2.3} />
        </button>

        <a
          href="https://gray-water-010870a0f.6.azurestaticapps.net/request-access"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-purple-200 bg-[#FAF9FF] px-3 text-[13px] font-semibold text-[#6D28D9] transition-transform active:scale-95"
        >
          <span className="truncate">{lang === "sv" ? "Anslut restaurang" : "Onboard Restaurant"}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
        </a>
      </div>

      <BookDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </>
  );
}
