import React from "react";
import Link from "next/link";
import { ArbettoLogo } from "./ArbettoLogo";

export function Footer() {
  return (
    <footer className="border-t border-purple-100 bg-white py-10 text-xs text-slate-500">
      <div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <ArbettoLogo variant="dark" size="sm" />
          <p className="font-mono text-[11px] text-slate-400">
            © 2026 Arbetto Technologies. Sweden (SEK) • Europe/Stockholm.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-[13px] font-medium text-slate-600">
          <Link href="/#operations" className="hover:text-[#7C3AED] transition-colors">
            Operations
          </Link>
          <Link href="/#workforce-demo" className="hover:text-[#7C3AED] transition-colors">
            Live Demo
          </Link>
          <Link href="/#roles" className="hover:text-[#7C3AED] transition-colors">
            Governance
          </Link>
          <Link href="/#intelligence" className="hover:text-[#7C3AED] transition-colors">
            Intelligence
          </Link>
          <Link href="/about" className="hover:text-[#7C3AED] transition-colors">
            About & Team
          </Link>
        </div>
      </div>
    </footer>
  );
}
