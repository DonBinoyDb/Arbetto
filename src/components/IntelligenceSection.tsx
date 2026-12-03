import React from "react";
import { Sparkles } from "lucide-react";

export function IntelligenceSection() {
  return (
    <section id="intelligence" className="relative overflow-hidden bg-[#100622] py-20 lg:py-24 text-white">
      {/* Glowing Purple Abstract Wave Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-purple-700/25 blur-[110px]" />
        <div className="absolute right-[8%] top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-violet-600/30 blur-[120px]" />
        <svg
          className="absolute inset-0 h-full w-full opacity-75"
          viewBox="0 0 1440 460"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ai-wave-1" x1="0" y1="300" x2="1440" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4C1D95" stopOpacity="0.15" />
              <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.45" />
              <stop offset="75%" stopColor="#C084FC" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#5B21B6" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="ai-wave-2" x1="0" y1="420" x2="1440" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.05" />
              <stop offset="50%" stopColor="#A855F7" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M-60 350 C 260 210, 520 420, 860 230 C 1100 95, 1300 220, 1500 90"
            stroke="url(#ai-wave-1)"
            strokeWidth="75"
            strokeLinecap="round"
          />
          <path
            d="M-40 410 C 320 320, 620 450, 960 310 C 1220 205, 1360 280, 1520 210"
            stroke="url(#ai-wave-2)"
            strokeWidth="36"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-purple-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-purple-300" />
              ARBETTO INTELLIGENCE
            </div>

            <h2 className="text-[32px] leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
              Smarter restaurant
              <br />
              operations with AI.
            </h2>

            <p className="max-w-[420px] text-[15px] leading-[1.65] text-purple-100/75">
              From demand forecasts to inventory alerts, Arbetto uses AI to help you make faster, smarter business decisions.
            </p>
          </div>

          {/* Right Tilted Glass Cards */}
          <div className="lg:col-span-7 relative flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-5 py-4">
            {/* Subtle Background Bar Chart Card */}
            <div className="hidden md:flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4 w-[180px] h-[160px] backdrop-blur-md -rotate-6 -mr-10 opacity-75">
              <div className="flex items-end gap-2 h-24 pt-2">
                <div className="w-4 rounded-t-sm bg-purple-400/30 h-10" />
                <div className="w-4 rounded-t-sm bg-purple-400/40 h-14" />
                <div className="w-4 rounded-t-sm bg-purple-400/50 h-12" />
                <div className="w-4 rounded-t-sm bg-purple-400/70 h-20" />
                <div className="w-4 rounded-t-sm bg-purple-300/80 h-24" />
              </div>
              <div className="h-1.5 w-20 rounded-full bg-white/15" />
            </div>

            {/* Demand Forecast Card */}
            <div className="relative z-10 w-full max-w-[240px] rounded-2xl border border-purple-300/25 bg-gradient-to-br from-white/[0.14] to-purple-900/30 p-6 shadow-[0_24px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:-rotate-3 transition-transform hover:rotate-0">
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-purple-300/30 bg-purple-500/30 text-purple-200 shadow-inner">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-[16px] font-bold text-white">Demand Forecast</h3>
              <p className="mt-2 text-[13px] leading-[1.5] text-purple-100/80">
                Expect 18% higher orders this weekend.
              </p>
            </div>

            {/* Inventory Alert Card */}
            <div className="relative z-10 w-full max-w-[235px] rounded-2xl border border-purple-300/25 bg-gradient-to-br from-white/[0.12] to-purple-950/40 p-6 shadow-[0_24px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:rotate-3 sm:translate-y-3 transition-transform hover:rotate-0">
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-purple-300/30 bg-purple-500/30 text-purple-200 shadow-inner">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-[16px] font-bold text-white">Inventory Alert</h3>
              <p className="mt-2 text-[13px] leading-[1.5] text-purple-100/80">
                Running low on Chicken (4 kg left).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

