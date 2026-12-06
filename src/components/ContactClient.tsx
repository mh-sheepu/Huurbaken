"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Lock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal } from "@/components/Reveal";

type TopicKey = "property_sale" | "portfolio" | "advisor" | "general";

export function ContactClient() {
  const { locale, t } = useApp();

  const [topic, setTopic] = useState<TopicKey>("property_sale");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [copiedRef, setCopiedRef] = useState(false);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) {
      next.fullName = t.contact.validation.nameRequired;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      next.email = t.contact.validation.emailRequired;
    }
    if (message.trim().length < 10) {
      next.message = t.contact.validation.messageRequired;
    }
    if (!consent) {
      next.consent = t.contact.validation.consentRequired;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setServerError("");
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          fullName,
          email,
          phone,
          message,
          locale,
        }),
      });

      if (!res.ok) {
        setServerError(t.contact.validation.serverError);
        return;
      }

      const data = (await res.json()) as { referenceId?: string };
      setReferenceId(
        data.referenceId || `HB-MSG-2026-${Math.floor(1000 + Math.random() * 9000)}`
      );
      setSubmitted(true);
    } catch {
      setServerError(t.contact.validation.serverError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setConsent(false);
    setErrors({});
    setServerError("");
    setSubmitted(false);
    setReferenceId("");
  };

  const handleCopyRef = async () => {
    if (!referenceId) return;
    try {
      await navigator.clipboard.writeText(referenceId);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header Band */}
      <section className="relative overflow-hidden border-b border-hairline bg-alabaster py-14 sm:py-18 lg:py-20">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/showcase-stewardship.jpg"
            alt={
              locale === "nl"
                ? "Nederlandse grachtenpanden in avondlicht"
                : "Dutch canal-side residential buildings at dusk"
            }
            fill
            sizes="100vw"
            className="object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-alabaster via-alabaster/94 to-alabaster/76" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-3xl"
          >
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <span className="h-[2px] w-5 bg-copper" />
              <span>{t.contact.eyebrow}</span>
            </p>
            <h1 className="mt-3 text-[1.9rem] font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
              {t.contact.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base lg:text-lg">
              {t.contact.lead}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Left Column: Direct Desk & Offices (matched height on desktop, below form on mobile) */}
            <Reveal direction="left" className="order-2 flex lg:order-1 lg:col-span-5">
              <div className="card-institutional flex h-full w-full flex-col justify-between rounded-xl bg-navy p-6 text-alabaster sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-alabaster/15 bg-alabaster/8 px-3 py-1 text-xs font-medium text-alabaster">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-copper" />
                    <span>100% Off-Market &amp; Confidential</span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                    {t.contact.deskTitle}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-alabaster/75">
                    {t.contact.deskSubtitle}
                  </p>

                  {/* Direct Contact Channels */}
                  <dl className="mt-6 space-y-4 border-t border-alabaster/12 pt-6 text-sm">
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                      <div className="min-w-0">
                        <dt className="text-xs text-alabaster/55">
                          {t.contact.directChannels.emailLabel}
                        </dt>
                        <dd className="mt-0.5 truncate font-semibold text-white">
                          <a
                            href={`mailto:${t.contact.directChannels.emailValue}`}
                            className="transition-colors hover:text-copper"
                          >
                            {t.contact.directChannels.emailValue}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                      <div>
                        <dt className="text-xs text-alabaster/55">
                          {t.contact.directChannels.phoneLabel}
                        </dt>
                        <dd className="mt-0.5 font-mono font-semibold text-white tabular-nums">
                          {t.contact.directChannels.phoneValue}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                      <div>
                        <dt className="text-xs text-alabaster/55">
                          {t.contact.directChannels.hoursLabel}
                        </dt>
                        <dd className="mt-0.5 text-alabaster/85">
                          {t.contact.directChannels.hoursValue}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                {/* Offices */}
                <div className="mt-7 space-y-3.5 border-t border-alabaster/12 pt-6">
                  {t.contact.offices.map((office) => (
                    <div
                      key={office.city}
                      className="flex items-start gap-3 rounded-lg border border-alabaster/12 bg-alabaster/[0.04] p-4"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                      <div>
                        <div className="text-sm font-bold text-white">
                          {office.city}
                        </div>
                        <div className="text-xs font-medium text-copper">
                          {office.role}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-alabaster/70">
                          {office.address}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right Column: Confidential Contact Form (first on mobile, matched height on desktop) */}
            <Reveal
              direction="right"
              delay={0.08}
              className="order-1 flex lg:order-2 lg:col-span-7"
            >
              <div className="card-institutional flex h-full w-full flex-col justify-between rounded-xl border border-hairline bg-surface p-5 sm:p-8 md:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3.5 py-1.5 text-xs font-semibold text-forest">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{t.contact.confirmation.badge}</span>
                    </div>

                    <h2 className="mt-4 text-2xl font-bold text-navy sm:text-3xl">
                      {t.contact.confirmation.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-stone sm:text-base">
                      {t.contact.confirmation.subtitle}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-hairline bg-alabaster p-4">
                      <span className="font-mono text-xs font-semibold text-navy">
                        {t.contact.confirmation.referenceLabel}: {referenceId}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyRef}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-hairline bg-surface px-3 py-1 text-xs font-medium text-navy transition-colors hover:border-navy/40"
                      >
                        {copiedRef ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-forest" />
                            <span>{t.contact.confirmation.copiedReference}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-stone" />
                            <span>{t.contact.confirmation.copyReference}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-5 rounded-md border border-hairline bg-alabaster/70 p-3.5 text-xs leading-relaxed text-stone">
                      {t.contact.confirmation.note}
                    </p>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-alabaster"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>{t.contact.confirmation.sendAnother}</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-navy sm:text-2xl">
                        {t.contact.formTitle}
                      </h2>
                      <p className="mt-1.5 text-sm text-stone">
                        {t.contact.formSubtitle}
                      </p>
                    </div>

                    {/* Topic Pills */}
                    <div>
                      <span className="block text-sm font-medium text-navy">
                        {t.contact.topicLabel}
                      </span>
                      <div className="mt-2.5 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                        {t.contact.topics.map((item) => {
                          const active = topic === item.key;
                          return (
                            <button
                              key={item.key}
                              type="button"
                              onClick={() => setTopic(item.key)}
                              className={`cursor-pointer rounded-md border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                                active
                                  ? "border-navy bg-navy text-alabaster"
                                  : "border-hairline bg-alabaster/55 text-ink hover:border-navy/40"
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-navy"
                      >
                        {t.contact.fields.fullName} *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setErrors((prev) => ({ ...prev, fullName: "" }));
                        }}
                        placeholder={t.contact.fields.fullNamePlaceholder}
                        className="mt-1.5 block w-full rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-stone/60 focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none sm:text-sm"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email + Phone */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-navy"
                        >
                          {t.contact.fields.email} *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setErrors((prev) => ({ ...prev, email: "" }));
                          }}
                          placeholder={t.contact.fields.emailPlaceholder}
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
                          htmlFor="contact-phone"
                          className="block text-sm font-medium text-navy"
                        >
                          {t.contact.fields.phone}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t.contact.fields.phonePlaceholder}
                          className="mt-1.5 block w-full rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-stone/60 focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none sm:text-sm"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-navy"
                      >
                        {t.contact.fields.message} *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          setErrors((prev) => ({ ...prev, message: "" }));
                        }}
                        placeholder={t.contact.fields.messagePlaceholder}
                        className="mt-1.5 block w-full rounded-md border border-hairline bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-stone/60 focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none sm:text-sm"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Privacy Consent */}
                    <div>
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={consent}
                          onChange={(e) => {
                            setConsent(e.target.checked);
                            setErrors((prev) => ({ ...prev, consent: "" }));
                          }}
                          className="mt-0.5 h-4 w-4 rounded border-hairline accent-navy"
                        />
                        <span className="text-xs leading-relaxed text-stone">
                          {t.contact.fields.consentPrefix}
                          <Link
                            href="/privacy"
                            className="font-semibold text-navy underline decoration-copper/60 underline-offset-2 hover:text-copper"
                          >
                            {t.contact.fields.consentLink}
                          </Link>
                          {t.contact.fields.consentSuffix}
                        </span>
                      </label>
                      {errors.consent && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.consent}
                        </p>
                      )}
                    </div>

                    {serverError && (
                      <p className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                        {serverError}
                      </p>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-cta inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-white shadow-xs disabled:opacity-60 sm:w-auto"
                      >
                        <span>
                          {isSubmitting ? t.contact.submitting : t.contact.submit}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>

          {/* Full-width Shortcut Banner to 3-Step Valuation Flow */}
          <Reveal direction="up" delay={0.1} className="mt-8 sm:mt-10">
            <div className="flex flex-col items-start justify-between gap-5 rounded-xl border border-hairline bg-alabaster p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface text-forest">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-navy sm:text-lg">
                    {t.contact.valuationBox.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone sm:text-sm">
                    {t.contact.valuationBox.description}
                  </p>
                </div>
              </div>
              <Link
                href="/#waardebepaling"
                className="btn-cta-secondary inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md border border-hairline bg-surface px-5 py-3 text-sm font-semibold text-navy sm:w-auto"
              >
                <span>{t.contact.valuationBox.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
