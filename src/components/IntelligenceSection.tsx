"use client";

import React, { useState } from "react";
import { Sparkles, ChevronDown, Bot, User } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const aiExamples = [
  {
    id: "weekend",
    labelEn: "Weekend staffing & forecast",
    labelSv: "Helgbemanning & prognos",
    questionSv: "Hur ser bemanningen och personalkostnaden ut inför fredag–lördag?",
    answerSv:
      "Baserat på 148 bordsbokningar förväntas 18 % högre försäljning i helgen. Lägg till 1 extra serveringspass (18:00–23:00) för att hålla personalkostnaden på 24,2 % av budget.",
    questionEn: "How are our staffing levels and labor cost looking for Friday–Saturday?",
    answerEn:
      "Based on 148 table bookings, we forecast 18% higher volume this weekend. Add 1 extra floor shift (18:00–23:00) to keep labor cost at 24.2% of budget.",
  },
  {
    id: "inventory",
    labelEn: "Kitchen inventory alert",
    labelSv: "Lagervarning i köket",
    questionSv: "Vilka råvaror riskerar att ta slut före helgservicen?",
    answerSv:
      "Kycklingfilé är nere på 4 kg (räcker ca 1 service). Arbetto rekommenderar en beställning på 18 kg före torsdag kl. 14:00.",
    questionEn: "Which ingredients are running low before weekend service?",
    answerEn:
      "Chicken fillet is down to 4 kg (about 1 service left). Arbetto recommends placing a 18 kg supplier order before Thursday 14:00.",
  },
  {
    id: "rest",
    labelEn: "Rest-rule & OB check",
    labelSv: "Kontroll av viloregler & OB",
    questionSv: "Finns det några brott mot dygnsvilan i nästa veckas schema?",
    answerSv:
      "1 varning hittad: Passet för Kök #2 slutar 01:00 lördag och börjar 09:00 söndag (8 h vila). Byt till 12:00-passet för full 11 h dygnsvila.",
    questionEn: "Are there any daily rest-rule violations in next week's draft roster?",
    answerEn:
      "1 warning found: Kitchen #2 finishes at 01:00 Saturday and starts at 09:00 Sunday (8h rest). Move to the 12:00 shift for full 11h compliance.",
  },
];

export function IntelligenceSection() {
  const { lang } = useLanguage();
  const sv = lang === "sv";
  const [selectedId, setSelectedId] = useState("weekend");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const activeExample = aiExamples.find((ex) => ex.id === selectedId) ?? aiExamples[0];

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
          </defs>
          <path
            d="M-60 350 C 260 210, 520 420, 860 230 C 1100 95, 1300 220, 1500 90"
            stroke="url(#ai-wave-1)"
            strokeWidth="75"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy + Forecast/Alert Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-purple-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-purple-300" />
              ARBETTO INTELLIGENCE
            </div>

            <h2 className="text-[32px] leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
              {sv ? "Smartare restaurangdrift med AI." : "Smarter restaurant operations with AI."}
            </h2>

            <p className="max-w-[430px] text-[15px] leading-[1.65] text-purple-100/80">
              {sv
                ? "Från efterfrågeprognoser till lageraviseringar. Arbetto använder AI för att hjälpa dig fatta snabbare och mer välgrundade beslut, optimera verksamheten och ligga steget före."
                : "From demand forecasts to inventory alerts, Arbetto uses AI to help you make faster, smarter business decisions."}
            </p>

            {/* Compact Forecast & Alert Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="rounded-2xl border border-purple-300/25 bg-white/[0.08] p-4 backdrop-blur-md">
                <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/30 text-purple-200">
                  <Sparkles className="h-4 w-4" />
                </div>
                <h3 className="text-[14px] font-bold text-white">
                  {sv ? "Efterfrågeprognos" : "Demand Forecast"}
                </h3>
                <p className="mt-1 text-[12px] text-purple-100/80">
                  {sv ? "18 % högre tryck i helgen." : "Expect 18% higher orders this weekend."}
                </p>
              </div>

              <div className="rounded-2xl border border-purple-300/25 bg-white/[0.08] p-4 backdrop-blur-md">
                <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/30 text-purple-200">
                  <Sparkles className="h-4 w-4" />
                </div>
                <h3 className="text-[14px] font-bold text-white">
                  {sv ? "Lagervarning" : "Inventory Alert"}
                </h3>
                <p className="mt-1 text-[12px] text-purple-100/80">
                  {sv ? "Låg nivå på kyckling (4 kg kvar)." : "Running low on Chicken (4 kg left)."}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Manager <-> Arbetto AI Assistant Dialogue */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-purple-300/25 bg-white/[0.08] p-5 sm:p-7 shadow-[0_28px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl space-y-5">
              {/* Header & Scenario Dropdown */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B3DFF] to-[#6D28D9] text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Arbetto AI Assistant</p>
                    <p className="text-[10.5px] text-purple-200/75">
                      {sv ? "Live-exempel från restaurangchefen" : "Live manager dialogue example"}
                    </p>
                  </div>
                </div>

                {/* Dropdown selector */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="inline-flex items-center justify-between gap-2 rounded-xl border border-purple-300/30 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer w-full sm:w-auto"
                  >
                    <span>{sv ? activeExample.labelSv : activeExample.labelEn}</span>
                    <ChevronDown className="h-3.5 w-3.5 text-purple-200" />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-60 rounded-xl border border-purple-300/30 bg-[#1B0D36] p-1.5 shadow-2xl z-30">
                      {aiExamples.map((ex) => (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => {
                            setSelectedId(ex.id);
                            setDropdownOpen(false);
                          }}
                          className={`w-full text-left rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                            ex.id === selectedId
                              ? "bg-[#7C3AED] text-white"
                              : "text-purple-100/80 hover:bg-white/10"
                          }`}
                        >
                          {sv ? ex.labelSv : ex.labelEn}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Dialogue Messages */}
              <div className="space-y-4">
                {/* Manager Question */}
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-purple-100">
                    <User className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/10 px-4 py-3 text-[13.5px] leading-relaxed text-white">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-purple-200/75 mb-1">
                      {sv ? "Restaurangchef" : "Restaurant Manager"}
                    </p>
                    {sv ? activeExample.questionSv : activeExample.questionEn}
                  </div>
                </div>

                {/* Arbetto AI Answer */}
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8B3DFF] to-[#6D28D9] text-white shadow-md">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl rounded-tl-sm border border-purple-400/35 bg-purple-950/60 px-4 py-3.5 text-[13.5px] leading-relaxed text-purple-50">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-purple-300 mb-1">
                      Arbetto AI
                    </p>
                    {sv ? activeExample.answerSv : activeExample.answerEn}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
