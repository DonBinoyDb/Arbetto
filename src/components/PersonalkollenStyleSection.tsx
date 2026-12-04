"use client";

import React, { useState } from "react";
import {
  CalendarDays,
  Clock,
  Wallet,
  Coins,
  FileCheck2,
  TrendingUp,
  Plug,
  ShieldCheck,
  CheckCircle2,
  HeadphonesIcon,
  AlertTriangle,
  Sparkles,
} from "lucide-react";

const platformModules = [
  {
    id: "scheduling",
    label: "Scheduling",
    icon: CalendarDays,
    eyebrow: "SMART ROSTERING",
    title: "Plan shifts with real-time labor cost control.",
    description:
      "Built with restaurateurs to handle last-minute booking surges, sick calls, and shift swaps. See live labor cost % against your sales budget as you schedule, with automatic warnings for daily and weekly rest rules.",
    bullets: [
      "Live labor cost & budget % calculated directly in the schedule",
      "Automatic alerts for daily & weekly rest-rule compliance (dygns- & veckovila)",
      "Department grids for Kitchen, Bar, Service & Cleaning — including overnight shifts",
      "Staff view shifts, submit availability, and swap or claim open shifts in the mobile app",
    ],
    previewTitle: "Weekly Labor Cost vs. Budget",
    previewStats: [
      { label: "Planned Labor Cost", value: "24.8%", note: "Target: ≤ 26%" },
      { label: "Scheduled Hours", value: "312 h", note: "4 departments" },
      { label: "Rest-Rule Warnings", value: "0", note: "100% compliant" },
    ],
  },
  {
    id: "timeclock",
    label: "Time Clock & Ledger",
    icon: Clock,
    eyebrow: "DIGITAL STÄMPELKLOCKA",
    title: "Skatteverket-ready digital staff ledger & attendance.",
    description:
      "Staff clock in and out effortlessly from mobile, tablet, or terminal. Arbetto compares actual punches against the planned schedule and flags late arrivals, missed clock-outs, or overtime for quick manager approval.",
    bullets: [
      "Approved digital staff ledger (Personalliggare) ready for Skatteverket inspections",
      "Strict preservation of raw clock-in, break, and clock-out timestamps",
      "Automatic deviation flagging: late arrivals, unscheduled overtime & forgotten punches",
      "One-tap absence handling for sick leave, VAB, vacation, and parental leave",
    ],
    previewTitle: "Live Attendance & Ledger Status",
    previewStats: [
      { label: "Clocked In Now", value: "18 / 18", note: "All shifts covered" },
      { label: "Ledger Status", value: "Active", note: "Skatteverket ready" },
      { label: "Pending Deviations", value: "2", note: "Ready to review" },
    ],
  },
  {
    id: "payroll",
    label: "Payroll & Agreements",
    icon: Wallet,
    eyebrow: "SWEDISH PAYROLL & KOLLEKTIVAVTAL",
    title: "From approved timesheets to finished payroll in clicks.",
    description:
      "Because scheduling and time tracking live in the same platform as payroll, you never re-enter hours. Arbetto automatically calculates OB supplements, holiday pay, and overtime under Swedish collective agreements.",
    bullets: [
      "Built-in support for Visita / HRF and Visita / Unionen collective agreements",
      "Automatic calculation of OB supplements, storhelgstillägg, and overtime",
      "Review and approve monthly payroll in a few clicks with zero spreadsheet exports",
      "Digital payslips delivered directly to employees + Fortnox & Visma integration",
    ],
    previewTitle: "Monthly Payroll Readiness",
    previewStats: [
      { label: "Agreement Engine", value: "Visita / HRF", note: "OB auto-applied" },
      { label: "Export Format", value: "Fortnox / Visma", note: "CSV & Excel" },
      { label: "Reconciled Shifts", value: "100%", note: "Zero manual edits" },
    ],
  },
  {
    id: "tips",
    label: "Tips & Personnel",
    icon: Coins,
    eyebrow: "DRICKS & DIGITAL CONTRACTS",
    title: "Fair tip distribution and digital employee records.",
    description:
      "Automate tip pooling and distribution based on hours worked, role, or shift. Keep all employee cards, digital employment contracts (anställningsbevis), and certifications organized in one secure place.",
    bullets: [
      "Automated tip distribution by worked hours, department, or custom rules",
      "Digital employment contracts (anställningsbevis) signed and stored securely",
      "Centralized staff profiles with tax details, bank info & certificates",
      "Full Swedish (sv) & English (en) support across web and mobile",
    ],
    previewTitle: "Tips & Staff Records",
    previewStats: [
      { label: "Tip Distribution", value: "Automated", note: "By hours & role" },
      { label: "Digital Contracts", value: "Signed", note: "Anställningsbevis" },
      { label: "Data Isolation", value: "Strict", note: "Multi-tenant" },
    ],
  },
];

const integrations = [
  {
    category: "POS SYSTEMS (KASSASYSTEM)",
    title: "Live Sales Sync",
    description:
      "Connect your POS to compare real-time revenue per worked hour and forecast staffing needs from actual sales trends.",
    badges: ["Real-time Sales", "Revenue / Hour", "Demand Sync"],
  },
  {
    category: "BOOKING SYSTEMS (BORDSBOKNING)",
    title: "Smart Cover Forecasting",
    description:
      "Sync table reservations and guest covers so kitchen and floor managers schedule the exact right team for every service.",
    badges: ["Cover Forecasts", "Peak Alerts", "Floor Planning"],
  },
  {
    category: "ACCOUNTING & PAYROLL",
    title: "Fortnox & Visma Ready",
    description:
      "Send reconciled hours, OB supplements, and salary files directly to Fortnox, Visma, or your bookkeeping workflow.",
    badges: ["Fortnox", "Visma", "CSV & Excel"],
  },
];

export function PersonalkollenStyleSection() {
  const [activeTab, setActiveTab] = useState("scheduling");
  const current = platformModules.find((m) => m.id === activeTab) ?? platformModules[0];

  return (
    <section className="py-20 lg:py-24 bg-[#FAF9FF] border-t border-purple-100/80">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-20">
        {/* Part 1: Schedule, Time & Payroll in One Platform */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
              END-TO-END HOSPITALITY WORKFLOW
            </p>
            <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.12]">
              Schedule, time &amp; payroll in the same platform.
            </h2>
            <p className="text-[15px] text-[#4B5563] leading-relaxed">
              Every step flows seamlessly from planning the roster to digital clock-ins, deviation checks, and Swedish payroll — with zero duplicate data entry.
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
                      : "border border-purple-200/80 bg-white text-[#374151] hover:border-purple-300 hover:text-[#6D28D9]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Module Panel */}
          <div className="rounded-3xl border border-purple-100 bg-white p-6 sm:p-10 shadow-[0_18px_50px_rgba(109,40,217,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                  {current.eyebrow}
                </p>
                <h3 className="text-[26px] sm:text-[32px] font-extrabold tracking-[-0.025em] text-[#0F172A] leading-[1.15]">
                  {current.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#4B5563]">
                  {current.description}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {current.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-[13.5px] text-[#374151]">
                      <CheckCircle2 className="h-4 w-4 text-[#7C3AED] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-purple-100 bg-gradient-to-b from-[#FAF9FF] to-[#F3EEFC] p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-purple-200/60 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                      {current.previewTitle}
                    </span>
                    <Sparkles className="h-4 w-4 text-[#7C3AED]" />
                  </div>

                  <div className="space-y-3">
                    {current.previewStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="flex items-center justify-between rounded-xl border border-white bg-white/90 px-4 py-3 shadow-2xs"
                      >
                        <div>
                          <p className="text-[11.5px] font-medium text-[#6B7280]">{stat.label}</p>
                          <p className="text-[11px] font-semibold text-[#7C3AED] mt-0.5">{stat.note}</p>
                        </div>
                        <p className="text-[18px] font-extrabold tracking-tight text-[#0F172A]">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Analytics & Ecosystem Integrations */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                <Plug className="h-4 w-4" />
                <span>ECOSYSTEM &amp; INSIGHTS</span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#0F172A]">
                Connected to your POS, bookings &amp; accounting.
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] text-[#4B5563]">
              Combine sales, table reservations, and labor costs in real time so you can protect margins on every service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {integrations.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-purple-100 bg-white p-6 shadow-[0_8px_24px_rgba(109,40,217,0.05)] flex flex-col justify-between"
              >
                <div>
                  <p className="text-[10.5px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-2">
                    {item.category}
                  </p>
                  <h3 className="text-[17px] font-bold text-[#0F172A] mb-2">{item.title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-5 mt-5 border-t border-purple-50">
                  {item.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-md bg-[#F5F3FF] border border-[#DDD6FE] px-2.5 py-1 text-[10.5px] font-mono font-semibold text-[#5B21B6]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 3: Swedish Hospitality Compliance & Support Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-purple-100 bg-white p-5 space-y-2">
            <FileCheck2 className="h-5 w-5 text-[#7C3AED]" />
            <h4 className="text-[14.5px] font-bold text-[#0F172A]">Skatteverket Ledger</h4>
            <p className="text-[12.5px] text-[#4B5563] leading-relaxed">
              Approved digital personalliggare with timestamped audit logs for every shift.
            </p>
          </div>

          <div className="rounded-2xl border border-purple-100 bg-white p-5 space-y-2">
            <ShieldCheck className="h-5 w-5 text-[#7C3AED]" />
            <h4 className="text-[14.5px] font-bold text-[#0F172A]">Visita / HRF Ready</h4>
            <p className="text-[12.5px] text-[#4B5563] leading-relaxed">
              Automatic OB supplements, holiday pay, and overtime under Swedish agreements.
            </p>
          </div>

          <div className="rounded-2xl border border-purple-100 bg-white p-5 space-y-2">
            <AlertTriangle className="h-5 w-5 text-[#7C3AED]" />
            <h4 className="text-[14.5px] font-bold text-[#0F172A]">Rest-Rule Alerts</h4>
            <p className="text-[12.5px] text-[#4B5563] leading-relaxed">
              Built-in warnings if a draft roster violates daily or weekly rest periods.
            </p>
          </div>

          <div className="rounded-2xl border border-purple-100 bg-white p-5 space-y-2">
            <HeadphonesIcon className="h-5 w-5 text-[#7C3AED]" />
            <h4 className="text-[14.5px] font-bold text-[#0F172A]">4.9/5 Support</h4>
            <p className="text-[12.5px] text-[#4B5563] leading-relaxed">
              Accessible, hospitality-trained support in both Swedish and English.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

