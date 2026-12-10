"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPolicyPage() {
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
                <ShieldCheck className="h-3.5 w-3.5" />
                {sv ? "GDPR & Dataskydd" : "GDPR & Data Protection"}
              </div>
              <h1 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#0F172A]">
                {sv ? "Integritetspolicy" : "Privacy Policy"}
              </h1>
              <p className="text-sm text-[#6B7280]">
                {sv ? "Senast uppdaterad: december 2026" : "Last updated: December 2026"}
              </p>
            </div>

            {sv ? (
              <div className="space-y-6 text-[14.5px] leading-[1.7] text-[#374151]">
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">1. Översikt</h2>
                  <p>
                    Arbetto (&ldquo;vi&rdquo;, &ldquo;vår&rdquo;) värnar om din integritet och behandlar personuppgifter i enlighet med EU:s dataskyddsförordning (GDPR) och svensk dataskyddslagstiftning.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">2. Uppgifter vi samlar in</h2>
                  <p>
                    När du bokar en demo eller använder Arbetto kan vi behandla kontaktuppgifter (namn, jobbmejladress, restaurang/koncern), schemaläggningsdata, tidstämplingar för digital personalliggare samt löneunderlag från din organisation.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">3. Isolering &amp; säkerhet</h2>
                  <p>
                    Varje restaurangorganisation på Arbetto körs i en strikt isolerad multi-tenant-miljö. Ursprungliga tidstämplingar, personalprofiler och löneregler delas aldrig mellan olika kunder.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">4. Ändamål &amp; lagring</h2>
                  <p>
                    Uppgifter behandlas enbart för att leverera schemaläggning, digital personalliggare enligt Skatteverkets krav, kollektivavtalsberäkningar och lönerapporter, samt för att besvara demoförfrågningar.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">5. Dina rättigheter</h2>
                  <p>
                    Enligt GDPR har du rätt att begära tillgång till, rättelse av eller radering av dina personuppgifter. Kontakta din restaurangadministratör eller Arbettos support vid frågor.
                  </p>
                </section>
              </div>
            ) : (
              <div className="space-y-6 text-[14.5px] leading-[1.7] text-[#374151]">
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">1. Overview</h2>
                  <p>
                    Arbetto (&ldquo;we&rdquo;, &ldquo;our&rdquo;) respects your privacy and processes personal data in accordance with the EU General Data Protection Regulation (GDPR) and applicable Swedish data protection laws. This policy explains how we handle data across our website and Restaurant Operating System.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">2. Data We Collect</h2>
                  <p>
                    When you request a demo, contact our team, or use the Arbetto platform, we may collect contact details (such as name, work email, and restaurant or group name), operational scheduling records, digital staff ledger (Personalliggare) timestamps, and payroll export metadata provided by your organization.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">3. Multi-Tenant Isolation &amp; Security</h2>
                  <p>
                    Every restaurant organization on Arbetto operates within a strictly isolated multi-tenant environment. Raw attendance logs, employee records, and salary configurations are never shared across tenants and are protected using encrypted transport and role-based access controls.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">4. Purpose &amp; Retention</h2>
                  <p>
                    We process personal data solely to deliver scheduling, time tracking, staff ledgers that meet Swedish Tax Agency requirements, collective agreement calculations, and payroll exports, as well as to respond to demo inquiries. Data is retained only for as long as required by your organization or applicable Swedish accounting and labor legislation.
                  </p>
                </section>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold text-[#0F172A]">5. Your Rights</h2>
                  <p>
                    Under GDPR, you have the right to access, correct, export, or request deletion of your personal data, as well as the right to restrict or object to certain processing. For privacy requests, please reach out to your restaurant administrator or contact Arbetto support.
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
