"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Clock,
  ShieldCheck,
  Lock,
  Database,
  UserCheck,
  Volume2,
  VolumeX,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function WorkforceShowcaseSection() {
  const reduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const sv = lang === "sv";
  const clockInImage = sv ? "/images/CLOCK-IN-sv.png" : "/images/CLOCK-IN.png";
  const clockInAlt = sv ? "Stämpla in för dagens pass i mobilen" : "Clock in for today's shift on mobile";

  return (
    <>
      {/* 1. Purpose-Built for Hospitality Realities & Mobile Portal (Points 38–53) */}
      <section className="py-18 lg:py-22 overflow-x-clip bg-white border-t border-purple-100/70">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end mb-12">
            <div className="lg:col-span-6 space-y-2.5">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                {sv ? "PERSONALHANTERING FÖR RESTAURANGBRANSCHEN" : "HOSPITALITY WORKFORCE"}
              </p>
              <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.12]">
                {sv
                  ? "Utvecklat för branschens vardag."
                  : "Purpose-Built for Hospitality Realities."}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pl-8">
              <p className="text-[14.5px] text-slate-600 leading-relaxed">
                {sv
                  ? "Restauranger har ofta hög personalomsättning, komplexa arbetsscheman med nattpass och delade arbetspass, varierande lönenivåer och höga krav på regelefterlevnad. Arbetto samlar allt i en plattform:"
                  : "Restaurants face high staff turnover, complex shift patterns (overnight and split shifts), varying wage rates, and strict compliance requirements. Arbetto solves these with unified live workspaces:"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
            <motion.div
              className="rounded-2xl border border-[#EDE9FE] bg-[#FAF9FF] overflow-hidden shadow-xs"
              initial={reduceMotion ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
            >
              <div className="relative border-b border-[#EDE9FE] bg-[#F3EFFC]">
                <a href="/images/rest1.png" target="_blank" rel="noreferrer" aria-label={sv ? "Visa driftbilden i full storlek" : "Open operations screenshot at full size"} className="relative block aspect-[6/5] overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-purple-600">
                  <Image
                    src="/images/rest1.png"
                    alt="Live Restaurant Operations"
                    width={3840}
                    height={3207}
                    unoptimized
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                </a>
              </div>
              <div className="p-5">
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-1">
                  {sv ? "Liveöversikt för drift" : "Live Restaurant Operations"}
                </p>
                <h3 className="font-bold text-slate-900 text-[15px]">
                  {sv ? "En samlad plattform för restaurangpersonal" : "Shared Operational Workspace"}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {sv
                    ? "En gemensam arbetsyta som knyter samman servering, bar och kök."
                    : "Multi-department operational workspace connecting Front-of-House, Bar, and Kitchen."}
                </p>
              </div>
            </motion.div>

            <motion.div
              className="rounded-2xl border border-[#7C3AED] bg-white overflow-hidden shadow-[0_10px_28px_-6px_rgba(109,40,217,0.18)]"
              initial={reduceMotion ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
            >
              <div className="relative border-b border-[#EDE9FE] bg-[#F3EFFC]">
                <a href="/images/schedule.png" target="_blank" rel="noreferrer" className="relative block isolate aspect-[6/5] overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-purple-600">
                  <Image
                    src="/images/schedule.png"
                    alt="Department Scheduling Grid"
                    width={3840}
                    height={1809}
                    unoptimized
                    className="pointer-events-none absolute inset-0 h-full w-full origin-top-left scale-[1.35] object-cover object-left-top"
                  />
                </a>
                <span className="absolute top-2.5 right-2.5 bg-[#7C3AED] text-white text-[9px] font-bold px-2.5 py-1 rounded-full">
                  {sv ? "Kärnfunktion" : "Core Feature"}
                </span>
              </div>
              <div className="p-5">
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-1">
                  {sv ? "Veckoschemaläggning" : "Weekly Scheduling"}
                </p>
                <h3 className="font-bold text-slate-900 text-[15px]">
                  {sv ? "Schemaläggning per avdelning" : "Department Scheduling Grid"}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {sv
                    ? "Planera veckans arbetspass för kök, bar, servering och städ, med fullt stöd för nattpass."
                    : "Weekly rosters across Kitchen, Bar, Service, and Cleaning — with full overnight shift support."}
                </p>
              </div>
            </motion.div>

            <motion.div
              className="rounded-2xl border border-[#EDE9FE] bg-[#FAF9FF] overflow-hidden shadow-xs"
              initial={reduceMotion ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
            >
              <div className="aspect-[6/5] overflow-hidden border-b border-[#EDE9FE] bg-[#F3EFFC] pt-3">
                <div className="relative mx-auto aspect-[1/2] w-[72%] max-w-[288px] rounded-[28px] bg-slate-950 p-2 pt-4 shadow-[0_12px_24px_-8px_rgba(30,10,60,0.35)] ring-1 ring-slate-700">
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1.5 h-1 w-9 -translate-x-1/2 rounded-full bg-slate-600"
                  />
                  <div className="relative h-full overflow-hidden rounded-[24px] bg-[#F7F7FA]">
                    <Image
                      src={clockInImage}
                      alt={clockInAlt}
                      fill
                      unoptimized
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-1">
                  {sv ? "Personalportal" : "Employee Portal"}
                </p>
                <h3 className="font-bold text-slate-900 text-[15px]">
                  {sv ? "Självservice direkt i mobilen" : "Mobile Self-Service Portal"}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {sv
                    ? "Personalen kan se sina scheman, stämpla in och ut, registrera raster, ansöka om ledighet och ange tillgänglighet från valfri enhet."
                    : "View schedules, clock in/out, log breaks, request leave, and set availability — from any device."}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. MOVED UP: All the Tools You Need for Powerful Workforce Management */}
      <section id="tools" className="py-20 lg:py-24 bg-[#F7F5FC] border-t border-purple-100/70">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED] mb-2">
              {sv ? "KÄRNFUNKTIONER" : "CORE PLATFORM CAPABILITIES"}
            </p>
            <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.1]">
              {sv
                ? "Alla verktyg du behöver för smart personalhantering"
                : "All the Tools You Need for Powerful Workforce Management"}
            </h2>
            <p className="text-[15px] text-slate-600 mt-4">
              {sv
                ? "AI-stödd personalhantering från digital stämpelklocka till enhetlig lönerapport."
                : "AI-powered workforce orchestration from live punch clocks to unified payroll reporting."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* Availability & Leave Management */}
            <div className="rounded-2xl bg-white border-2 border-[#7C3AED] overflow-hidden shadow-[0_10px_28px_-6px_rgba(109,40,217,0.22)] flex flex-col lg:col-span-2">
              <div className="p-4 pb-0">
                <div className="relative overflow-hidden rounded-xl bg-[#F5F3FF] border border-[#DDD6FE]">
                  <a
                    href="/images/attendance1.png"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={sv ? "Visa bilden i full storlek" : "Open attendance screenshot at full size"}
                    className="block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-purple-600"
                  >
                    <Image
                      src="/images/attendance1.png"
                      alt="Availability & Leave Management"
                      width={3711}
                      height={2076}
                      unoptimized
                      className="block h-auto w-full"
                    />
                  </a>
                </div>
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED]">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <span className="bg-[#7C3AED] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                    {sv ? "Mest använd" : "Most Used"}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-base">
                  {sv ? "Tillgänglighet & frånvaro" : "Availability & Leave Management"}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed flex-1">
                  {sv
                    ? "Personalen uppger tillgänglighet och ansöker om semester, sjukfrånvaro eller VAB direkt i mobilen."
                    : "Staff can share their availability and request vacation, sick leave, or leave to care for a sick child directly from their phones."}
                </p>
                <div className="pt-4 border-t border-[#EDE9FE] flex flex-wrap gap-1.5">
                  {(sv ? ["Semester", "Sjukfrånvaro", "VAB"] : ["Vacation", "Sick Leave", "Sick Child Care Leave"]).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-[#F5F3FF] border border-[#DDD6FE] text-[9px] font-mono text-[#5B21B6] font-bold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Digital Time & Attendance */}
            <div className="rounded-2xl bg-white border border-[#EDE9FE] overflow-hidden shadow-[0_6px_20px_-4px_rgba(109,40,217,0.08)] flex flex-col">
              <div className="p-4 pb-0">
                <div className="relative aspect-[5/4] sm:aspect-auto sm:h-[340px] overflow-hidden rounded-xl bg-[#FAF9FF] border border-[#EDE9FE]">
                  <Image
                    src="/images/emp.jpeg"
                    alt="Digital Time & Attendance"
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED]">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">
                  {sv ? "Digital tid & närvaro" : "Digital Time & Attendance"}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed flex-1">
                  {sv
                    ? "Stämpling för in/ut och raster i realtid. Ursprungliga tidsstämplar bevaras alltid."
                    : "Live clock-in, break, and clock-out tracking with strict preservation of raw attendance timestamps."}
                </p>
                <div className="pt-4 border-t border-[#F5F3FF] text-xs font-bold text-[#5B21B6] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#7C3AED]" />
                  <span>{sv ? "Sparade tidstämplingar" : "No Overwrites · Raw Preservation"}</span>
                </div>
              </div>
            </div>

            {/* Multi-Tenant Security & Localization */}
            <div className="rounded-2xl bg-white border border-[#EDE9FE] overflow-hidden shadow-[0_6px_20px_-4px_rgba(109,40,217,0.08)] flex flex-col">
              <div className="p-4 pb-0">
                <div className="relative aspect-[5/4] sm:aspect-auto sm:h-[340px] overflow-hidden rounded-xl bg-gradient-to-br from-[#4C1D95] to-[#6D28D9] border border-[#6D28D9] flex items-center justify-center">
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    <div className="absolute w-20 h-20 rounded-full border border-[#A78BFA]/50" />
                    <div className="absolute w-14 h-14 rounded-full border border-[#C4B5FD]/30 border-dashed" />
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                      className="absolute inset-0"
                    >
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#A78BFA] ring-2 ring-[#DDD6FE]/50" />
                    </motion.div>
                    <div className="relative z-10 w-8 h-8 rounded-full bg-white/15 border border-white/30 flex items-center justify-center">
                      <Database className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 text-[9px] font-mono font-bold text-white/75">
                    {sv ? "Strikt isolering" : "Strict Tenant Isolation"}
                  </div>
                </div>
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED]">
                  <Lock className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">
                  {sv ? "Säkerhet & språkstöd" : "Multi-Tenant Security & Localization"}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed flex-1">
                  {sv
                    ? "Secure-by-design-arkitektur med fullt språkstöd på svenska och engelska."
                    : "Backend-enforced tenant isolation with full Swedish and English support."}
                </p>
                <div className="pt-4 border-t border-[#F5F3FF] text-xs font-bold text-[#5B21B6] flex items-center justify-between">
                  <span>{sv ? "Svenska & Engelska" : "Swedish & English"}</span>
                  <span className="text-[#6D28D9]">{sv ? "Isolerad data" : "Strict Isolation"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Read More Link to Platform Details (Governance, Audit & Cost Calculations) */}
          <div className="mt-10 flex justify-center">
            <Link
              href="/platform-details"
              className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-5 py-2.5 text-xs font-semibold text-[#6D28D9] shadow-2xs transition-all hover:border-purple-300 hover:bg-purple-50"
            >
              <span>
                {sv
                  ? "Läs mer om rollstyrning, revisionsloggar och kostnadsberäkningar"
                  : "Read more about Role Governance, Audit & Cost Calculations"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function ProductOverviewVideoSection() {
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { lang } = useLanguage();
  const sv = lang === "sv";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    video.defaultMuted = false;

    let fallbackMuted = false;

    const handleVolumeChange = () => {
      setIsMuted(video.muted);
    };

    const unmuteOnGesture = () => {
      if (fallbackMuted && video.muted) {
        video.muted = false;
        video.volume = 1;
        setIsMuted(false);
        fallbackMuted = false;
        if (!video.paused) {
          video.play().catch(() => {});
        }
      }
      if (!fallbackMuted) {
        window.removeEventListener("pointerdown", unmuteOnGesture);
        window.removeEventListener("keydown", unmuteOnGesture);
        window.removeEventListener("touchstart", unmuteOnGesture);
      }
    };

    video.addEventListener("volumechange", handleVolumeChange);
    window.addEventListener("pointerdown", unmuteOnGesture);
    window.addEventListener("keydown", unmuteOnGesture);
    window.addEventListener("touchstart", unmuteOnGesture);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.muted = false;
            video.volume = 1;
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise
                .then(() => {
                  fallbackMuted = false;
                  setIsMuted(false);
                })
                .catch(() => {
                  fallbackMuted = true;
                  video.muted = true;
                  setIsMuted(true);
                  video.play().catch(() => {});
                });
            }
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.removeEventListener("volumechange", handleVolumeChange);
      window.removeEventListener("pointerdown", unmuteOnGesture);
      window.removeEventListener("keydown", unmuteOnGesture);
      window.removeEventListener("touchstart", unmuteOnGesture);
    };
  }, [lang]);

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.volume = 1;
      }
      setIsMuted(nextMuted);
    }
  };

  return (
    <section
      id="workforce-demo"
      className="py-20 lg:py-24 bg-[#FAF9FF] border-t border-purple-100/70 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#6D28D9]/15 blur-[120px] rounded-full" />

      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#DDD6FE] shadow-xs mb-4">
            <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] font-semibold text-[#5B21B6]">
              {sv ? "Produktöversikt & Live-demo" : "Product Overview & Live Demo"}
            </span>
          </div>
          <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.1] mb-4">
            {sv ? "Se Arbetto i praktiken." : "See Arbetto Workforce in Action."}
          </h2>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            {sv
              ? "Se en genomgång av avdelningsscheman, digital stämpelklocka och svensk lönehantering."
              : "Watch a walkthrough of department scheduling, live punch clock tracking, and Swedish payroll."}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-[24px] sm:rounded-[30px] bg-[#0c0d10] p-2 sm:p-3.5 pb-0 border border-slate-700/80 shadow-[0_35px_95px_-20px_rgba(109,40,217,0.32),0_20px_45px_-10px_rgba(15,23,42,0.4)] ring-1 ring-white/10">
            <div className="h-7 sm:h-9 bg-[#16181d] rounded-t-[16px] sm:rounded-t-[22px] flex items-center justify-between px-3 sm:px-4 border-b border-black/50">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300">
                <Lock className="w-2.5 h-2.5 text-[#A78BFA]" />
                <span>demo.arbetto.se/product-overview</span>
              </div>
              <span className="text-[9px] font-mono text-[#A78BFA] font-bold uppercase tracking-wider hidden sm:inline">
                1080p HD Walkthrough
              </span>
            </div>

            <div className="relative overflow-hidden rounded-b-[16px] sm:rounded-b-[22px] bg-black">
              <video
                key={lang}
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                poster={sv ? "/images/video-thumbnail-sw.jpg" : "/images/video-thumbnail.jpg"}
                className="w-full h-auto aspect-video object-cover block"
              >
                {sv ? (
                  <source src="/images/project-overview-SW.mp4" type="video/mp4" />
                ) : (
                  <>
                    <source src="/images/project-overview.mp4" type="video/mp4" />
                    <source src="/images/project-overview.webm" type="video/webm" />
                    <source src="/images/project-overview.av1" type="video/webm" />
                  </>
                )}
              </video>

              <button
                type="button"
                onClick={toggleMute}
                className="absolute bottom-14 right-4 sm:bottom-16 sm:right-6 z-20 px-3 py-1.5 rounded-full bg-black/80 hover:bg-black/95 backdrop-blur-md border border-white/20 text-white text-xs font-medium flex items-center gap-1.5 transition-all shadow-lg cursor-pointer"
                title={isMuted ? "Click to unmute sound" : "Click to mute"}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-violet-400" />
                    <span className="text-[11px] font-mono">
                      {sv ? "Slå på ljud" : "Unmute Sound"}
                    </span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[11px] font-mono">
                      {sv ? "Ljud på" : "Sound On"}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
