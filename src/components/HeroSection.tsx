"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { BookDemoModal } from "./BookDemoModal";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const { lang } = useLanguage();
  const sv = lang === "sv";

  return (
    <section className="relative overflow-hidden pt-24 sm:pt-26 md:pt-28 pb-14 sm:pb-16 md:pb-24 bg-white">
      {/* 1. PHOTOREALISTIC SKY BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/images/sky-bg.jpg"
          alt="Sky Background"
          className="w-full h-full object-cover object-top opacity-40 md:opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.0) 30%, rgba(255,255,255,0.4) 65%, rgba(255,255,255,0.95) 85%, #ffffff 100%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* 2. EDITORIAL KICKER */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-center gap-2.5 mb-6"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] font-semibold text-[#7C3AED]">
            Arbetto
          </span>
          <span className="text-slate-300 font-light text-xs">/</span>
          <span className="text-[11px] font-medium tracking-wider uppercase text-slate-500">
            {sv ? "Restaurangens Operativsystem" : "Restaurant Workforce Platform"}
          </span>
        </motion.div>

        {/* 3. DISPLAY HEADLINE */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-[24px] sm:text-5xl md:text-7xl lg:text-[3.9rem] font-extrabold tracking-[-0.035em] text-[#0A0D14] leading-[1.08] mb-6 max-w-4xl mx-auto overflow-visible"
        >
          {sv ? (
            <>
              AI-driven, molnbaserad plattform{" "}
              <br className="hidden sm:inline" />
              <span className="inline-block font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#8B5CF6] pr-3">
                för smartare personalhantering inom restaurangbranschen.
              </span>
            </>
          ) : (
            <>
              AI-powered Cloud-based SaaS workforce management{" "}
              <br className="hidden sm:inline" />
              <span className="inline-block font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#8B5CF6] pr-3">
                for restaurants.
              </span>
            </>
          )}
        </motion.h1>

        {/* 4. SUBHEADING */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-base sm:text-lg lg:text-[1.15rem] text-[#475467] font-normal leading-[1.65] max-w-2xl mx-auto mb-10 text-balance"
        >
          {sv
            ? "Förenkla schemaläggning, följ närvaro i realtid och hantera löneunderlag – allt samlat i en plattform, byggd för restauranger."
            : "Streamline department scheduling, live digital attendance, timesheet reconciliation, and Swedish payroll export—built specifically for restaurants."}
        </motion.p>

        {/* 5. PRIMARY CTA BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-16"
        >
          <button
            type="button"
            onClick={() => setIsDemoModalOpen(true)}
            className="relative group px-9 py-4 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#6D28D9] to-[#5B21B6] text-white font-semibold text-[15px] tracking-tight transition-all duration-300 shadow-[0_14px_32px_-6px_rgba(124,58,237,0.55),0_4px_12px_rgba(124,58,237,0.3)] hover:shadow-[0_18px_40px_-4px_rgba(124,58,237,0.65)] hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2.5 overflow-hidden cursor-pointer"
          >
            <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
            <span className="relative z-10">
              {sv ? "Boka demo" : "Book a Demo"}
            </span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="https://gray-water-010870a0f.6.azurestaticapps.net/request-access"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-4 rounded-full border border-purple-200 bg-white/90 text-[#111827] font-semibold text-[14.5px] shadow-xs transition-all hover:border-purple-300 hover:bg-purple-50/70 hover:-translate-y-0.5 inline-flex items-center gap-2"
          >
            <span>{sv ? "Starta din gratisperiod" : "Start your free trial"}</span>
            <ArrowRight className="w-4 h-4 text-[#6D28D9]" />
          </a>
        </motion.div>

        {/* 6. 3D ROTATED CUSTOMER-CENTRIC DUAL SCREEN SHOWCASE */}
        <motion.div
          initial={{ opacity: 0, y: 45, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-5xl mx-auto pt-2 sm:pt-4"
          style={{ perspective: "1300px" }}
        >
          <div className="absolute -bottom-8 sm:-bottom-10 left-1/2 -translate-x-1/2 w-[85%] h-[70px] sm:h-[90px] bg-[#6D28D9]/25 blur-[50px] sm:blur-[70px] rounded-full pointer-events-none" />

          <div className="relative flex items-center justify-center">
            {/* BACK SCREEN: Live Restaurant Operations Dashboard */}
            <div
              style={{
                transform: "rotateX(14deg) rotateY(-14deg) rotateZ(-3deg) translateZ(-40px)",
                transformStyle: "preserve-3d",
              }}
              className="hidden md:block absolute -left-12 lg:-left-20 top-4 lg:top-8 w-[72%] rounded-[28px] bg-[#0c0d10] p-3 pb-0 border border-slate-700/80 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.45)] ring-1 ring-white/10 opacity-90 transition-transform duration-700 hover:scale-[1.01] hover:opacity-100 z-0"
            >
              <div className="h-6 bg-[#16181d] rounded-t-[18px] flex items-center justify-between px-3 border-b border-black/40">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                  <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
                </div>
                <span className="text-[8px] font-mono text-slate-400">app.arbetto.se/dashboard</span>
              </div>
              <div className="relative overflow-hidden rounded-b-[18px]">
                <img
                  src="/images/rest.jpeg"
                  alt="Arbetto Live Restaurant Operations Dashboard"
                  className="w-full h-[320px] lg:h-[400px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.06] pointer-events-none" />
              </div>
            </div>

            {/* MAIN FOREGROUND 3D SCREEN: Customer Weekly Scheduling Grid */}
            <div className="relative z-10 w-full md:w-[88%] lg:w-[92%] rounded-2xl sm:rounded-[36px] bg-[#0c0d10] p-1.5 sm:p-3.5 pb-0 border border-slate-700/90 shadow-[0_20px_50px_-10px_rgba(15,23,42,0.45),0_15px_30px_-10px_rgba(109,40,217,0.30)] md:shadow-[0_45px_120px_-15px_rgba(15,23,42,0.45),0_25px_60px_-15px_rgba(109,40,217,0.30)] ring-1 ring-white/20 transition-transform duration-700 hover:scale-[1.01] [transform:rotateX(4deg)_rotateY(-2deg)_rotateZ(0.4deg)] md:[transform:rotateX(12deg)_rotateY(-5deg)_rotateZ(0.8deg)] [transform-style:preserve-3d]">
              <div className="relative h-6 sm:h-8 bg-[#16181d] rounded-t-[14px] sm:rounded-t-[28px] flex items-center justify-between px-2.5 sm:px-4 border-b border-black/50">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ff5f56] inline-block" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ffbd2e] inline-block" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#27c93f] inline-block" />
                </div>

                <div className="hidden xs:flex absolute left-1/2 -translate-x-1/2 top-1.5 sm:top-2 items-center justify-center">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#050507] ring-1 ring-white/20" />
                </div>

                <div className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] sm:text-[10px] font-mono text-slate-300">
                  <Lock className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-[#A78BFA]" />
                  <span className="truncate max-w-[125px] sm:max-w-none">app.arbetto.se/schedule</span>
                </div>
              </div>

              <div className="relative bg-slate-950 overflow-hidden rounded-b-[14px] sm:rounded-b-[28px]">
                <img
                  src="/images/sheduling.jpeg"
                  alt="Arbetto Weekly Department Scheduling Grid"
                  className="w-full h-auto block contrast-[1.04] saturate-[1.08] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.06] pointer-events-none" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 7. TRUST PILL STRIP */}
      <div className="relative z-10 border-t border-[#DDD6FE]/60 bg-white/85 backdrop-blur-md mt-12 sm:mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4">
          <div className="grid grid-cols-2 md:flex md:flex-wrap items-center justify-center gap-2 sm:gap-6 lg:gap-8 text-[11px] sm:text-xs text-slate-600 font-medium">
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-1.5 sm:p-0 rounded-xl bg-violet-50/50 md:bg-transparent border border-violet-100/70 md:border-0 text-center">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#8B5CF6] shrink-0" />
              <span>
                {sv ? "Marknad: " : "Market: "}
                <strong className="text-slate-800">{sv ? "Sverige (SEK)" : "Sweden (SEK)"}</strong>
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-1.5 sm:p-0 rounded-xl bg-violet-50/50 md:bg-transparent border border-violet-100/70 md:border-0 text-center">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#7C3AED] shrink-0" />
              <span>
                {sv ? "Tidszon: " : "TZ: "}
                <strong className="text-slate-800">Stockholm</strong>
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-1.5 sm:p-0 rounded-xl bg-violet-50/50 md:bg-transparent border border-violet-100/70 md:border-0 text-center col-span-2 md:col-auto">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#6D28D9] shrink-0" />
              <span>
                {sv ? "Säkerhet: " : "Security: "}
                <strong className="text-slate-800">
                  {sv ? "Secure-by-design-arkitektur" : "Isolated Multi-Tenant"}
                </strong>
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-1.5 sm:p-0 rounded-xl bg-violet-50/50 md:bg-transparent border border-violet-100/70 md:border-0 text-center col-span-2 md:col-auto">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#5B21B6] shrink-0" />
              <span>
                {sv ? "Språk: " : "Languages: "}
                <strong className="text-slate-800">
                  {sv ? "Svenska och engelska" : "English & Swedish"}
                </strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      <BookDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </section>
  );
}
