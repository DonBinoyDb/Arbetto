"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function MultiLocationSection() {
  const { lang } = useLanguage();
  const sv = lang === "sv";

  return (
    <section id="multi-location" className="relative py-20 lg:py-24 bg-[#F7F5FC]">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Restaurant Exterior Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[540px] lg:mx-0">
              <div className="overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.16)] border border-purple-100/80 bg-[#141022]">
                <img
                  src="/images/restaurant-exterior.jpg"
                  alt="Modern Arbetto restaurant exterior"
                  className="h-[260px] sm:h-[320px] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Copy */}
          <div className="lg:col-span-6 lg:pl-10 space-y-4">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
              {sv ? "FLERA RESTAURANGER" : "MULTI-LOCATION"}
            </p>
            <h2 className="text-[30px] leading-[1.16] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
              {sv
                ? "Hantera alla dina restauranger från en och samma vy."
                : "Manage multiple restaurants from a single dashboard."}
            </h2>
            <p className="max-w-[460px] text-[15px] leading-[1.65] text-[#4B5563]">
              {sv
                ? "Få en samlad överblick över försäljning, drift och personalens prestationer på samtliga restauranger. När som helst och var du än befinner dig."
                : "Get a unified view of sales, operations and team performance across all your locations — anytime, anywhere."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
