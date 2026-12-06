"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Home,
  Lock,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal } from "@/components/Reveal";
import type { PropertyTypeKey } from "@/lib/i18n";

const propertyIcons: Record<PropertyTypeKey, React.ComponentType<{ className?: string }>> = {
  apartment: Building,
  house: Home,
  multifamily: Building2,
  portfolio: Briefcase,
};

function formatEuro(amount: number, locale: "nl" | "en"): string {
  return new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ValuationFlow() {
  const {
    locale,
    t,
    formData,
    updateFormField,
    currentStep,
    setCurrentStep,
    submitted,
    setSubmitted,
    referenceId,
    setReferenceId,
    resetValuation,
  } = useApp();

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  const indicativeRange = useMemo(() => {
    const cleanRent = Number(formData.annualRent.replace(/[^0-9.]/g, ""));
    if (!Number.isFinite(cleanRent) || cleanRent < 3000) return null;

    const factorMap: Record<PropertyTypeKey, [number, number]> = {
      apartment: [14.5, 17.5],
      house: [15.0, 18.0],
      multifamily: [13.5, 16.5],
      portfolio: [13.0, 16.0],
    };

    const [lowMult, highMult] =
      formData.propertyType && formData.propertyType in factorMap
        ? factorMap[formData.propertyType as PropertyTypeKey]
        : [14.0, 17.0];

    const low = Math.round((cleanRent * lowMult) / 5000) * 5000;
    const high = Math.round((cleanRent * highMult) / 5000) * 5000;
    const mid = (low + high) / 2;
    const brokerSaved = Math.round((mid * 0.02) / 500) * 500;
    return { low, high, brokerSaved };
  }, [formData.annualRent, formData.propertyType]);

  const validateStep = (step: 1 | 2 | 3): boolean => {
    const nextErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.propertyType) {
        nextErrors.propertyType = t.valuation.validation.selectPropertyType;
      }
    }

    if (step === 2) {
      if (!formData.cityOrPostal.trim()) {
        nextErrors.cityOrPostal = t.valuation.validation.cityRequired;
      }
      const parsedUnits = Number(formData.units);
      if (!formData.units.trim() || !Number.isFinite(parsedUnits) || parsedUnits < 1) {
        nextErrors.units = t.valuation.validation.unitsRequired;
      }
      const parsedRent = Number(formData.annualRent.replace(/[^0-9.]/g, ""));
      if (!formData.annualRent.trim() || !Number.isFinite(parsedRent) || parsedRent <= 0) {
        nextErrors.annualRent = t.valuation.validation.rentRequired;
      }
    }

    if (step === 3) {
      if (!formData.fullName.trim()) {
        nextErrors.fullName = t.valuation.validation.nameRequired;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        nextErrors.email = t.valuation.validation.emailRequired;
      }
      if (formData.phone.trim().length < 6) {
        nextErrors.phone = t.valuation.validation.phoneRequired;
      }
      if (!formData.privacyAccepted) {
        nextErrors.privacyAccepted = t.valuation.validation.consentRequired;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep(1)) {
      setCurrentStep(2);
    } else if (currentStep === 2 && validateStep(2)) {
      setCurrentStep(3);
    }
  };

  const handleBack = () => {
    setErrors({});
    if (currentStep === 2) setCurrentStep(1);
    if (currentStep === 3) setCurrentStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setServerError("");
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/valuation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyType: formData.propertyType,
          cityOrPostal: formData.cityOrPostal,
          units: formData.units,
          annualRent: formData.annualRent,
          timeline: formData.timeline,
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          notes: formData.notes,
          locale,
        }),
      });

      if (!response.ok) {
        setServerError(t.valuation.serverError);
        return;
      }

      const data = (await response.json()) as { referenceId?: string };
      setReferenceId(
        data.referenceId || `HB-2026-${Math.floor(1000 + Math.random() * 9000)}`
      );
      setSubmitted(true);
    } catch {
      setServerError(t.valuation.serverError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyReference = async () => {
    if (!referenceId) return;
    try {
      await navigator.clipboard.writeText(referenceId);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const selectedPropertyLabel =
    t.valuation.propertyTypes.find((p) => p.key === formData.propertyType)
      ?.label ?? "—";

  const selectedTimelineLabel =
    t.valuation.fields.timelines.find((tl) => tl.key === formData.timeline)
      ?.label ?? "—";

  const currentStepMeta = t.valuation.steps[currentStep - 1];

  return (
    <section
      id="waardebepaling"
      className="scroll-mt-24 border-y border-hairline bg-alabaster py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal direction="up" className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
            <span className="h-[2px] w-5 bg-copper" />
            <span>{t.valuation.eyebrow}</span>
          </p>
          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl">
            {t.valuation.title}
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-stone sm:mt-4 sm:text-base">
            {t.valuation.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:items-start">
          {/* Institutional Reassurance Panel (enters from left on desktop) */}
          <Reveal direction="left" className="order-2 lg:order-1 lg:col-span-4">
            <aside className="overflow-hidden rounded-xl bg-navy text-alabaster">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src="/images/about-portfolio.jpg"
                alt={
                  locale === "nl"
                    ? "Europees wooncomplex met groene binnentuin in langetermijnbeheer"
                    : "European residential brick apartment ensemble held for long-term stewardship"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent" />
              <div className="absolute bottom-3 left-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-alabaster/20 bg-navy/80 px-3 py-1 text-xs font-medium text-alabaster backdrop-blur-xs">
                  <ShieldCheck className="h-3.5 w-3.5 text-copper" />
                  <span>48h Direct Underwriting</span>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white">
                {t.valuation.sideTitle}
              </h3>

              <ul className="mt-6 space-y-4">
                {t.valuation.sidePoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-alabaster/82">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-alabaster/15 pt-6">
                <div className="flex items-center gap-2.5 text-xs font-medium text-alabaster/75">
                  <Lock className="h-4 w-4 shrink-0 text-copper" />
                  <span>{t.valuation.sideCapitalNote}</span>
                </div>
              </div>
            </div>
          </aside>
          </Reveal>

          {/* Interactive 3-Step Card (enters from right on desktop) */}
          <Reveal direction="right" delay={0.08} className="order-1 lg:order-2 lg:col-span-8">
            <div className="card-institutional rounded-xl border border-hairline bg-surface p-5 sm:p-8 md:p-10">
            {submitted ? (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3.5 py-1.5 text-xs font-semibold text-forest">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{t.valuation.confirmation.badge}</span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-navy sm:text-3xl">
                  {t.valuation.confirmation.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone sm:text-base">
                  {t.valuation.confirmation.subtitle}
                </p>

                {/* Reference + Summary Grid */}
                <div className="mt-8 rounded-lg border border-hairline bg-alabaster p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-hairline pb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone">
                      {t.valuation.confirmation.summaryTitle}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-navy px-2.5 py-1 font-mono text-xs font-semibold text-alabaster">
                        {t.valuation.confirmation.referenceLabel}: {referenceId}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyReference}
                        className="inline-flex cursor-pointer items-center gap-1 rounded border border-hairline bg-surface px-2.5 py-1 text-xs font-medium text-navy transition-colors hover:border-navy/40"
                      >
                        {copiedRef ? (
                          <>
                            <Check className="h-3 w-3 text-forest" />
                            <span>{t.valuation.confirmation.copiedReference}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3 text-stone" />
                            <span>{t.valuation.confirmation.copyReference}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-stone">
                        {t.valuation.steps[0].shortTitle}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-navy">
                        {selectedPropertyLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone">
                        {t.valuation.fields.cityOrPostal}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-navy">
                        {formData.cityOrPostal} ({formData.units}{" "}
                        {locale === "nl" ? "eenheden" : "units"})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone">
                        {t.valuation.fields.annualRent}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-navy tabular-nums">
                        {formatEuro(
                          Number(formData.annualRent.replace(/[^0-9.]/g, "")) || 0,
                          locale
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone">
                        {t.valuation.fields.timeline}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-navy">
                        {selectedTimelineLabel}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Realistic Next-Step Timeline */}
                <div className="mt-8">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-navy">
                    {t.valuation.confirmation.nextStepsTitle}
                  </h4>
                  <ol className="mt-4 space-y-4">
                    {t.valuation.confirmation.nextSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/25 bg-forest/8 text-xs font-bold text-forest">
                          {idx + 1}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-navy">
                              {step.title}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded bg-alabaster px-2 py-0.5 text-xs font-medium text-stone border border-hairline">
                              <Clock className="h-3 w-3 text-copper" />
                              {step.time}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-stone">{step.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <p className="mt-6 rounded-md border border-hairline bg-alabaster/70 p-3.5 text-xs leading-relaxed text-stone">
                  {t.valuation.confirmation.confidentialityNote}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={resetValuation}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-alabaster"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>{t.valuation.buttons.newRequest}</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Progress Stepper */}
                <div className="mb-7 sm:mb-8">
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {t.valuation.steps.map((step) => {
                      const isDone = currentStep > step.id;
                      const isActive = currentStep === step.id;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => {
                            if (step.id < currentStep) {
                              setErrors({});
                              setCurrentStep(step.id as 1 | 2 | 3);
                            }
                          }}
                          className={`group flex min-w-0 flex-col text-left transition-opacity ${
                            step.id <= currentStep
                              ? "cursor-pointer"
                              : "cursor-default opacity-60"
                          }`}
                        >
                          <div
                            className={`h-1.5 w-full rounded-full transition-colors ${
                              isDone
                                ? "bg-forest"
                                : isActive
                                  ? "bg-copper"
                                  : "bg-hairline"
                            }`}
                          />
                          <div className="mt-2 flex items-center gap-1 sm:mt-2.5 sm:gap-1.5">
                            <span
                              className={`shrink-0 text-[11px] font-bold sm:text-xs ${
                                isActive
                                  ? "text-copper"
                                  : isDone
                                    ? "text-forest"
                                    : "text-stone"
                              }`}
                            >
                              0{step.id}
                            </span>
                            <span
                              className={`truncate text-[11px] font-semibold sm:text-xs ${
                                isActive || isDone ? "text-navy" : "text-stone"
                              }`}
                            >
                              {step.shortTitle}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Selection Breadcrumb on Steps 2 & 3 */}
                {currentStep > 1 && formData.propertyType && (
                  <div className="mb-5 flex flex-wrap items-center gap-2 rounded-lg border border-hairline bg-alabaster/80 px-3.5 py-2.5 text-xs text-stone">
                    <span className="font-semibold text-navy">
                      {selectedPropertyLabel}
                    </span>
                    {formData.cityOrPostal && (
                      <>
                        <span className="text-hairline">•</span>
                        <span>{formData.cityOrPostal}</span>
                      </>
                    )}
                    {formData.units && (
                      <>
                        <span className="text-hairline">•</span>
                        <span className="tabular-nums">
                          {formData.units}{" "}
                          {locale === "nl" ? "eenheden" : "units"}
                        </span>
                      </>
                    )}
                  </div>
                )}

                {/* Step Header */}
                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-copper">
                    {t.valuation.stepLabel} {currentStep} / 3
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-navy sm:text-2xl">
                    {currentStepMeta.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone">
                    {currentStepMeta.description}
                  </p>
                </div>

                {/* Step Content */}
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {t.valuation.propertyTypes.map((type) => {
                          const Icon = propertyIcons[type.key];
                          const isSelected = formData.propertyType === type.key;
                          return (
                            <button
                              key={type.key}
                              type="button"
                              onClick={() => {
                                updateFormField("propertyType", type.key);
                                if (!formData.units) {
                                  updateFormField(
                                    "units",
                                    type.key === "apartment" || type.key === "house"
                                      ? "1"
                                      : type.key === "multifamily"
                                        ? "6"
                                        : "15"
                                  );
                                }
                                setErrors({});
                              }}
                              className={`group relative flex cursor-pointer flex-col rounded-lg border p-5 text-left transition-all ${
                                isSelected
                                  ? "border-navy bg-navy/[0.03] ring-2 ring-navy/15"
                                  : "border-hairline bg-surface hover:border-navy/40 hover:bg-alabaster/60"
                              }`}
                            >
                              <div className="flex items-start justify-between">
                                <div
                                  className={`flex h-10 w-10 items-center justify-center rounded-md transition-colors ${
                                    isSelected
                                      ? "bg-navy text-alabaster"
                                      : "bg-alabaster text-navy group-hover:bg-navy/10"
                                  }`}
                                >
                                  <Icon className="h-5 w-5" />
                                </div>
                                <span
                                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                    isSelected
                                      ? "border-copper bg-copper text-white"
                                      : "border-hairline bg-white"
                                  }`}
                                >
                                  {isSelected && <Check className="h-3 w-3" />}
                                </span>
                              </div>
                              <span className="mt-4 text-base font-semibold text-navy">
                                {type.label}
                              </span>
                              <span className="mt-1 text-xs leading-relaxed text-stone">
                                {type.subtitle}
                              </span>
                              <span className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-forest">
                                {type.unitsHint}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {errors.propertyType && (
                        <p className="text-xs font-medium text-red-700">
                          {errors.propertyType}
                        </p>
                      )}
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="val-city"
                            className="block text-sm font-medium text-navy"
                          >
                            {t.valuation.fields.cityOrPostal} *
                          </label>
                          <input
                            id="val-city"
                            type="text"
                            value={formData.cityOrPostal}
                            onChange={(e) => {
                              updateFormField("cityOrPostal", e.target.value);
                              setErrors((prev) => ({ ...prev, cityOrPostal: "" }));
                            }}
                            placeholder={t.valuation.fields.cityPlaceholder}
                            className="mt-1.5 block w-full rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-stone/60 focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none sm:text-sm"
                          />
                          {errors.cityOrPostal && (
                            <p className="mt-1 text-xs text-red-700">
                              {errors.cityOrPostal}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="val-units"
                            className="block text-sm font-medium text-navy"
                          >
                            {t.valuation.fields.units} *
                          </label>
                          <input
                            id="val-units"
                            type="number"
                            min={1}
                            max={500}
                            value={formData.units}
                            onChange={(e) => {
                              updateFormField("units", e.target.value);
                              setErrors((prev) => ({ ...prev, units: "" }));
                            }}
                            placeholder={t.valuation.fields.unitsPlaceholder}
                            className="mt-1.5 block w-full rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-base text-ink tabular-nums placeholder:text-stone/60 focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none sm:text-sm"
                          />
                          {errors.units && (
                            <p className="mt-1 text-xs text-red-700">
                              {errors.units}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="val-rent"
                          className="block text-sm font-medium text-navy"
                        >
                          {t.valuation.fields.annualRent} *
                        </label>
                        <div className="relative mt-1.5">
                          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm font-semibold text-stone">
                            €
                          </span>
                          <input
                            id="val-rent"
                            type="number"
                            min={0}
                            step={500}
                            value={formData.annualRent}
                            onChange={(e) => {
                              updateFormField("annualRent", e.target.value);
                              setErrors((prev) => ({ ...prev, annualRent: "" }));
                            }}
                            placeholder={t.valuation.fields.annualRentPlaceholder}
                            className="block w-full rounded-md border border-hairline bg-surface py-2.5 pr-3.5 pl-8 text-base text-ink tabular-nums placeholder:text-stone/60 focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none sm:text-sm"
                          />
                        </div>
                        <p className="mt-1.5 text-xs text-stone">
                          {t.valuation.fields.annualRentHelper}
                        </p>
                        {errors.annualRent && (
                          <p className="mt-1 text-xs text-red-700">
                            {errors.annualRent}
                          </p>
                        )}
                      </div>

                      {/* Live Preliminary Range Indicator + Broker Savings */}
                      {indicativeRange && (
                        <div className="rounded-lg border border-forest/20 bg-forest/[0.05] p-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
                              {t.valuation.estimatePreview.label}
                            </span>
                            <span className="text-xs text-stone">
                              {t.valuation.estimatePreview.basedOn}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xl font-bold text-navy tabular-nums">
                            {formatEuro(indicativeRange.low, locale)} –{" "}
                            {formatEuro(indicativeRange.high, locale)}
                          </p>
                          <p className="mt-1 text-xs text-stone">
                            {t.valuation.estimatePreview.sublabel}
                          </p>

                          {indicativeRange.brokerSaved >= 1000 && (
                            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-forest/15 pt-3 text-xs">
                              <span className="font-medium text-ink">
                                {t.valuation.estimatePreview.brokerSavingsLabel}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-semibold text-forest tabular-nums">
                                <span>
                                  ~{formatEuro(indicativeRange.brokerSaved, locale)}
                                </span>
                                <span className="font-normal text-stone">
                                  ({t.valuation.estimatePreview.brokerSavingsNote})
                                </span>
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      <div>
                        <span className="block text-sm font-medium text-navy">
                          {t.valuation.fields.timeline}
                        </span>
                        <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {t.valuation.fields.timelines.map((tl) => {
                            const active = formData.timeline === tl.key;
                            return (
                              <button
                                key={tl.key}
                                type="button"
                                onClick={() => updateFormField("timeline", tl.key)}
                                className={`cursor-pointer rounded-md border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                                  active
                                    ? "border-navy bg-navy text-alabaster"
                                    : "border-hairline bg-surface text-ink hover:border-navy/40"
                                }`}
                              >
                                {tl.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-5"
                    >
                      <div>
                        <label
                          htmlFor="val-name"
                          className="block text-sm font-medium text-navy"
                        >
                          {t.valuation.fields.fullName} *
                        </label>
                        <input
                          id="val-name"
                          type="text"
                          autoComplete="name"
                          value={formData.fullName}
                          onChange={(e) => {
                            updateFormField("fullName", e.target.value);
                            setErrors((prev) => ({ ...prev, fullName: "" }));
                          }}
                          placeholder={t.valuation.fields.fullNamePlaceholder}
                          className="mt-1.5 block w-full rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-stone/60 focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none sm:text-sm"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-700">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="val-email"
                            className="block text-sm font-medium text-navy"
                          >
                            {t.valuation.fields.email} *
                          </label>
                          <input
                            id="val-email"
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={(e) => {
                              updateFormField("email", e.target.value);
                              setErrors((prev) => ({ ...prev, email: "" }));
                            }}
                            placeholder={t.valuation.fields.emailPlaceholder}
                            className="mt-1.5 block w-full rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-stone/60 focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none sm:text-sm"
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-700">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="val-phone"
                            className="block text-sm font-medium text-navy"
                          >
                            {t.valuation.fields.phone} *
                          </label>
                          <input
                            id="val-phone"
                            type="tel"
                            autoComplete="tel"
                            value={formData.phone}
                            onChange={(e) => {
                              updateFormField("phone", e.target.value);
                              setErrors((prev) => ({ ...prev, phone: "" }));
                            }}
                            placeholder={t.valuation.fields.phonePlaceholder}
                            className="mt-1.5 block w-full rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-stone/60 focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none sm:text-sm"
                          />
                          {errors.phone && (
                            <p className="mt-1 text-xs text-red-700">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="val-notes"
                          className="block text-sm font-medium text-navy"
                        >
                          {t.valuation.fields.notes}
                        </label>
                        <textarea
                          id="val-notes"
                          rows={3}
                          value={formData.notes}
                          onChange={(e) => updateFormField("notes", e.target.value)}
                          placeholder={t.valuation.fields.notesPlaceholder}
                          className="mt-1.5 block w-full rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-stone/60 focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none sm:text-sm"
                        />
                      </div>

                      <div>
                        <label className="flex cursor-pointer items-start gap-3">
                          <input
                            type="checkbox"
                            checked={formData.privacyAccepted}
                            onChange={(e) => {
                              updateFormField("privacyAccepted", e.target.checked);
                              setErrors((prev) => ({ ...prev, privacyAccepted: "" }));
                            }}
                            className="mt-0.5 h-4 w-4 rounded border-hairline accent-navy"
                          />
                          <span className="text-xs leading-relaxed text-stone">
                            {t.valuation.fields.privacyConsentPrefix}
                            <Link
                              href="/privacy"
                              className="font-semibold text-navy underline decoration-copper/60 underline-offset-2 hover:text-copper"
                            >
                              {t.valuation.fields.privacyConsentLink}
                            </Link>
                            {t.valuation.fields.privacyConsentSuffix}
                          </span>
                        </label>
                        {errors.privacyAccepted && (
                          <p className="mt-1.5 text-xs text-red-700">
                            {errors.privacyAccepted}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {serverError && (
                  <p className="mt-5 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                    {serverError}
                  </p>
                )}

                {/* Form Action Footer */}
                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-hairline bg-surface px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-alabaster sm:w-auto sm:py-2.5"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>{t.valuation.buttons.back}</span>
                    </button>
                  ) : (
                    <div className="hidden sm:block" />
                  )}

                  {currentStep < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="btn-cta inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-copper px-6 py-3 text-sm font-semibold text-white shadow-xs sm:w-auto sm:py-2.5"
                    >
                      <span>{t.valuation.buttons.next}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-cta inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-copper px-6 py-3 text-sm font-semibold text-white shadow-xs disabled:opacity-60 sm:w-auto sm:py-2.5"
                    >
                      <span>
                        {isSubmitting
                          ? t.valuation.buttons.submitting
                          : t.valuation.buttons.submit}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
