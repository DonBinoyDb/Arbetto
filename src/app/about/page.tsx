"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Layers, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookDemoModal } from "@/components/BookDemoModal";

const teamMembers = [
  {
    name: "Liju PS",
    role: "Founder",
    image: "/images/people/liju.jpg",
    bio: "Founder of Arbetto, leading the vision to unify restaurant scheduling, live attendance, and Swedish payroll into one intelligent platform.",
  },
  {
    name: "Philip Vaduva",
    role: "Director",
    image: "/images/people/philip.jpg",
    bio: "Directs operations and strategic growth, partnering with hospitality leaders and multi-location restaurant groups.",
  },
  {
    name: "Sreehari PS",
    role: "AI Engineer",
    image: "/images/people/sreehari.jpg",
    bio: "Builds Arbetto Intelligence — demand forecasting, shift optimization, and automated inventory alert models.",
  },
  {
    name: "Bijo K Binoy",
    role: "Full Stack Developer",
    image: "/images/people/bijo.jpg",
    bio: "Engineers end-to-end features across scheduling, live attendance tracking, and multi-tenant restaurant workflows.",
  },
  {
    name: "Bashaar Abdullah",
    role: "QA Engineer",
    image: "/images/people/bashar.png",
    bio: "Ensures reliability, accuracy, and zero-defect releases across every restaurant workflow and payroll calculation.",
  },
  {
    name: "Don Binoy",
    role: "Full Stack Developer",
    image: "/images/people/don.jpg",
    bio: "Builds fast, scalable interfaces and backend services powering the Arbetto Restaurant Operating System.",
  },
];

export default function AboutPage() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5FC] text-[#0F172A]">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F5F2FC] via-[#FAF8FF] to-[#F7F5FC] pt-16 pb-16 lg:pt-20 lg:pb-20">
          <div className="pointer-events-none absolute -top-24 right-[-5%] h-[420px] w-[420px] rounded-full bg-purple-400/20 blur-[110px]" />
          <div className="relative mx-auto max-w-[1220px] px-5 sm:px-8">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-100/70 px-3.5 py-1 text-[12px] font-semibold text-[#6D28D9]">
                About Arbetto
              </div>
              <h1 className="text-[38px] sm:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0F172A]">
                Built for the rhythm of modern restaurants.
              </h1>
              <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[#4B5563]">
                Arbetto was born in Sweden with a clear mission: replace disconnected spreadsheets, punch clocks, and manual payroll reconciliations with one intelligent Restaurant Operating System.
              </p>
            </div>
          </div>
        </section>

        {/* Team Photo & Story */}
        <section className="py-12 lg:py-16 bg-white border-y border-purple-100/80">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-3xl border border-purple-100 shadow-[0_24px_60px_rgba(109,40,217,0.14)]">
                  <img
                    src="/images/team.jpg"
                    alt="The Arbetto team"
                    className="w-full h-[300px] sm:h-[400px] object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                  OUR STORY &amp; ARCHITECTURE
                </p>
                <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-[#0F172A]">
                  Hospitality expertise meets deterministic engineering.
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#4B5563]">
                  From single-venue bistros in Lund and Trelleborg to multi-location restaurant groups in Malmö and Stockholm, teams rely on Arbetto to keep every shift, order, inventory item, and SEK payroll export in sync.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 rounded-2xl border border-purple-100 bg-[#FAF9FF] p-4">
                    <Globe className="h-5 w-5 text-[#7C3AED] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-[#0F172A]">Sweden-First Localization</p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Built for SEK currency, Europe/Stockholm timezone, Swedish OB supplement rules, and English &amp; Swedish languages.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-purple-100 bg-[#FAF9FF] p-4">
                    <Layers className="h-5 w-5 text-[#7C3AED] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-[#0F172A]">Multi-Tenant Isolation</p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Platform → Organization → Location → Department → Employee hierarchy with strict backend-enforced tenant isolation.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-purple-100 bg-[#FAF9FF] p-4">
                    <ShieldCheck className="h-5 w-5 text-[#7C3AED] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-[#0F172A]">Zero-Overwrite Attendance</p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Raw employee clock-ins and break logs are strictly preserved alongside scheduled rosters for full auditability.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Members Grid */}
        <section className="py-20 lg:py-24 bg-[#F7F5FC]">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                  <Users className="h-4 w-4" />
                  <span>MEET THE TEAM</span>
                </div>
                <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.025em] text-[#0F172A]">
                  The people behind Arbetto.
                </h2>
              </div>
              <p className="max-w-md text-[15px] text-[#4B5563]">
                A focused team of engineers, hospitality operators, and designers building the operating system for modern restaurants.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="overflow-hidden rounded-2xl border border-purple-100/90 bg-white shadow-[0_8px_24px_rgba(109,40,217,0.05)] transition-all hover:-translate-y-1 hover:border-purple-200 hover:shadow-[0_14px_32px_rgba(109,40,217,0.12)]"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#FAF9FF] border-b border-purple-100/70">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-[18px] font-bold text-[#0F172A]">{member.name}</h3>
                      <span className="rounded-full bg-purple-100/80 px-3 py-0.5 text-[11.5px] font-semibold text-[#6D28D9]">
                        {member.role}
                      </span>
                    </div>
                    <p className="text-[13.5px] leading-[1.6] text-[#4B5563]">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 bg-gradient-to-b from-[#F7F5FC] to-[#EFEAFB] border-t border-purple-100">
          <div className="mx-auto max-w-[760px] px-5 text-center sm:px-8">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7C3AED] mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              Work With Us
            </div>
            <h2 className="text-[30px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#0F172A]">
              Want to see Arbetto in your restaurant?
            </h2>
            <p className="mx-auto mt-3 max-w-[520px] text-[15px] leading-[1.65] text-[#4B5563]">
              Book a personalized walkthrough with our team and discover how Arbetto streamlines scheduling, attendance, and payroll.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setIsDemoOpen(true)}
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-7 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(109,40,217,0.3)] transition-all hover:brightness-105 cursor-pointer"
              >
                Book a Demo
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <Link
                href="/"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-purple-200 bg-white px-7 text-[14px] font-semibold text-[#111827] hover:bg-purple-50/50 transition-all"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <BookDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </div>
  );
}

