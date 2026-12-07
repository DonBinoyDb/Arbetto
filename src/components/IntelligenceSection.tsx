"use client";

import React, { useState } from "react";
import { Sparkles, ChevronDown, Bot, User } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const aiExamples = [
  {
    id: "service",
    labelEn: "Tomorrow's service staffing",
    labelSv: "Morgondagens serveringsbemanning",
    questionSv: "Hur många jobbar i serveringen imorgon och hur ser deras tider och OB ut?",
    answerSv:
      "Imorgon jobbar 6 personer i serveringen (44,5 h totalt): 2 lunchpass (10:30–16:00), 3 kvällspass (16:30–23:30) och 1 stängningspass till 01:00. OB-tillägg efter kl. 20:00 beräknas automatiskt för 4 pass (14 OB-timmar).",
    questionEn: "How many people are working service tomorrow, and what are their hours and OB supplements?",
    answerEn:
      "6 staff are scheduled in Service tomorrow (44.5 h total): 2 lunch shifts (10:30–16:00), 3 dinner shifts (16:30–23:30), and 1 closing shift until 01:00. Evening OB after 20:00 is automatically applied to 4 shifts (14 OB hours total).",
  },
  {
    id: "shifts",
    labelEn: "Most shifts & rest-rule check",
    labelSv: "Flest pass & viloregler",
    questionSv: "Vem har flest arbetspass nu på fredag–söndag och bryter något pass mot dygnsvilan?",
    answerSv:
      "Emma Lindberg och Lukas Berg har flest pass (3 pass var, 25,5 h totalt). 1 varning hittad: Lukas stängningspass slutar 01:00 lördag och börjar 09:00 söndag (8 h vila). Flytta söndagspasset till 12:00 för full 11 h dygnsvila.",
    questionEn: "Who has the most shifts this Friday–Sunday, and do any shifts violate daily rest rules?",
    answerEn:
      "Emma Lindberg and Lukas Berg have the most shifts (3 shifts each, 25.5 h total). 1 warning found: Lukas finishes at 01:00 Saturday and starts at 09:00 Sunday (8h rest). Move Sunday's shift to 12:00 for full 11h compliance.",
  },
  {
    id: "documents",
    labelEn: "Missing documents & contracts",
    labelSv: "Saknade dokument & avtal",
    questionSv: "Har jag missat att ladda upp några dokument, eller saknar någon personal signerat anställningsavtal?",
    answerSv:
      "Ja, 2 poster kräver åtgärd: Sara Holm saknar signerat digitalt anställningsavtal (anställningsbevis), och Emil Nordin behöver ladda upp sitt certifikat före lönekörningen den 25:e.",
    questionEn: "Have I missed uploading any documents, or is anyone missing a signed employment contract?",
    answerEn:
      "Yes, 2 items need attention: Sara Holm is missing a signed digital employment contract (anställningsbevis), and Emil Nordin needs to upload his certificate before the 25th payroll run.",
  },
];

export function IntelligenceSection() {
  const { lang } = useLanguage();
  const sv = lang === "sv";
  const [selectedId, setSelectedId] = useState("service");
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
          {/* Left Copy + Scheduling/Staff Insight Cards */}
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
                ? "Från smarta schemakontroller till personal- och dokumentöversikt. Arbetto Copilot hjälper dig fatta snabbare och mer välgrundade beslut direkt i vardagen."
                : "From smart roster checks to staff and document insights, Arbetto Copilot helps you make faster, smarter workforce decisions every day."}
            </p>

            {/* Built-Feature Insight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="rounded-2xl border border-purple-300/25 bg-white/[0.08] p-4 backdrop-blur-md">
                <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/30 text-purple-200">
                  <Sparkles className="h-4 w-4" />
                </div>
                <h3 className="text-[14px] font-bold text-white">
                  {sv ? "Schemainsikter" : "Smart Roster Insights"}
                </h3>
                <p className="mt-1 text-[12px] text-purple-100/80">
                  {sv
                    ? "1 pass flaggat för dygnsvila & OB."
                    : "1 shift flagged for rest-rule & OB check."}
                </p>
              </div>

              <div className="rounded-2xl border border-purple-300/25 bg-white/[0.08] p-4 backdrop-blur-md">
                <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/30 text-purple-200">
                  <Sparkles className="h-4 w-4" />
                </div>
                <h3 className="text-[14px] font-bold text-white">
                  {sv ? "Personal & Dokument" : "Staff & Documents"}
                </h3>
                <p className="mt-1 text-[12px] text-purple-100/80">
                  {sv
                    ? "1 osignerat avtal & 1 saknat certifikat."
                    : "1 unsigned contract & 1 missing certificate."}
                </p>
              </div>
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
