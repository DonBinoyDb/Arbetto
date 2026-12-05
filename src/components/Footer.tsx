"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-purple-100 bg-white">
      <div className="mx-auto max-w-[1220px] px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand & Tagline */}
          <div className="max-w-md space-y-3">
            <Link href="/" className="inline-block">
              <img
                src="/wordmark-primary.svg"
                alt="Arbetto"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <p className="text-[13.5px] leading-relaxed text-[#4B5563]">
              {lang === "sv"
                ? "Operativsystemet för den svenska restaurangen. Samlar schemaläggning, digital personalliggare och lönehantering i en och samma plattform."
                : "The Restaurant Operating System built for Swedish hospitality — uniting scheduling, digital staff ledger, and payroll in one platform."}
            </p>
          </div>

          {/* Right Meta & Legal Links */}
          <div className="flex flex-col items-start md:items-end gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-[#FAF9FF] px-3.5 py-1.5 text-[11.5px] font-medium text-[#5B21B6]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>
                {lang === "sv"
                  ? "Sverige (SEK) · Stockholm · Skatteverket-redo"
                  : "Sweden (SEK) · Europe/Stockholm · Skatteverket Ready"}
              </span>
            </div>

            <div className="flex items-center gap-6 text-[13.5px] font-medium text-[#374151]">
              <Link href="/platform-details" className="hover:text-[#6D28D9] transition-colors">
                {lang === "sv" ? "Plattformsarkitektur" : "Platform Details"}
              </Link>
              <Link href="/privacy-policy" className="hover:text-[#6D28D9] transition-colors">
                {lang === "sv" ? "Integritetspolicy" : "Privacy Policy"}
              </Link>
              <Link href="/terms-and-conditions" className="hover:text-[#6D28D9] transition-colors">
                {lang === "sv" ? "Villkor" : "Terms & Conditions"}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-purple-100/80 pt-6 text-[12px] text-[#6B7280] sm:flex-row">
          <p>© 2026 Arbetto. {lang === "sv" ? "Alla rättigheter förbehållna." : "All rights reserved."}</p>
          <p className="font-mono text-[11px] text-[#9CA3AF]">
            {lang === "sv" ? "Secure-by-design-arkitektur" : "Isolated Multi-Tenant Hospitality Platform"}
          </p>
        </div>
      </div>
    </footer>
  );
}
