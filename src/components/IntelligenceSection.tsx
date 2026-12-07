"use client";

import React, { useState } from "react";
import { Sparkles, ChevronDown, Bot, User } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const aiExamples = [
  {
    id: "scheduling",
    labelEn: "1. Employee Scheduling",
    labelSv: "1. Schemaläggning",
    questionSv: "Lägg till ett kvällspass för Emma Lindberg i serveringen på fredag 17:00–23:00.",
    answerSv:
      "Klart! Jag har skapat ett pass för Emma Lindberg i Servering på fredag kl. 17:00–23:00 (6,0 h) och lagt till det i veckoschemat.",
    questionEn: "Schedule an evening shift for Emma Lindberg in Service this Friday from 17:00 to 23:00.",
    answerEn:
      "Done! I've created a shift for Emma Lindberg in Service on Friday from 17:00–23:00 (6.0 h) and added it to the weekly schedule.",
  },
  {
    id: "availability",
    labelEn: "2. Employee Availability",
    labelSv: "2. Tillgänglighet",
    questionSv: "Vem är tillgänglig att ta ett lördagspass i baren kl. 18:00–01:00?",
    answerSv:
      "3 medarbetare har angett sig som tillgängliga på lördag kväll: Lukas Berg (Bar), Maja Ek (Bar/Servering) och Oscar Holm (Bar). Lukas har inga andra pass den dagen.",
    questionEn: "Who is available to cover a Bar shift this Saturday from 18:00 to 01:00?",
    answerEn:
      "3 staff members are marked available for Saturday evening: Lukas Berg (Bar), Maja Ek (Bar/Service), and Oscar Holm (Bar). Lukas has no other shifts that day.",
  },
  {
    id: "employee-dashboard",
    labelEn: "3. Employee Dashboard",
    labelSv: "3. Medarbetaröversikt",
    questionSv: "Visa en sammanfattning av Sara Holms arbetstimmar och pass den här veckan.",
    answerSv:
      "Sara Holm (Kök): 4 schemalagda pass denna vecka, totalt 32,0 arbetstimmar (tis, ons, fre, lör). Senaste passet: onsdag 10:00–18:00 (godkänt).",
    questionEn: "Show me a summary of Sara Holm's working hours and shifts for this week.",
    answerEn:
      "Sara Holm (Kitchen): 4 scheduled shifts this week totaling 32.0 working hours (Tue, Wed, Fri, Sat). Latest completed shift: Wednesday 10:00–18:00.",
  },
  {
    id: "department-dashboard",
    labelEn: "4. Department Dashboard",
    labelSv: "4. Avdelningsöversikt",
    questionSv: "Hur ser bemanningsöversikten ut för avdelningen Servering imorgon?",
    answerSv:
      "Servering imorgon: 6 aktiva medarbetare schemalagda (44,5 h totalt) — 2 lunchpass (10:30–16:00) och 4 kvällspass (16:30–23:30). Alla pass är täckta.",
    questionEn: "Give me the department workforce summary for Service tomorrow.",
    answerEn:
      "Service tomorrow: 6 active employees scheduled (44.5 h total) — 2 lunch shifts (10:30–16:00) and 4 evening shifts (16:30–23:30). All shifts are covered.",
  },
  {
    id: "attendance",
    labelEn: "5. Attendance Tracking",
    labelSv: "5. Närvarospårning",
    questionSv: "Vilka har stämplat in för dagens lunchservice och hur ser närvarostatusen ut?",
    answerSv:
      "8 av 8 schemalagda medarbetare är instämplade (Kök: 4, Servering: 3, Bar: 1). Alla stämplade in i tid, och 2 medarbetare är just nu på registrerad rast.",
    questionEn: "Check today's lunch service attendance records and current clock-in status.",
    answerEn:
      "8 of 8 scheduled employees are clocked in (Kitchen: 4, Service: 3, Bar: 1). All clocked in on time, and 2 employees are currently on a logged break.",
  },
];

export function IntelligenceSection() {
  const { lang } = useLanguage();
  const sv = lang === "sv";
  const [selectedId, setSelectedId] = useState("scheduling");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const activeExample = aiExamples.find((ex) => ex.id === selectedId) ?? aiExamples[0];

  const capabilities = sv
    ? [
        "Schemaläggning via chatt",
        "Tillgänglighetskontroll",
        "Medarbetaröversikt",
        "Avdelningsöversikt",
        "Närvarospårning",
      ]
    : [
        "Employee Scheduling",
        "Employee Availability",
        "Employee Dashboard",
        "Department Dashboard",
        "Attendance Tracking",
      ];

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
          {/* Left Copy + 5 Core AI Assistant Capabilities */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-purple-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-purple-300" />
              ARBETTO COPILOT
            </div>

            <h2 className="text-[32px] leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
              {sv ? "Smartare personalhantering med AI." : "Smarter workforce management with AI."}
            </h2>

            <p className="max-w-[430px] text-[15px] leading-[1.65] text-purple-100/80">
              {sv
                ? "Hantera scheman, kontrollera tillgänglighet, se medarbetar- och avdelningsöversikter samt följ närvaro direkt via naturliga samtal – utan att hoppa mellan sidor."
                : "Manage schedules, check availability, view employee and department summaries, and track attendance through natural conversation — without navigating multiple pages."}
            </p>

            {/* 5 Core Capabilities Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {capabilities.map((cap, idx) => {
                const example = aiExamples[idx];
                const isSelected = example?.id === selectedId;
                return (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => example && setSelectedId(example.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "border-purple-300 bg-[#7C3AED] text-white shadow-md"
                        : "border-purple-300/25 bg-white/[0.08] text-purple-100/85 hover:bg-white/[0.14]"
                    }`}
                  >
                    {cap}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Manager <-> Arbetto Copilot Dialogue */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-purple-300/25 bg-white/[0.08] p-5 sm:p-7 shadow-[0_28px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl space-y-5">
              {/* Header & Scenario Dropdown */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B3DFF] to-[#6D28D9] text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      {sv ? "Arbetto Copilot (AI-assistent)" : "Arbetto Copilot (AI Assistant)"}
                    </p>
                    <p className="text-[10.5px] text-purple-200/75">
                      {sv ? "Välj funktion för att se exempel" : "Select a capability to preview"}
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
                    <div className="absolute right-0 mt-2 w-64 rounded-xl border border-purple-300/30 bg-[#1B0D36] p-1.5 shadow-2xl z-30">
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

                {/* Arbetto Copilot Answer */}
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8B3DFF] to-[#6D28D9] text-white shadow-md">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl rounded-tl-sm border border-purple-400/35 bg-purple-950/60 px-4 py-3.5 text-[13.5px] leading-relaxed text-purple-50">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-purple-300 mb-1">
                      Arbetto Copilot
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
