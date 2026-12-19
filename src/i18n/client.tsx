"use client";

import { createContext, useContext, useMemo } from "react";

import { defaultLocale, type Locale } from "@/i18n/config";
import { createTranslator, type Messages, type Translate } from "@/i18n/translator";

interface I18nContextValue {
  locale: Locale;
  t: Translate;
}

const I18nContext = createContext<I18nContextValue>({ locale: defaultLocale, t: createTranslator({}) });

/** Gives client components the current locale and the interface catalog (not the page copy). */
export function I18nProvider({ locale, messages, children }: { locale: Locale; messages: Messages; children: React.ReactNode }) {
  const value = useMemo(() => ({ locale, t: createTranslator(messages) }), [locale, messages]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
