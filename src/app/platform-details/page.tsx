"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function PlatformDetailsPage() {
  const [activeStep, setActiveStep] = useState(0);
  const { lang } = useLanguage();
  const sv = lang === "sv";

  const roles = [
    {
      step: sv ? "Steg 1" : "Step 1",
      stepNum: "01",
      role: sv ? "Plattform Super Admin" : "Platform Super Admin",
      desc: sv
        ? "Plattformshantering, onboarding av organisationer och strikt isolerad multi-tenant-arkitektur."
        : "Platform-level management, tenant onboarding, tenant lifecycle & hard deletion.",
      tag: sv ? "Plattformsåtkomst" : "Full Platform Access",
      icon: Globe,
      badge: sv ? "Systemkontroll" : "Root Control",
      gradient: "from-[#7C3AED] to-[#5B21B6]",
      items: sv
        ? [
            "Onboarding av organisationer och isolerad datanamespace",
            "Livscykelhantering för organisationer på plattformsnivå",
            "Global multi-tenant-infrastruktur och säkerhetsrevision",
          ]
        : [
            "Tenant onboarding and dedicated namespace isolation provisioning",
            "Platform-wide organization lifecycle & hard deletion control",
            "Global multi-tenant infrastructure & audit governance",
          ],
    },
    {
      step: sv ? "Steg 2" : "Step 2",
      stepNum: "02",
      role: sv ? "Restaurangägare / Admin" : "Restaurant Admin / Owner",
      desc: sv
        ? "Organisationsinställningar, restauranger, avdelningar, anställningsavtal och löneregler."
        : "Organization settings, locations, departments, employment contracts, and salary configs.",
      tag: sv ? "Organisationsstyrning" : "Org Management",
      icon: Layers,
      badge: sv ? "Organisation" : "Org Entity",
      gradient: "from-[#6D28D9] to-[#4C1D95]",
      items: sv
        ? [
            "Struktur för restauranger, avdelningar och roller",
            "Anställningsavtal, löneregler och svenska OB-tillägg",
            "Konfiguration av löneexport (Fortnox, Visma, CSV & Excel)",
          ]
        : [
            "Organization hierarchy setup (locations, departments, roles)",
            "Employment contracts, pay rules, and Swedish unsocial-hours pay rates",
            "Deterministic payroll export configuration (Fortnox, Visma, CSV & Excel)",
          ],
    },
    {
      step: sv ? "Steg 3" : "Step 3",
      stepNum: "03",
      role: sv ? "Restaurangchef" : "Manager",
      desc: sv
        ? "Veckoschemaläggning, godkännande av frånvaro, avvikelsehantering och attest av tidrapporter."
        : "Weekly schedule planning, approving leave/availability, handling attendance exceptions, timesheet approvals.",
      tag: sv ? "Schema & Attest" : "Schedule & Approvals",
      icon: CalendarDays,
      badge: sv ? "Arbetsschema" : "Shift Roster",
      gradient: "from-[#8B5CF6] to-[#6D28D9]",
      items: sv
        ? [
            "Veckoscheman per avdelning (Kök, Bar, Servering, Städ)",
            "Stöd för nattpass över midnatt och avvikelsevarningar",
            "Tidavstämning, chefsattest och automatisk rastberäkning",
          ]
        : [
            "Weekly department scheduling grid (Kitchen, Bar, Service, Cleaning)",
            "Overnight shift rollover support & deviation flag handling",
            "Timesheet reconciliation, manager sign-off, and break calculations",
          ],
    },
    {
      step: sv ? "Steg 4" : "Step 4",
      stepNum: "04",
      role: sv ? "Medarbetare" : "Employee",
      desc: sv
        ? "Mobilportal för att se scheman, stämpla in/ut, logga raster, ansöka om ledighet och ange tillgänglighet."
        : "Mobile-friendly portal to view schedules, clock in/out, log breaks, request leave, and set availability.",
      tag: sv ? "Självservice" : "Self-Service",
      icon: UserCheck,
      badge: sv ? "Mobilportal" : "Mobile Portal",
      gradient: "from-[#4C1D95] to-[#3B0764]",
      items: sv
        ? [
            "Självservice i mobilen för arbetspass och schemaändringar",
            "Digital stämpelklocka (in, rast, ut) med sparade tidstämplingar",
            "Frånvaroansökan (semester, sjukdom, VAB, föräldraledighet) & tillgänglighet",
          ]
        : [
            "Mobile self-service portal for schedule viewing and shift updates",
            "Digital punch clock (clock-in, breaks, clock-out) with raw timestamp preservation",
            "Leave requests (vacation, sick, VAB, parental) & availability submissions",
          ],
    },
  ];

  const currentRole = roles[activeStep];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5FC] text-[#0F172A]">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 lg:pt-32">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-20">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#6D28D9] hover:text-[#5B21B6]"
            >
              <ArrowLeft className="h-4 w-4" />
              {sv ? "Tillbaka till startsidan" : "Back to Home"}
            </Link>
            <h1 className="text-[34px] sm:text-[46px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.08]">
              {sv
                ? "Rollstyrning, tidavstämning & kostnadsberäkningar"
                : "Role Governance, Audit & Cost Calculations"}
            </h1>
            <p className="text-[16px] leading-relaxed text-[#4B5563]">
              {sv
                ? "Fördjupning i hur Arbetto separerar behörigheter, eliminerar administrativa fel och beräknar personalkostnad mot budget."
                : "A deeper look at how Arbetto separates duties, eliminates manual payroll mistakes, and tracks weekly labor cost vs. budget."}
            </p>
          </div>

          {/* 1. Role-Based Workflow Governance */}
          <section className="space-y-8">
            <div className="space-y-2">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                {sv ? "4-NIVÅERS SÄKERHET & KONTROLL" : "4-TIER SECURITY & CONTROL"}
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em]">
                {sv ? "Rollbaserad arbetsflödesstyrning" : "Role-Based Workflow Governance"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {roles.map((item, i) => {
                const isActive = activeStep === i;
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.stepNum}
                    onClick={() => setActiveStep(i)}
                    whileHover={{ y: -4 }}
                    className={`rounded-2xl p-5 flex flex-col justify-between cursor-pointer transition-all ${
                      isActive
                        ? "bg-white border-2 border-[#7C3AED] shadow-[0_16px_36px_-10px_rgba(124,58,237,0.22)] ring-4 ring-[#7C3AED]/10"
                        : "bg-white border border-[#EDE9FE] hover:border-[#C4B5FD]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono font-bold text-xs text-white bg-gradient-to-br ${item.gradient}`}
                          >
                            {item.stepNum}
                          </span>
                          <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[#6D28D9]">
                            {item.step}
                          </span>
                        </div>
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                            isActive ? "bg-[#7C3AED] text-white" : "bg-[#F5F3FF] text-[#7C3AED]"
                          }`}
                        >
                          <IconComponent className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="font-bold text-[15px] mb-2">{item.role}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="pt-4 mt-5 border-t border-[#F5F3FF] flex items-center justify-between text-[11px] font-mono font-semibold text-[#6D28D9]">
                      <span>{item.tag}</span>
                      <span className="text-[10px] text-slate-400">{item.badge}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="rounded-3xl bg-white border border-[#DDD6FE]/80 shadow-[0_16px_50px_-12px_rgba(109,40,217,0.12)] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeStep}-${lang}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[#6D28D9] font-mono text-xs font-bold">
                      {sv ? `Nivå 0${activeStep + 1} Behörighet` : `Stage 0${activeStep + 1} Authority`}
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#0F172A]">{currentRole.role}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{currentRole.desc}</p>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="p-5 rounded-2xl bg-[#FAF9FF] border border-[#EDE9FE] space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-500 pb-2 border-b border-[#EDE9FE]">
                        <span className="text-[#6D28D9] flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-[#7C3AED]" />
                          {sv ? "Ansvarsområden" : "Enforced Responsibilities"}
                        </span>
                        <span>{sv ? "Isolerad datanivå" : "Tenant Isolation Level"}</span>
                      </div>
                      <div className="space-y-2.5 pt-1">
                        {currentRole.items.map((line) => (
                          <div key={line} className="flex items-center gap-3 text-xs text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0" />
                            <span className="font-medium">{line}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* 2. Weekly Labor Cost vs Budget Calculations */}
          <section className="rounded-3xl border border-purple-100 bg-white p-7 sm:p-10 shadow-[0_12px_36px_rgba(109,40,217,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                  {sv ? "BUDGET & KOSTNADSKONTROLL" : "LABOR COST & SAVINGS"}
                </p>
                <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em]">
                  {sv
                    ? "Personalkostnad mot försäljningsbudget i realtid."
                    : "Weekly Labor Cost vs. Budget Calculations."}
                </h2>
                <p className="text-[15px] text-[#4B5563] leading-relaxed">
                  {sv
                    ? "Medan du lägger schemat beräknar Arbetto lönekostnad, OB-tillägg och semesterersättning mot din budgeterade omsättning."
                    : "As you build the schedule, Arbetto compares projected wage costs, unsocial-hours pay, and vacation pay with your sales budget."}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-purple-100 bg-[#FAF9FF] p-6 space-y-3">
                  <div className="flex items-center justify-between border-b border-purple-100 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                      {sv ? "Veckobudget" : "Weekly Labor Cost vs. Budget"}
                    </span>
                    <Sparkles className="h-4 w-4 text-[#7C3AED]" />
                  </div>
                  {[
                    {
                      label: sv ? "Planerad personalkostnad" : "Planned Labor Cost",
                      value: "24.8%",
                      note: sv ? "Mål: ≤ 26 %" : "Target: ≤ 26%",
                    },
                    {
                      label: sv ? "Schemalagda timmar" : "Scheduled Hours",
                      value: "312 h",
                      note: sv ? "4 avdelningar" : "4 departments",
                    },
                    {
                      label: sv ? "Viloregelvarningar" : "Rest-Rule Warnings",
                      value: "0",
                      note: sv ? "100 % godkänd" : "100% compliant",
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between rounded-xl border border-white bg-white px-4 py-3 shadow-2xs"
                    >
                      <div>
                        <p className="text-[11.5px] font-medium text-[#6B7280]">{stat.label}</p>
                        <p className="text-[11px] font-semibold text-[#7C3AED]">{stat.note}</p>
                      </div>
                      <p className="text-[18px] font-extrabold text-[#0F172A]">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 3. Eliminate Workforce Administration Mistakes */}
          <section className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em]">
                {sv
                  ? "Eliminera administrativa fel i personalhanteringen"
                  : "Eliminate Workforce Administration Mistakes"}
              </h2>
              <p className="text-[15px] text-slate-600 max-w-2xl">
                {sv
                  ? "Automatiserad avstämning mellan schema, stämplade timmar och svenska kollektivavtal."
                  : "Platform-enforced automation across weekly rosters, timesheet reconciliation, and payroll exports."}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="rounded-3xl bg-white border border-[#DDD6FE] overflow-hidden shadow-sm">
                <img
                  src="/images/schedule.png"
                  alt="Weekly Department Scheduling Grid"
                  className="w-full h-auto object-contain border-b border-purple-100"
                />
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-extrabold">
                    {sv ? "Avdelningsbaserad veckoschemaläggning" : "Weekly Department-Based Scheduling"}
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                      <span>
                        {sv
                          ? "Grupperat per Kök, Bar, Servering och Städ med fullt stöd för nattpass."
                          : "Grouped by Kitchen, Bar, Service, and Cleaning with overnight shift support."}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                      <span>
                        {sv
                          ? "Utkast, Publicerat och Arkiverat med fullständig spårbarhet."
                          : "Draft, Published, and Archived workflow states with full audit tracking."}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="rounded-3xl bg-white border border-[#DDD6FE] overflow-hidden shadow-sm">
                <img
                  src="/images/admin.jpeg"
                  alt="Timesheet Reconciliation & Payroll Export"
                  className="w-full h-auto object-contain border-b border-purple-100"
                />
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-extrabold">
                    {sv ? "Tidavstämning & Enhetlig lönerapport" : "Timesheet Reconciliation & Payroll Export"}
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                      <span>
                        {sv
                          ? "Jämförelse sida vid sida mellan planerad tid, stämplad tid och obetalda raster."
                          : "Side-by-side comparison of planned vs. actual minutes and unpaid break deductions."}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                      <span>
                        {sv
                          ? "Automatisk OB-beräkning och direkt export till Fortnox, Visma, CSV & Excel."
                          : "Automatic calculation of unsocial-hours pay and direct export to Fortnox or Visma, or as CSV or Excel files."}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
