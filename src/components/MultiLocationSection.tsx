import React from "react";
import { MapPin } from "lucide-react";

const locations = [
  { name: "Malmö – Main", revenue: "₹2,34,600" },
  { name: "Trelleborg", revenue: "₹1,12,430" },
  { name: "Lund", revenue: "₹98,210" },
];

export function MultiLocationSection() {
  return (
    <section id="multi-location" className="relative py-20 lg:py-24 bg-[#F7F5FC]">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Restaurant Image + Floating Locations Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[520px] lg:mx-0">
              <div className="overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.16)] border border-purple-100/80 bg-[#141022]">
                <img
                  src="/images/restaurant-exterior.jpg"
                  alt="Modern Arbetto restaurant exterior"
                  className="h-[260px] sm:h-[300px] w-full object-cover"
                />
              </div>

              {/* Floating Locations Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-right-6 sm:top-1/2 sm:-translate-y-1/2 w-full sm:w-[235px] rounded-2xl border border-white/90 bg-white/95 p-3 shadow-[0_20px_48px_rgba(109,40,217,0.15)] backdrop-blur-md space-y-2.5">
                {locations.map((loc) => (
                  <div
                    key={loc.name}
                    className="flex items-center gap-3 rounded-xl border border-purple-100/80 bg-[#FAF9FE] px-3 py-2.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-100 text-[#7C3AED]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-bold text-[#111827]">{loc.name}</p>
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#4B5563]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span>Live • {loc.revenue}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Copy */}
          <div className="lg:col-span-6 lg:pl-10 space-y-4">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
              MULTI-LOCATION
            </p>
            <h2 className="text-[30px] leading-[1.16] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
              Manage multiple restaurants
              <br />
              from a single dashboard.
            </h2>
            <p className="max-w-[460px] text-[15px] leading-[1.65] text-[#4B5563]">
              Get a unified view of sales, operations and team performance across all your locations — anytime, anywhere.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

