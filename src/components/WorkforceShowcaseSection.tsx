"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Database,
  UserCheck,
  Layers,
  Globe,
  Volume2,
  VolumeX,
} from "lucide-react";

export function WorkforceShowcaseSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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
                  // Browser blocked unmuted autoplay before user interaction;
                  // start muted and unmute automatically on first interaction.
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
  }, []);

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
    <>
      {/* Trust & Market Strip */}
      <div className="border-y border-purple-100/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto max-w-[1220px] px-5 py-4 sm:px-8">
          <div className="grid grid-cols-2 gap-2.5 text-[11.5px] font-medium text-slate-600 sm:text-xs md:flex md:flex-wrap md:items-center md:justify-center md:gap-8">
            <div className="flex items-center justify-center gap-2 rounded-xl border border-purple-100/70 bg-purple-50/40 p-2 md:border-0 md:bg-transparent md:p-0">
              <span className="h-2 w-2 rounded-full bg-[#8B5CF6] shrink-0" />
              <span>
                Market: <strong className="text-slate-900">Sweden (SEK)</strong>
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-xl border border-purple-100/70 bg-purple-50/40 p-2 md:border-0 md:bg-transparent md:p-0">
              <span className="h-2 w-2 rounded-full bg-[#7C3AED] shrink-0" />
              <span>
                TZ: <strong className="text-slate-900">Europe/Stockholm</strong>
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-xl border border-purple-100/70 bg-purple-50/40 p-2 md:border-0 md:bg-transparent md:p-0">
              <span className="h-2 w-2 rounded-full bg-[#6D28D9] shrink-0" />
              <span>
                Security: <strong className="text-slate-900">Isolated Multi-Tenant</strong>
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-xl border border-purple-100/70 bg-purple-50/40 p-2 md:border-0 md:bg-transparent md:p-0">
              <span className="h-2 w-2 rounded-full bg-[#5B21B6] shrink-0" />
              <span>
                Languages: <strong className="text-slate-900">English &amp; Swedish</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Purpose-Built for Hospitality Realities */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 items-start mb-14">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED] mb-2.5">
                HOSPITALITY WORKFORCE
              </p>
              <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.1]">
                Purpose-Built for Hospitality Realities.
              </h2>
            </div>
            <div className="lg:pt-4">
              <p className="text-[15px] text-slate-600 leading-relaxed mb-3">
                Restaurants typically face high staff turnover, complex shift patterns (including overnight shifts), split shifts, varying wage rates, and strict compliance requirements.
              </p>
              <p className="text-sm font-bold text-[#6D28D9]">
                Arbetto Workforce solves these with unified live workspaces:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="rounded-2xl border border-[#EDE9FE] bg-white overflow-hidden shadow-[0_6px_22px_-4px_rgba(109,40,217,0.09)] hover:shadow-[0_14px_34px_-6px_rgba(109,40,217,0.18)] hover:border-[#C4B5FD] transition-all group">
              <div className="relative overflow-hidden border-b border-[#EDE9FE] bg-[#FAF9FF] h-[190px]">
                <img
                  src="/images/rest.jpeg"
                  alt="Live Restaurant Platform"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-1">
                  Live Restaurant Operations
                </p>
                <h3 className="font-bold text-slate-900 text-[15px]">Restaurant Workforce Platform</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Multi-department operational workspace connecting Front-of-House, Bar, and Kitchen.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border-2 border-[#7C3AED] bg-white overflow-hidden shadow-[0_10px_32px_-6px_rgba(109,40,217,0.22)] group">
              <div className="relative overflow-hidden border-b border-[#EDE9FE] bg-[#F5F3FF] h-[190px]">
                <img
                  src="/images/sheduling.jpeg"
                  alt="Weekly Scheduling Grid"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-[#7C3AED] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                  Core Feature
                </div>
              </div>
              <div className="p-5">
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-1">
                  Weekly Scheduling
                </p>
                <h3 className="font-bold text-slate-900 text-[15px]">Department Scheduling Grid</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Weekly rosters across Kitchen, Bar, Service, Cleaning — with full overnight shift support.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-[#EDE9FE] bg-white overflow-hidden shadow-[0_6px_22px_-4px_rgba(109,40,217,0.09)] hover:shadow-[0_14px_34px_-6px_rgba(109,40,217,0.18)] hover:border-[#C4B5FD] transition-all group">
              <div className="relative overflow-hidden border-b border-[#EDE9FE] bg-[#FAF9FF] h-[190px]">
                <img
                  src="/images/emp.jpeg"
                  alt="Employee Mobile Self-Service Portal"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-1">
                  Employee Portal
                </p>
                <h3 className="font-bold text-slate-900 text-[15px]">Mobile Self-Service Portal</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  View schedules, clock in/out, log breaks, request leave and set availability — from any device.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Overview Video Walkthrough */}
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
                Product Overview &amp; Live Demo
              </span>
            </div>
            <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.1] mb-4">
              See Arbetto Workforce in Action.
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Watch an end-to-end walkthrough exploring department scheduling, live punch clock tracking, exception approvals, and Swedish payroll reconciliation.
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
                  ref={videoRef}
                  src="/images/project-overview.av1#t=0.001"
                  controls
                  playsInline
                  preload="auto"
                  poster="/images/video-thumbnail.jpg"
                  className="w-full h-auto aspect-video object-cover block"
                />

                <button
                  type="button"
                  onClick={toggleMute}
                  className="absolute bottom-14 right-4 sm:bottom-16 sm:right-6 z-20 px-3 py-1.5 rounded-full bg-black/80 hover:bg-black/95 backdrop-blur-md border border-white/20 text-white text-xs font-medium flex items-center gap-1.5 transition-all shadow-lg cursor-pointer"
                  title={isMuted ? "Click to unmute sound" : "Click to mute"}
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-violet-400" />
                      <span className="text-[11px] font-mono">Unmute Sound</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-[11px] font-mono">Sound On</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              <div className="p-4 rounded-2xl bg-white border border-[#EDE9FE] shadow-xs flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED] shrink-0 font-mono font-bold text-xs">
                  01
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Department Rostering</p>
                  <p className="text-[11px] text-slate-500">Live multi-location shift scheduling grid</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#EDE9FE] shadow-xs flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED] shrink-0 font-mono font-bold text-xs">
                  02
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Attendance &amp; Breaks</p>
                  <p className="text-[11px] text-slate-500">Raw timestamp log &amp; anomaly detection</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#EDE9FE] shadow-xs flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED] shrink-0 font-mono font-bold text-xs">
                  03
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Deterministic Payroll</p>
                  <p className="text-[11px] text-slate-500">OB supplement rates &amp; Visma/Fortnox export</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Tier Role-Based Workflow Governance */}
      <section
        id="roles"
        className="py-20 lg:py-24 bg-gradient-to-b from-[#FAF9FF] via-white to-[#FAF9FF] border-t border-purple-100/70 relative overflow-hidden"
      >
        <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#DDD6FE] shadow-xs mb-4">
              <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" />
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] font-semibold text-[#5B21B6]">
                4-Tier Security &amp; Control
              </span>
            </div>
            <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.1] mb-4">
              Role-Based Workflow Governance.
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Structured separation of duties ensuring operational control across every organizational layer.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            {[
              {
                step: "Step 1",
                stepNum: "01",
                role: "Platform Super Admin",
                desc: "Platform-level management, tenant onboarding, tenant lifecycle & hard deletion.",
                tag: "Full Platform Access",
                icon: Globe,
                badge: "Root Control",
                gradient: "from-[#7C3AED] to-[#5B21B6]",
              },
              {
                step: "Step 2",
                stepNum: "02",
                role: "Restaurant Admin / Owner",
                desc: "Organization settings, locations, departments, employment contracts, and salary configs.",
                tag: "Org Management",
                icon: Layers,
                badge: "Org Entity",
                gradient: "from-[#6D28D9] to-[#4C1D95]",
              },
              {
                step: "Step 3",
                stepNum: "03",
                role: "Manager",
                desc: "Weekly schedule planning, approving leave/availability, handling attendance exceptions, timesheet approvals.",
                tag: "Schedule & Approvals",
                icon: CalendarDays,
                badge: "Shift Roster",
                gradient: "from-[#8B5CF6] to-[#6D28D9]",
              },
              {
                step: "Step 4",
                stepNum: "04",
                role: "Employee",
                desc: "Mobile-friendly portal to view schedules, clock in/out, log breaks, request leave, and set availability.",
                tag: "Self-Service",
                icon: UserCheck,
                badge: "Mobile Portal",
                gradient: "from-[#4C1D95] to-[#3B0764]",
              },
            ].map((item, i) => {
              const isActive = activeStep === i;
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.stepNum}
                  onClick={() => setActiveStep(i)}
                  onMouseEnter={() => setActiveStep(i)}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className={`rounded-2xl p-5 sm:p-6 flex flex-col justify-between cursor-pointer transition-all relative ${
                    isActive
                      ? "bg-gradient-to-b from-white via-[#FAF9FF] to-white border-2 border-[#7C3AED] shadow-[0_16px_36px_-10px_rgba(124,58,237,0.22)] ring-4 ring-[#7C3AED]/10"
                      : "bg-white border border-[#EDE9FE] shadow-[0_4px_20px_-4px_rgba(109,40,217,0.06)] hover:border-[#C4B5FD]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono font-bold text-xs text-white bg-gradient-to-br ${item.gradient}`}
                        >
                          {item.stepNum}
                        </span>
                        <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[#6D28D9]">
                          {item.step}
                        </span>
                      </div>
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                          isActive
                            ? "bg-[#7C3AED] text-white"
                            : "bg-[#F5F3FF] text-[#7C3AED] border border-[#EDE9FE]"
                        }`}
                      >
                        <IconComponent className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className={`font-bold text-[15px] mb-2 ${isActive ? "text-[#5B21B6]" : "text-[#0F172A]"}`}>
                      {item.role}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-[#F5F3FF] flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#6D28D9]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#7C3AED]" />
                      <span>{item.tag}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">{item.badge}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Live Workflow Inspector Console */}
          <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#DDD6FE]/80 shadow-[0_16px_50px_-12px_rgba(109,40,217,0.12)] p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#4C1D95]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[#6D28D9] font-mono text-xs font-bold">
                      Stage 0{activeStep + 1} Authority
                    </span>
                    <span className="text-xs font-mono text-slate-400">Level-Gated Clearance</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                    {[
                      "Platform Super Admin",
                      "Restaurant Admin / Owner",
                      "Manager",
                      "Employee",
                    ][activeStep]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {[
                      "Platform-level management, tenant onboarding, tenant lifecycle & hard deletion.",
                      "Organization settings, locations, departments, employment contracts, and salary configs.",
                      "Weekly schedule planning, approving leave/availability, handling attendance exceptions, timesheet approvals.",
                      "Mobile-friendly portal to view schedules, clock in/out, log breaks, request leave, and set availability.",
                    ][activeStep]}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="p-5 rounded-2xl bg-[#FAF9FF] border border-[#EDE9FE] space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-500 pb-2 border-b border-[#EDE9FE]">
                      <span className="text-[#6D28D9] flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#7C3AED]" />
                        Enforced Responsibilities
                      </span>
                      <span>Tenant Isolation Level</span>
                    </div>
                    <div className="space-y-2.5 pt-1">
                      {[
                        [
                          "Tenant onboarding and dedicated namespace isolation provisioning",
                          "Platform-wide organization lifecycle & hard deletion control",
                          "Global multi-tenant infrastructure & audit governance",
                        ],
                        [
                          "Organization hierarchy setup (locations, departments, roles)",
                          "Employment contracts, salary rules, and Swedish OB rates",
                          "Deterministic payroll export configuration (CSV & Excel)",
                        ],
                        [
                          "Weekly department scheduling grid (Kitchen, Bar, Service, Cleaning)",
                          "Overnight shift rollover support & deviation flag handling",
                          "Timesheet reconciliation, manager sign-off, and break calculations",
                        ],
                        [
                          "Mobile self-service portal for schedule viewing and shift updates",
                          "Geo-verified digital punch clock (clock-in, breaks, clock-out)",
                          "Leave requests (vacation, sick, parental) & availability submissions",
                        ],
                      ][activeStep].map((line, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-xs text-slate-700">
                          <div className="w-5 h-5 rounded-full bg-white border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED] shadow-2xs shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-medium">{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Eliminate Workforce Administration Mistakes */}
      <section className="py-20 lg:py-24 bg-white border-t border-purple-100/70">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.1] mb-4">
              Eliminate Workforce Administration Mistakes.
            </h2>
            <p className="text-[15px] text-slate-600">
              Eliminate manual shift errors, payroll miscalculations, and attendance discrepancies with platform-enforced automation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-[#FAF9FF] border border-[#DDD6FE] overflow-hidden shadow-[0_8px_28px_-6px_rgba(109,40,217,0.12)]">
              <div className="relative overflow-hidden h-[240px] sm:h-[260px]">
                <img
                  src="/images/sheduling.jpeg"
                  alt="Weekly Department Scheduling Grid"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1 rounded-full border border-[#DDD6FE] text-[10px] font-mono font-bold text-[#5B21B6] flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-pulse" />
                  <span>Weekly Scheduling Grid</span>
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="text-lg font-extrabold text-[#0F172A] mb-3">
                  Weekly Department-Based Scheduling
                </h3>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>Drag-and-drop or grid scheduling grouped by department (Kitchen, Bar, Service, Cleaning).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>Support for overnight shifts (e.g., 18:00 to 02:00) spanning midnight.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>Draft, Published, and Archived workflow states with audit tracking.</span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-2 mt-5">
                  {["Kitchen", "Bar", "Service", "Cleaning"].map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-white border border-[#DDD6FE] text-[10px] font-mono text-[#5B21B6] font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#FAF9FF] border border-[#DDD6FE] overflow-hidden shadow-[0_8px_28px_-6px_rgba(109,40,217,0.12)]">
              <div className="relative overflow-hidden h-[240px] sm:h-[260px]">
                <img
                  src="/images/admin.jpeg"
                  alt="Administration Control Center"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1 rounded-full border border-[#DDD6FE] text-[10px] font-mono font-bold text-[#5B21B6] flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-pulse" />
                  <span>Administration Control</span>
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="text-lg font-extrabold text-[#0F172A] mb-3">
                  Timesheet Reconciliation &amp; Payroll Export
                </h3>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>Side-by-side comparison of planned vs. actual minutes, unpaid break deductions, and payable time.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>Deterministic salary calculations (hourly wages, OB supplement rates, fixed salaries).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>Payroll-ready export generation (CSV/Excel) for Swedish payroll systems.</span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-2 mt-5">
                  {["CSV Export", "Excel Ready", "OB Rates", "Fortnox & Visma"].map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-white border border-[#DDD6FE] text-[10px] font-mono text-[#5B21B6] font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All the Tools You Need */}
      <section className="py-20 lg:py-24 bg-[#F7F5FC] border-t border-purple-100/70">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.1]">
              All the Tools You Need for Powerful Workforce Management
            </h2>
            <p className="text-[15px] text-slate-600 mt-4">
              Comprehensive workforce orchestration from live punch clocks to Swedish payroll compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <div className="rounded-2xl bg-white border border-[#EDE9FE] overflow-hidden shadow-[0_6px_20px_-4px_rgba(109,40,217,0.08)] flex flex-col">
              <div className="p-4 pb-0">
                <div className="overflow-hidden rounded-xl bg-[#FAF9FF] border border-[#EDE9FE] h-[150px]">
                  <img
                    src="/images/emp.jpeg"
                    alt="Digital Time & Attendance"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED]">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">Digital Time &amp; Attendance</h3>
                <p className="text-xs text-slate-600 leading-relaxed flex-1">
                  Live clock-in, break start/end, and clock-out tracking. Strict preservation of raw attendance alongside scheduled shifts.
                </p>
                <div className="pt-4 border-t border-[#F5F3FF] text-xs font-bold text-[#5B21B6] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#7C3AED]" />
                  <span>No Overwrites · Raw Preservation</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border-2 border-[#7C3AED] overflow-hidden shadow-[0_10px_28px_-6px_rgba(109,40,217,0.22)] flex flex-col">
              <div className="p-4 pb-0">
                <div className="relative overflow-hidden rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] h-[150px]">
                  <img
                    src="/images/rest.jpeg"
                    alt="Availability & Leave Management"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute top-2 right-2 bg-[#7C3AED] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                    Most Used
                  </div>
                </div>
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED]">
                  <UserCheck className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">Availability &amp; Leave Management</h3>
                <p className="text-xs text-slate-600 leading-relaxed flex-1">
                  Employee availability submissions and formal leave requests (vacation, sick leave, parental leave) with approval pipelines.
                </p>
                <div className="pt-4 border-t border-[#EDE9FE] flex flex-wrap gap-1.5">
                  {["Vacation", "Sick Leave", "Parental Leave"].map((t) => (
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

            <div className="rounded-2xl bg-white border border-[#EDE9FE] overflow-hidden shadow-[0_6px_20px_-4px_rgba(109,40,217,0.08)] flex flex-col">
              <div className="p-4 pb-0">
                <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#4C1D95] to-[#6D28D9] border border-[#6D28D9] flex items-center justify-center h-[150px]">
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
                    Strict Tenant Isolation
                  </div>
                </div>
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED]">
                  <Lock className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">
                  Multi-Tenant Security &amp; Localization
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed flex-1">
                  Strict backend-enforced tenant isolation. Built-in multi-language support (Swedish sv and English en).
                </p>
                <div className="pt-4 border-t border-[#F5F3FF] text-xs font-bold text-[#5B21B6] flex items-center justify-between">
                  <span>Swedish &amp; English</span>
                  <span className="text-[#6D28D9]">Strict Isolation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

