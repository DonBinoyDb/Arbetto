"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Clock,
  Wallet,
  Users,
  FileCheck2,
  ShieldCheck,
  CheckCircle2,
  HeadphonesIcon,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function PersonalkollenStyleSection() {
  const [activeTab, setActiveTab] = useState("scheduling");
  const { lang } = useLanguage();
  const sv = lang === "sv";

  const platformModules = sv
    ? [
        {
          id: "scheduling",
          label: "Schemaläggning",
          icon: CalendarDays,
          eyebrow: "AI-STÖDD SCHEMALÄGGNING",
          title: "Planera pass med full kostnadskontroll.",
          description:
            "Hantera bokningstoppar, sjukfrånvaro och skiftbyten med automatiska varningar för dygns- och veckovila.",
          keywords: ["Personalkostnad i realtid", "Vilokontroll", "Nattpass", "Personalapp"],
          bullets: [
            "Avdelningsvyer för Kök, Bar, Servering & Städ",
            "Automatisk varning vid brott mot dygns- och veckovila",
            "Personalen byter eller tar lediga pass direkt i appen",
          ],
          image: "/images/sheduling.jpeg",
          imageAlt: "Arbetto Schemaläggning",
        },
        {
          id: "timeclock",
          label: "Stämpelklocka",
          icon: Clock,
          eyebrow: "DIGITAL STÄMPELKLOCKA",
          title: "Personalliggare redo för Skatteverket.",
          description:
            "Stämpla in och ut via mobil, surfplatta eller terminal. Avvikelser fångas upp automatiskt för snabb attest.",
          keywords: ["Skatteverket-redo", "Sparade tidstämplingar", "Avvikelsekoll", "VAB & Sjuk"],
          bullets: [
            "Godkänd digital personalliggare med tidsstämplade loggar",
            "Identifierar sena ankomster, övertid och missade stämplingar",
            "Enkel frånvarohantering för sjukfrånvaro, VAB, semester och föräldraledighet med ett klick",
          ],
          image: "/images/emp.jpeg",
          imageAlt: "Arbetto Digital Stämpelklocka",
        },
        {
          id: "payroll",
          label: "Lön & Avtal",
          icon: Wallet,
          eyebrow: "LÖNEHANTERING & KOLLEKTIVAVTAL",
          title: "Från godkänd tid till färdig lön på några klick.",
          description:
            "Inga manuella kalkylblad. Arbetto beräknar automatiskt OB, storhelgstillägg och övertid enligt svenska kollektivavtal.",
          keywords: ["Visita / HRF", "OB & Övertid", "Fortnox & Visma", "Digitala lönebesked"],
          bullets: [
            "Inbyggt stöd för Visita/HRF och Visita/Unionen",
            "Automatisk beräkning av OB, storhelgstillägg och semester",
            "Granska och godkänn månadens löneunderlag med några få klick utan manuella kalkylblad",
            "Digitala lönespecifikationer levereras direkt till personalen med integration till Fortnox & Visma",
          ],
          image: "/images/admin.jpeg",
          imageAlt: "Arbetto Löneunderlag",
        },
        {
          id: "tips",
          label: "Personal",
          icon: Users,
          eyebrow: "DIGITALA ANSTÄLLNINGSAVTAL & PERSONAL",
          title: "Personaladministration och digitala avtal på ett ställe.",
          description:
            "Samla personaluppgifter, roller, digitala anställningsavtal och certifikat på ett och samma säkra ställe.",
          keywords: ["Digitala avtal", "Personalprofiler", "Certifikat", "Svenska & Engelska"],
          bullets: [
            "Signera och lagra digitala anställningsavtal (anställningsbevis) direkt i plattformen",
            "Samlad personalinformation med skatteuppgifter, bankuppgifter och certifikat",
            "Avdelnings- och rolltillhörighet för kök, bar, servering och städ",
            "Fullt språkstöd på svenska och engelska, både på webben och i mobilappen",
          ],
          image: "/images/rest.jpeg",
          imageAlt: "Arbetto Personaladministration",
        },
      ]
    : [
        {
          id: "scheduling",
          label: "Scheduling",
          icon: CalendarDays,
          eyebrow: "AI-POWERED SMART ROSTERING",
          title: "Plan shifts with real-time labor cost control.",
          description:
            "Handle booking surges, sick calls, and shift swaps effortlessly with automatic rest-rule warnings.",
          keywords: ["Live Labor %", "Rest-Rule Alerts", "Overnight Shifts", "Mobile Swaps"],
          bullets: [
            "Department grids for Kitchen, Bar, Service & Cleaning",
            "Automatic alerts for daily & weekly rest rules (dygns- & veckovila)",
            "Staff view shifts, submit availability, swap or claim open shifts in the mobile app",
          ],
          image: "/images/sheduling.jpeg",
          imageAlt: "Arbetto Weekly Scheduling",
        },
        {
          id: "timeclock",
          label: "Time Clock & Ledger",
          icon: Clock,
          eyebrow: "DIGITAL STÄMPELKLOCKA",
          title: "Skatteverket-ready digital staff ledger.",
          description:
            "Clock in via mobile, tablet, or terminal. Deviations are flagged automatically against planned shifts.",
          keywords: ["Skatteverket Ready", "Raw Logs", "Deviation Flags", "1-Tap Leave"],
          bullets: [
            "Approved digital personalliggare ready for inspections",
            "Flags late arrivals, unscheduled overtime & missed clock-outs",
            "One-tap sick leave, VAB, vacation & parental leave handling",
          ],
          image: "/images/emp.jpeg",
          imageAlt: "Arbetto Employee Attendance",
        },
        {
          id: "payroll",
          label: "Payroll & Agreements",
          icon: Wallet,
          eyebrow: "SWEDISH PAYROLL & KOLLEKTIVAVTAL",
          title: "From approved timesheets to payroll in clicks.",
          description:
            "Zero re-entry or spreadsheets. Arbetto auto-calculates OB supplements, holiday pay, and overtime.",
          keywords: ["Visita / HRF", "Auto OB & Overtime", "Fortnox & Visma", "Digital Payslips"],
          bullets: [
            "Built-in support for Visita / HRF and Visita / Unionen",
            "Automatic OB supplements, storhelgstillägg & overtime",
            "Review and approve monthly payroll in clicks with zero spreadsheets",
            "Digital payslips delivered directly to employees + Fortnox & Visma integration",
          ],
          image: "/images/admin.jpeg",
          imageAlt: "Arbetto Payroll Export",
        },
        {
          id: "tips",
          label: "Personnel",
          icon: Users,
          eyebrow: "PERSONNEL & DIGITAL CONTRACTS",
          title: "Centralized staff records and digital contracts.",
          description:
            "Keep all employee profiles, roles, digital employment contracts (anställningsbevis), and certifications organized in one secure place.",
          keywords: ["Digital Contracts", "Staff Profiles", "Certificates", "EN & SV"],
          bullets: [
            "Sign and store digital employment contracts (anställningsbevis) directly in the platform",
            "Centralized staff profiles with tax details, bank info & certificates",
            "Department and role assignments across Kitchen, Bar, Service, and Cleaning",
            "Full Swedish (sv) & English (en) support across both web and mobile app",
          ],
          image: "/images/rest.jpeg",
          imageAlt: "Arbetto Personnel Management",
        },
      ];

  const payrollHighlights = sv
    ? [
        {
          category: "KOLLEKTIVAVTAL & OB",
          title: "Visita / HRF & Unionen",
          description:
            "Automatisk beräkning av OB-tillägg, storhelgstillägg, övertid och semesterersättning enligt svenska avtal.",
          badges: ["OB-tillägg", "Storhelgstillägg", "Visita / HRF"],
        },
        {
          category: "TIDAVSTÄMNING & ATTEST",
          title: "Planerad vs. stämplad tid",
          description:
            "Jämför schemalagda pass med verkliga stämplingar, obetalda raster och godkänn månadens löner med ett klick.",
          badges: ["Rastavdrag", "Avvikelsekoll", "Chefsattest"],
        },
        {
          category: "EKONOMI & LÖNEEXPORT",
          title: "Fortnox & Visma",
          description:
            "Exportera enhetliga lönerapporter med avstämda timmar, OB och frånvaro direkt till Fortnox, Visma, CSV eller Excel.",
          badges: ["Fortnox", "Visma", "CSV & Excel"],
        },
      ]
    : [
        {
          category: "AGREEMENTS & OB ENGINE",
          title: "Visita / HRF & Unionen",
          description:
            "Automatic calculation of evening/night OB supplements, holiday pay, and overtime under Swedish collective agreements.",
          badges: ["OB Supplements", "Holiday Pay", "Visita / HRF"],
        },
        {
          category: "TIME RECONCILIATION",
          title: "Planned vs. Actual Hours",
          description:
            "Compare scheduled shifts against raw clock-ins, unpaid break deductions, and approve monthly payroll in clicks.",
          badges: ["Break Deductions", "Deviation Flags", "1-Click Approval"],
        },
        {
          category: "ACCOUNTING & PAYROLL EXPORT",
          title: "Fortnox & Visma Ready",
          description:
            "Export unified payroll reports with reconciled hours, OB, and absences directly to Fortnox, Visma, CSV, or Excel.",
          badges: ["Fortnox", "Visma", "CSV & Excel"],
        },
      ];

  const current = platformModules.find((m) => m.id === activeTab) ?? platformModules[0];

  return (
    <section className="py-20 lg:py-24 bg-white border-t border-purple-100/80">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-12">
        {/* Part 1: Schedule, Time & Payroll in One Platform */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
              {sv ? "ARBETSFLÖDE A–Ö" : "END-TO-END HOSPITALITY WORKFLOW"}
            </p>
            <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.12]">
              {sv
                ? "Schemaläggning, tid och lön i en plattform."
                : "Schedule, time & payroll in the same platform."}
            </h2>
            <p className="text-[15px] text-[#4B5563] leading-relaxed">
              {sv
                ? "Hela flödet hänger ihop – utan dubbelarbete eller dubbelregistrering."
                : "Every step flows seamlessly from roster to payroll — with zero duplicate entry."}
            </p>
          </div>

          {/* Interactive Module Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
            {platformModules.map((mod) => {
              const Icon = mod.icon;
              const isActive = mod.id === activeTab;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveTab(mod.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] text-white shadow-[0_8px_22px_rgba(109,40,217,0.28)]"
                      : "border border-purple-200/80 bg-[#FAF9FF] text-[#374151] hover:border-purple-300 hover:text-[#6D28D9]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Module Panel with Highlighted Keywords & Software Screenshot */}
          <div className="rounded-3xl border border-purple-100 bg-[#FAF9FF] p-6 sm:p-10 shadow-[0_18px_50px_rgba(109,40,217,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                  {current.eyebrow}
                </p>
                <h3 className="text-[26px] sm:text-[32px] font-extrabold tracking-[-0.025em] text-[#0F172A] leading-[1.15]">
                  {current.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#4B5563]">
                  {current.description}
                </p>

                {/* Highlighted Keywords */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {current.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-full border border-purple-200 bg-white px-3 py-1 text-[11.5px] font-bold text-[#6D28D9] shadow-2xs"
                    >
                      {kw}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2 pt-2">
                  {current.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-[13.5px] text-[#374151]">
                      <CheckCircle2 className="h-4 w-4 text-[#7C3AED] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href="/platform-details"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] hover:underline"
                  >
                    <span>
                      {sv
                        ? "Se detaljerade löne- och budgetberäkningar"
                        : "View detailed payroll & budget calculations"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-purple-200/80 bg-white shadow-[0_20px_45px_rgba(109,40,217,0.14)]">
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    className="w-full h-auto block object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2 & 3: Dedicated Payroll & Export + Built-In Compliance */}
        <div className="rounded-3xl border border-purple-200/80 bg-gradient-to-b from-[#FAF9FF] to-white p-6 sm:p-10 shadow-[0_14px_40px_rgba(109,40,217,0.06)] space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-purple-100 pb-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                <Wallet className="h-3.5 w-3.5" />
                <span>{sv ? "LÖNEHANTERING & REGELEFTERLEVNAD" : "PAYROLL & COMPLIANCE"}</span>
              </div>
              <h2 className="text-[24px] sm:text-[32px] font-extrabold tracking-[-0.025em] text-[#0F172A]">
                {sv
                  ? "Från godkända tidrapporter till enhetlig lönerapport."
                  : "From approved timesheets to unified payroll reporting."}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(sv
                ? ["Fortnox", "Visma", "Visita / HRF", "OB-tillägg", "CSV & Excel", "Digitala lönebesked"]
                : ["Fortnox", "Visma", "Visita / HRF", "OB Supplements", "CSV & Excel", "Digital Payslips"]
              ).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-purple-100/80 px-3 py-1 text-[11.5px] font-bold text-[#6D28D9]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {payrollHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-purple-200/70 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-purple-300 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-1.5">
                    {item.category}
                  </p>
                  <h3 className="text-[16px] font-extrabold text-[#0F172A] mb-1.5">{item.title}</h3>
                  <p className="text-[13px] leading-snug text-[#4B5563]">{item.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-purple-50">
                  {item.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-md bg-[#F5F3FF] border border-[#DDD6FE] px-2.5 py-0.5 text-[10.5px] font-mono font-semibold text-[#5B21B6]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tightly Connected Compliance & Support Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-purple-100/80">
            <div className="rounded-2xl border border-purple-100 bg-[#FAF9FF] p-4 space-y-1.5">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-[#7C3AED]" />
                <h4 className="text-[13.5px] font-bold text-[#0F172A]">
                  {sv ? "Skatteverket Personalliggare" : "Skatteverket Ledger"}
                </h4>
              </div>
              <p className="text-[12px] text-[#4B5563] leading-snug">
                {sv
                  ? "Godkänd digital personalliggare · tidsstämplade loggar."
                  : "Approved digital personalliggare · timestamped audit logs."}
              </p>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-[#FAF9FF] p-4 space-y-1.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#7C3AED]" />
                <h4 className="text-[13.5px] font-bold text-[#0F172A]">
                  {sv ? "Stöd för Visita / HRF" : "Visita / HRF Ready"}
                </h4>
              </div>
              <p className="text-[12px] text-[#4B5563] leading-snug">
                {sv
                  ? "Automatisk OB, semesterersättning & övertid."
                  : "Automatic OB supplements, holiday pay & overtime."}
              </p>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-[#FAF9FF] p-4 space-y-1.5">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-[#7C3AED]" />
                <h4 className="text-[13.5px] font-bold text-[#0F172A]">
                  {sv ? "Varningar för viloregler" : "Rest-Rule Alerts"}
                </h4>
              </div>
              <p className="text-[12px] text-[#4B5563] leading-snug">
                {sv
                  ? "Automatisk kontroll av dygns- och veckovila."
                  : "Built-in daily & weekly rest-period alerts."}
              </p>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-[#FAF9FF] p-4 space-y-1.5">
              <div className="flex items-center gap-2">
                <HeadphonesIcon className="h-4 w-4 text-[#7C3AED]" />
                <h4 className="text-[13.5px] font-bold text-[#0F172A]">
                  {sv ? "Personlig & mänsklig support" : "Dedicated Human Support"}
                </h4>
              </div>
              <p className="text-[12px] text-[#4B5563] leading-snug">
                {sv
                  ? "Svenska & engelska · branschkunnig support."
                  : "Swedish & English · hospitality-trained support."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
