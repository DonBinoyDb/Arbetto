"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquare, Building2 } from "lucide-react";
import { BookDemoModal } from "./BookDemoModal";
import { useLanguage } from "@/context/LanguageContext";

const ONBOARDING_URL = "https://gray-water-010870a0f.6.azurestaticapps.net/request-access";

export function CtaSection() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const { lang } = useLanguage();
  const sv = lang === "sv";

  return (
    <section id="cta" className="relative overflow-hidden bg-gradient-to-b from-[#F7F5FC] to-[#EFEAFB] py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 h-[240px] w-[720px] rounded-full bg-purple-400/20 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[920px] px-5 sm:px-8 space-y-12">
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="text-[32px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[42px]">
            {sv ? "Redo för en smartare restaurang?" : "Ready to run a smarter restaurant?"}
          </h2>

          <p className="mx-auto mt-4 max-w-[540px] text-[15px] leading-[1.65] text-[#4B5563]">
            {sv
              ? "Se hur Arbetto hjälper dig spara tid, sänka personalkostnaderna och få full kontroll över verksamheten. Boka en personlig demo och upptäck vad du kan effektivisera redan från dag ett."
              : "See how Arbetto can simplify your operations, reduce costs and help your restaurant grow — book a personalized demo today."}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => setIsDemoOpen(true)}
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-7 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(109,40,217,0.3)] transition-all hover:brightness-105 hover:shadow-[0_14px_34px_rgba(109,40,217,0.38)] cursor-pointer"
            >
              {sv ? "Boka din kostnadsfria demo" : "Book a Demo"}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} />
            </button>

            <Link
              href="/about"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-7 text-[14px] font-semibold text-[#111827] shadow-xs transition-all hover:border-purple-300 hover:bg-purple-50/50"
            >
              <MessageSquare className="h-4 w-4 text-[#6D28D9]" strokeWidth={2} />
              {sv ? "Om oss & teamet" : "About Us & Our Team"}
            </Link>
          </div>
        </div>

        {/* Restaurant Owner Onboarding Card */}
        <div className="rounded-3xl border border-purple-200/80 bg-white/90 p-6 sm:p-8 shadow-[0_16px_45px_rgba(109,40,217,0.08)] backdrop-blur-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-purple-100 text-[#6D28D9]">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                  {sv ? "FÖR RESTAURANGÄGARE" : "RESTAURANT OWNER ONBOARDING"}
                </p>
                <h3 className="text-[19px] sm:text-[21px] font-extrabold text-[#0F172A]">
                  {sv
                    ? "Vill du ansluta din restaurang till Arbetto?"
                    : "Would you like to onboard your restaurant?"}
                </h3>
                <p className="text-[13.5px] text-[#4B5563] max-w-xl">
                  {sv
                    ? "Ansök om ägaråtkomst för att konfigurera dina restauranger, avdelningar och team på några minuter."
                    : "Request restaurant owner access to configure your locations, departments, and team in minutes."}
                </p>
              </div>
            </div>

            <a
              href={ONBOARDING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-purple-300 bg-[#FAF9FF] px-6 text-[14px] font-bold text-[#6D28D9] shadow-2xs transition-all hover:bg-[#6D28D9] hover:text-white hover:border-[#6D28D9]"
            >
              <span>{sv ? "Ansök om ägaråtkomst" : "Request Owner Access"}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>

      <BookDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </section>
  );
}
