"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  dictionaries,
  type Dictionary,
  type Locale,
  type PropertyTypeKey,
  type TimelineKey,
} from "@/lib/i18n";

export interface ValuationFormData {
  propertyType: PropertyTypeKey | "";
  cityOrPostal: string;
  units: string;
  annualRent: string;
  timeline: TimelineKey;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
  privacyAccepted: boolean;
}

const initialFormData: ValuationFormData = {
  propertyType: "",
  cityOrPostal: "",
  units: "",
  annualRent: "",
  timeline: "1_3_months",
  fullName: "",
  email: "",
  phone: "",
  notes: "",
  privacyAccepted: false,
};

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: Dictionary;
  formData: ValuationFormData;
  updateFormField: <K extends keyof ValuationFormData>(
    key: K,
    value: ValuationFormData[K]
  ) => void;
  currentStep: 1 | 2 | 3;
  setCurrentStep: (step: 1 | 2 | 3) => void;
  submitted: boolean;
  setSubmitted: (value: boolean) => void;
  referenceId: string;
  setReferenceId: (id: string) => void;
  resetValuation: () => void;
  startFromHeroPropertyType: (type: PropertyTypeKey) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const LOCALE_STORAGE_KEY = "huurbaken_locale";
const LOCALE_EVENT = "huurbaken-locale-change";

function subscribeLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getClientLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === "nl" || saved === "en") return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return "nl";
}

function getServerLocale(): Locale {
  return "nl";
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocale,
    getServerLocale
  );
  const [formData, setFormData] = useState<ValuationFormData>(initialFormData);
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  const toggleLocale = useCallback(() => {
    const current = getClientLocale();
    const next: Locale = current === "nl" ? "en" : "nl";
    setLocale(next);
  }, [setLocale]);

  const updateFormField = useCallback(
    <K extends keyof ValuationFormData>(
      key: K,
      value: ValuationFormData[K]
    ) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetValuation = useCallback(() => {
    setFormData(initialFormData);
    setCurrentStep(1);
    setSubmitted(false);
    setReferenceId("");
  }, []);

  const startFromHeroPropertyType = useCallback((type: PropertyTypeKey) => {
    setFormData((prev) => ({
      ...prev,
      propertyType: type,
      units:
        prev.units ||
        (type === "apartment" || type === "house"
          ? "1"
          : type === "multifamily"
            ? "6"
            : "15"),
    }));
    setSubmitted(false);
    setCurrentStep(2);
    const el = document.getElementById("waardebepaling");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: dictionaries[locale],
      formData,
      updateFormField,
      currentStep,
      setCurrentStep,
      submitted,
      setSubmitted,
      referenceId,
      setReferenceId,
      resetValuation,
      startFromHeroPropertyType,
    }),
    [
      locale,
      setLocale,
      toggleLocale,
      formData,
      updateFormField,
      currentStep,
      submitted,
      referenceId,
      resetValuation,
      startFromHeroPropertyType,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return ctx;
}
