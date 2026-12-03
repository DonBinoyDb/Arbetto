import React from "react";

export function MobileExperienceSection() {
  return (
    <section id="mobile" className="relative overflow-hidden bg-[#F7F5FC] py-16 lg:py-24">
      {/* Flowing Purple Wave on Right */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          className="absolute -right-24 top-1/2 -translate-y-1/2 w-[900px] max-w-none opacity-65"
          viewBox="0 0 900 420"
          fill="none"
        >
          <defs>
            <linearGradient id="mobile-wave" x1="0" y1="360" x2="900" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#A855F7" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <path
            d="M40 340 C 220 260, 380 410, 560 280 C 710 170, 810 120, 920 70"
            stroke="url(#mobile-wave)"
            strokeWidth="56"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy & Store Badges */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
              MOBILE EXPERIENCE
            </p>
            <h2 className="text-[32px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[38px]">
              Your restaurant
              <br />
              in your pocket.
            </h2>
            <p className="max-w-[420px] text-[15px] leading-[1.65] text-[#4B5563]">
              Stay in control even when you&apos;re away. Monitor sales, manage orders, check inventory and more — right from your phone.
            </p>

            {/* App Store & Google Play Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#cta"
                className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-4 shadow-xs transition-all hover:border-purple-200 hover:shadow-sm"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#111827]" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.12.64-2.81 1.45-.61.71-1.15 1.86-1.01 2.97 1.07.08 2.15-.54 2.82-1.35z" />
                </svg>
                <div className="text-left leading-none">
                  <span className="block text-[9.5px] font-medium text-[#4B5563]">
                    Download on the
                  </span>
                  <span className="block text-[14px] font-bold text-[#111827] mt-0.5">
                    App Store
                  </span>
                </div>
              </a>

              <a
                href="#cta"
                className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-4 shadow-xs transition-all hover:border-purple-200 hover:shadow-sm"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path d="M3.6 2.3L13.8 12.5L3.6 22.7C3.2 22.3 3 21.7 3 21V4C3 3.3 3.2 2.7 3.6 2.3Z" fill="#4285F4" />
                  <path d="M17.4 8.9L13.8 12.5L3.6 2.3C4.1 1.9 4.8 1.9 5.6 2.3L17.4 8.9Z" fill="#34A853" />
                  <path d="M17.4 16.1L5.6 22.7C4.8 23.1 4.1 23.1 3.6 22.7L13.8 12.5L17.4 16.1Z" fill="#EA4335" />
                  <path d="M21.2 11C22 11.4 22 12.6 21.2 13L17.4 16.1L13.8 12.5L17.4 8.9L21.2 11Z" fill="#FBBC04" />
                </svg>
                <div className="text-left leading-none">
                  <span className="block text-[9px] font-semibold uppercase tracking-wide text-[#4B5563]">
                    GET IT ON
                  </span>
                  <span className="block text-[14px] font-bold text-[#111827] mt-0.5">
                    Google Play
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Arbetto Smartphone Image + Floating Metric Cards */}
          <div className="lg:col-span-7 relative flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-5 lg:pl-8">
            <img
              src="/images/Arbetto-Smartphone.png"
              alt="Arbetto Smartphone App"
              className="w-full max-w-[225px] sm:max-w-[245px] sm:translate-x-3 h-auto object-contain drop-shadow-[0_28px_55px_rgba(30,10,60,0.28)]"
            />

            {/* Floating Metric Cards Column */}
            <div className="relative z-10 flex flex-col gap-4 w-full max-w-[270px] sm:-ml-4">
              {/* Today's Sales Card */}
              <div className="rounded-2xl border border-white/90 bg-white/95 p-5 shadow-[0_18px_45px_rgba(109,40,217,0.14)] backdrop-blur-md">
                <p className="text-[12px] font-medium text-[#6B7280]">Today&apos;s Sales</p>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[24px] font-extrabold tracking-tight text-[#111827]">
                      ₹1,24,360
                    </p>
                    <p className="mt-1 text-[12px] font-semibold text-emerald-600">+12.5%</p>
                  </div>
                  <svg viewBox="0 0 90 36" className="h-9 w-22 shrink-0">
                    <defs>
                      <linearGradient id="mini-spark" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M2 28 C 18 26, 26 14, 42 18 C 56 22, 68 8, 88 6 L 88 36 L 2 36 Z"
                      fill="url(#mini-spark)"
                    />
                    <path
                      d="M2 28 C 18 26, 26 14, 42 18 C 56 22, 68 8, 88 6"
                      fill="none"
                      stroke="#7C3AED"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Orders Card */}
              <div className="rounded-2xl border border-white/90 bg-white/95 p-5 shadow-[0_18px_45px_rgba(109,40,217,0.12)] backdrop-blur-md w-[200px]">
                <p className="text-[12px] font-medium text-[#6B7280]">Orders</p>
                <p className="mt-1.5 text-[26px] font-extrabold tracking-tight text-[#111827]">
                  342
                </p>
                <p className="mt-1 text-[12px] font-semibold text-emerald-600">+8.1%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
