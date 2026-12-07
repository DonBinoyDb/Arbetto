"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, FileText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function TermsAndConditionsPage() {
  const { lang } = useLanguage();
  const sv = lang === "sv";

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5FC] text-[#0F172A]">
      <Navbar />

      <main className="flex-1 pt-28 pb-16 lg:pt-32 lg:pb-20">
        <div className="mx-auto max-w-[860px] px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#6D28D9] hover:text-[#5B21B6] mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            {sv ? "Tillbaka till startsidan" : "Back to Home"}
          </Link>

          <div className="rounded-3xl border border-purple-100 bg-white p-7 sm:p-11 shadow-[0_12px_40px_rgba(109,40,217,0.06)] space-y-8">
            <div className="border-b border-purple-100 pb-6 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
                <FileText className="h-3.5 w-3.5" />
                {sv ? "Juridik & Tjänstevillkor" : "Legal & Service Terms"}
              </div>
              <h1 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#0F172A]">
                {sv ? "Allmänna villkor" : "Terms & Conditions"}
              </h1>
              <p className="text-sm text-[#6B7280]">
                {sv ? "Senast uppdaterad: december 2026" : "Last updated: December 2026"}
              </p>
            </div>

            {sv ? (
              <div className="space-y-6 text-[14.5px] leading-[1.7] text-[#374151]">
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">1. Godkännande av villkor</h2>
                  <p>
                    Genom att besöka Arbettos webbplats eller använda Arbettos plattform godkänner du dessa allmänna villkor för egen del eller för den restaurangorganisation du företräder.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">2. Plattformstjänster</h2>
                  <p>
                    Arbetto tillhandahåller molnbaserade verktyg för schemaläggning, digital personalliggare, tidavstämning, kollektivavtalsberäkningar samt löneexport till Fortnox och Visma.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">3. Kundens ansvar</h2>
                  <p>
                    Respektive organisation ansvarar för korrekta personaluppgifter, verifiering av kollektivavtalsregler och löneattest före utbetalning samt korrekt rolltilldelning.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">4. Äganderätt till data</h2>
                  <p>
                    Din organisation behåller full äganderätt till all schema-, närvaro- och lönedata som registreras i Arbetto. Vi upprätthåller strikt multi-tenant-isolering.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">5. Tillämplig lag</h2>
                  <p>
                    Dessa villkor regleras av svensk lag. Eventuella tvister ska avgöras av svensk domstol.
                  </p>
                </section>
              </div>
            ) : (
              <div className="space-y-6 text-[14.5px] leading-[1.7] text-[#374151]">
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">1. Acceptance of Terms</h2>
                  <p>
                    By accessing the Arbetto website or using the Arbetto Restaurant Operating System, you agree to be bound by these Terms &amp; Conditions on behalf of yourself or the restaurant organization you represent.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">2. Platform Services</h2>
                  <p>
                    Arbetto provides cloud-based tools for department scheduling, digital attendance and staff ledger (Personalliggare) logging, timesheet reconciliation, collective agreement calculations, and payroll export integrations (such as Fortnox and Visma).
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">3. Customer Responsibilities</h2>
                  <p>
                    Each organization is responsible for maintaining accurate employee records, verifying collective agreement rules and payroll approvals prior to disbursement, and ensuring authorized role assignments across Super Admin, Owner, Manager, and Employee accounts.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">4. Data Ownership &amp; Confidentiality</h2>
                  <p>
                    Your organization retains full ownership of all operational, scheduling, attendance, and payroll data entered into Arbetto. We maintain strict multi-tenant isolation and treat all customer data as confidential.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">5. Governing Law</h2>
                  <p>
                    These Terms &amp; Conditions are governed by and construed in accordance with the laws of Sweden. Any disputes arising in connection with these terms shall be subject to the jurisdiction of Swedish courts.
                  </p>
                </section>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
