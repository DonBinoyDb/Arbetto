"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { BookDemoModal } from "./BookDemoModal";

export function CtaSection() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <section id="cta" className="relative overflow-hidden bg-gradient-to-b from-[#F7F5FC] to-[#EFEAFB] py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 h-[240px] w-[720px] rounded-full bg-purple-400/20 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[760px] px-5 text-center sm:px-8">
        <h2 className="text-[32px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[42px]">
          Ready to run a smarter restaurant?
        </h2>

        <p className="mx-auto mt-4 max-w-[540px] text-[15px] leading-[1.65] text-[#4B5563]">
          See how Arbetto can simplify your operations, reduce costs and help your restaurant grow — book a personalized demo today.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => setIsDemoOpen(true)}
            className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-7 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(109,40,217,0.3)] transition-all hover:brightness-105 hover:shadow-[0_14px_34px_rgba(109,40,217,0.38)] cursor-pointer"
          >
            Book a Demo
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} />
          </button>

          <Link
            href="/about"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-7 text-[14px] font-semibold text-[#111827] shadow-xs transition-all hover:border-purple-300 hover:bg-purple-50/50"
          >
            <MessageSquare className="h-4 w-4 text-[#6D28D9]" strokeWidth={2} />
            About &amp; Team
          </Link>
        </div>
      </div>

      <BookDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </section>
  );
}
