import React from "react";
import {
  UtensilsCrossed,
  Package,
  Users,
  CreditCard,
  BarChart3,
  CalendarDays,
} from "lucide-react";

const operationCards = [
  {
    title: "Orders & Tables",
    description: "Dine-in, take-away and table management.",
    icon: UtensilsCrossed,
  },
  {
    title: "Inventory",
    description: "Track stock, reduce waste and stay ready.",
    icon: Package,
  },
  {
    title: "Staff & Attendance",
    description: "Shifts, attendance and payroll.",
    icon: Users,
  },
  {
    title: "Payments",
    description: "Integrated, fast and secure payments.",
    icon: CreditCard,
  },
  {
    title: "Reports",
    description: "Real-time insights to grow your business.",
    icon: BarChart3,
  },
  {
    title: "Scheduling",
    description: "Plan shifts and stay fully covered.",
    icon: CalendarDays,
  },
];

export function OperationsSection() {
  return (
    <section id="operations" className="relative py-20 lg:py-24 bg-[#F7F5FC]">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 space-y-2.5">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
              A COMPLETE RESTAURANT OS
            </p>
            <h2 className="text-[30px] leading-[1.16] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
              All your restaurant operations,
              <br />
              in one place.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-12">
            <p className="text-[15px] leading-[1.65] text-[#4B5563]">
              From orders to inventory, staff to payments — Arbetto brings every part of your restaurant together, so you can run a smoother, more profitable business.
            </p>
          </div>
        </div>

        {/* 6 Cards Grid */}
        <div className="mt-11 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {operationCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group rounded-2xl border border-purple-100/90 bg-gradient-to-b from-white to-[#F5F1FD] p-5 shadow-[0_8px_24px_rgba(109,40,217,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-purple-200 hover:shadow-[0_14px_30px_rgba(109,40,217,0.1)]"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100/80 text-[#7C3AED] transition-colors group-hover:bg-[#7C3AED] group-hover:text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <h3 className="text-[14.5px] font-bold text-[#111827]">{card.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#4B5563]">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

