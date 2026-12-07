"use client";

import React, { useState } from "react";
import { X, CheckCircle2, ArrowRight, Loader2 } from "lucide-react";
import { ArbettoLogo } from "./ArbettoLogo";
import { useLanguage } from "@/context/LanguageContext";

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
  productDescription?: string;
  organizationLabel?: string;
  organizationPlaceholder?: string;
}

export function BookDemoModal({
  isOpen,
  onClose,
  productName,
  productDescription,
  organizationLabel,
  organizationPlaceholder,
}: BookDemoModalProps) {
  const { lang } = useLanguage();
  const sv = lang === "sv";

  const resolvedProductName = productName ?? (sv ? "Arbetto Restaurang-OS" : "Arbetto Restaurant OS");
  const resolvedDescription =
    productDescription ??
    (sv
      ? "Se hur Arbetto automatiserar avdelningsscheman, digital närvaro, tidrapporter och enhetliga lönerapporter för din restaurang."
      : "See how Arbetto automates department scheduling, digital attendance, timesheets, and unified payroll reporting for your restaurant.");
  const resolvedOrgLabel = organizationLabel ?? (sv ? "Restaurang / Koncernnamn" : "Restaurant / Group Name");
  const resolvedOrgPlaceholder =
    organizationPlaceholder ?? (sv ? "t.ex. Malmö Bistro Group eller Gamla Stan Krog" : "e.g. Malmö Bistro Group or Gamla Stan Krog");

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [locations, setLocations] = useState("1");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/book-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organization: org,
          locations,
          productName: resolvedProductName,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(
          data?.error ||
            (sv ? "Kunde inte skicka förfrågan. Försök igen." : "Could not send request. Please try again.")
        );
        setIsSubmitting(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMessage(
        sv ? "Nätverksfel vid sändning. Försök igen." : "Network error while sending request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrorMessage("");
    setIsSubmitting(false);
    setName("");
    setEmail("");
    setOrg("");
    setLocations("1");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl border border-purple-100 bg-white p-6 sm:p-8 shadow-[0_30px_80px_rgba(15,23,42,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-purple-50 hover:text-slate-700 transition-colors cursor-pointer"
          aria-label={sv ? "Stäng fönster" : "Close modal"}
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <ArbettoLogo variant="dark" size="sm" />
            <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F172A]">
              {sv ? `Boka demo — ${resolvedProductName}` : `Book a Demo — ${resolvedProductName}`}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              {resolvedDescription}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  {sv ? "Fullständigt namn" : "Full Name"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Lindqvist"
                  className="w-full rounded-xl border border-purple-200/90 bg-[#FAF9FE] px-4 py-2.5 text-sm text-[#111827] focus:border-[#7C3AED] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  {sv ? "E-postadress (arbete)" : "Work Email"}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@restaurantgroup.se"
                  className="w-full rounded-xl border border-purple-200/90 bg-[#FAF9FE] px-4 py-2.5 text-sm text-[#111827] focus:border-[#7C3AED] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {resolvedOrgLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder={resolvedOrgPlaceholder}
                    className="w-full rounded-xl border border-purple-200/90 bg-[#FAF9FE] px-4 py-2.5 text-sm text-[#111827] focus:border-[#7C3AED] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {sv ? "Restauranger" : "Locations"}
                  </label>
                  <select
                    value={locations}
                    onChange={(e) => setLocations(e.target.value)}
                    className="w-full rounded-xl border border-purple-200/90 bg-[#FAF9FE] px-3 py-2.5 text-sm text-[#111827] focus:border-[#7C3AED] focus:bg-white focus:outline-none"
                  >
                    <option value="1">{sv ? "1 restaurang" : "1 location"}</option>
                    <option value="2-5">{sv ? "2–5 restauranger" : "2–5 locations"}</option>
                    <option value="6-20">{sv ? "6–20 restauranger" : "6–20 locations"}</option>
                    <option value="20+">{sv ? "20+ restauranger" : "20+ locations"}</option>
                  </select>
                </div>
              </div>

              {errorMessage && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D28D9] px-6 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(109,40,217,0.3)] transition-all hover:brightness-105 disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {sv ? "Skickar förfrågan..." : "Sending Request..."}
                  </>
                ) : (
                  <>
                    {sv ? "Begär personlig demo" : "Request Personalized Demo"}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#0F172A]">
              {sv ? "Demoförfrågan mottagen" : "Demo Request Received"}
            </h3>
            <p className="mx-auto max-w-sm text-sm text-[#4B5563]">
              {sv ? (
                <>
                  Tack, <span className="font-semibold text-[#111827]">{name}</span>! Vårt team kontaktar dig på{" "}
                  <span className="font-semibold text-[#6D28D9]">{email}</span> inom kort för att boka en visning för{" "}
                  <span className="font-semibold text-[#111827]">{org}</span>.
                </>
              ) : (
                <>
                  Thank you, <span className="font-semibold text-[#111827]">{name}</span>! Our team will reach out to{" "}
                  <span className="font-semibold text-[#6D28D9]">{email}</span> shortly to schedule your walkthrough for{" "}
                  <span className="font-semibold text-[#111827]">{org}</span>.
                </>
              )}
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-xl border border-purple-200 bg-purple-50 px-6 text-sm font-semibold text-[#6D28D9] hover:bg-purple-100 cursor-pointer"
            >
              {sv ? "Klar" : "Done"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
