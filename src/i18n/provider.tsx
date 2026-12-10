"use client";

import { createContext, useContext, useLayoutEffect, useSyncExternalStore, type ReactNode } from "react";
import { IntlProvider } from "use-intl";
import { isLocale, resolveLocale, type Locale } from "./locale";
import { messages } from "./messages";

const preferenceKey = "hasami.locale";
const localeEvent = "hasami:locale-change";
const LocaleContext = createContext<(locale: Locale) => void>(() => {});

function getBrowserLocale(): Locale {
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (isLocale(saved)) return saved;
  } catch {
    // Browser language selection also works when storage is unavailable.
  }
  return resolveLocale(navigator.languages?.length ? navigator.languages : [navigator.language]);
}

function subscribe(onChange: () => void) {
  window.addEventListener(localeEvent, onChange);
  window.addEventListener("languagechange", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(localeEvent, onChange);
    window.removeEventListener("languagechange", onChange);
    window.removeEventListener("storage", onChange);
  };
}

let sessionLocale: Locale | undefined;

function selectLocale(locale: Locale) {
  sessionLocale = locale;
  try {
    localStorage.setItem(preferenceKey, locale);
    sessionLocale = undefined;
  } catch {
    // Keep the manual selection for this page even when storage is blocked.
  }
  window.dispatchEvent(new Event(localeEvent));
}

function getSnapshot() {
  return sessionLocale ?? getBrowserLocale();
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The static export has no browser preferences. Keep that snapshot distinct from English.
  const locale = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const contentLocale = locale ?? "en";

  useLayoutEffect(() => {
    if (!locale) return;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  return (
    <LocaleContext.Provider value={selectLocale}>
      <IntlProvider locale={contentLocale} messages={messages[contentLocale]} timeZone="UTC">
        <div className="localized-page" data-locale-pending={locale === null || undefined}>
          {children}
        </div>
      </IntlProvider>
    </LocaleContext.Provider>
  );
}

export function useSetLocale() {
  return useContext(LocaleContext);
}
