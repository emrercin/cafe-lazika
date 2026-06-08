"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { siteCopy, type Locale } from "@/lib/site-copy";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof siteCopy)[Locale];
};

const LocaleContext = createContext<LocaleContextValue | null>(null);
const defaultLocale: Locale = "en";
const storageKey = "cafe-lazika-locale";
const localeChangeEvent = "cafe-lazika-locale-change";

function parseLocale(value: string | null): Locale {
  return value === "tr" || value === "en" ? value : defaultLocale;
}

function getLocaleSnapshot(): Locale {
  if (typeof window === "undefined") return defaultLocale;
  return parseLocale(window.localStorage.getItem(storageKey));
}

function getServerLocaleSnapshot(): Locale {
  return defaultLocale;
}

function subscribeToLocale(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(localeChangeEvent, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(localeChangeEvent, onStoreChange);
  };
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribeToLocale, getLocaleSnapshot, getServerLocaleSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    window.localStorage.setItem(storageKey, nextLocale);
    window.dispatchEvent(new Event(localeChangeEvent));
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: siteCopy[locale],
    }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return value;
}
