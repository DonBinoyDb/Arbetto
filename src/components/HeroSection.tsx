import React from "react";
import { ArrowUpRight, Zap, BarChart2, Layers } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F5F2FC] via-[#FAF8FF] to-[#F7F5FC] pt-10 pb-20 lg:pt-14 lg:pb-24">
      {/* Background ambient purple glow & flowing ribbon */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 right-[-6%] h-[520px] w-[520px] rounded-full bg-purple-400/20 blur-[110px]" />
        <div className="absolute top-36 right-[14%] h-[360px] w-[360px] rounded-full bg-violet-500/18 blur-[95px]" />
        <svg
          className="absolute right-0 top-12 w-[780px] max-w-none opacity-65"
          viewBox="0 0 800 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="hero-wave" x1="0" y1="250" x2="800" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path
            d="M120 420C260 320 380 430 520 270C640 130 740 170 840 110"
            stroke="url(#hero-wave)"
            strokeWidth="64"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Content */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center rounded-full border border-purple-200/90 bg-purple-100/70 px-3.5 py-1 text-[12px] font-semibold tracking-wide text-[#6D28D9]">
              Restaurant Operating System
            </div>

            <h1 className="text-[42px] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[54px]">
              Everything in sync.
              <br />
              Every service.
            </h1>

            <p className="max-w-[440px] text-[16px] leading-[1.6] text-[#4B5563]">
              One intelligent platform to manage your people, operations and business. Built for the way restaurants work.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#cta"
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-6 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(109,40,217,0.32)] transition-all hover:brightness-105 hover:shadow-[0_12px_32px_rgba(109,40,217,0.4)]"
              >
                Book a Demo
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} />
              </a>
              <a
                href="#operations"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-purple-200 bg-white px-6 text-[14px] font-semibold text-[#111827] shadow-xs transition-all hover:border-purple-300 hover:bg-purple-50/60"
              >
                Explore Arbetto
              </a>
            </div>

            {/* 3 Mini Feature Items */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-purple-100/80">
              <div className="space-y-1.5">
                <Zap className="h-5 w-5 text-[#7C3AED]" strokeWidth={1.8} />
                <p className="text-[12.5px] font-semibold leading-snug text-[#1F2937]">
                  Run Operations
                  <br />
                  Effortlessly
                </p>
              </div>
              <div className="space-y-1.5">
                <BarChart2 className="h-5 w-5 text-[#7C3AED]" strokeWidth={1.8} />
                <p className="text-[12.5px] font-semibold leading-snug text-[#1F2937]">
                  Increase
                  <br />
                  Profitability
                </p>
              </div>
              <div className="space-y-1.5">
                <Layers className="h-5 w-5 text-[#7C3AED]" strokeWidth={1.8} />
                <p className="text-[12.5px] font-semibold leading-snug text-[#1F2937]">
                  Scale Across
                  <br />
                  Locations
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Laptop Image */}
          <div className="relative lg:col-span-7 flex justify-center lg:justify-end">
            <img
              src="/images/hero-lap.png"
              alt="Arbetto Restaurant Operating System Dashboard"
              className="w-full max-w-[780px] lg:scale-[1.12] lg:translate-x-6 h-auto object-contain drop-shadow-[0_28px_60px_rgba(109,40,217,0.22)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
