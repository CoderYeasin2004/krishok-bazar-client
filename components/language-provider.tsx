"use client"

import * as React from "react"

import {
  defaultLanguage,
  isLanguage,
  translate,
  type Language,
  type TranslationKey,
  type TranslationParams,
} from "@/lib/i18n"

const LANGUAGE_STORAGE_KEY = "krishok-bazar-language"

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
  t: (key: TranslationKey, params?: TranslationParams) => string
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null)

function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = React.useState<Language>(defaultLanguage)
  const [isHydrated, setIsHydrated] = React.useState(false)

  React.useEffect(() => {
    let storedLanguage: string | null = null

    try {
      storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    } catch {
      // Storage may be unavailable in privacy-restricted contexts.
    }

    const id = window.setTimeout(() => {
      if (isLanguage(storedLanguage)) {
        setLanguageState(storedLanguage)
      }

      setIsHydrated(true)
    }, 0)

    return () => window.clearTimeout(id)
  }, [])

  React.useEffect(() => {
    document.documentElement.lang = language

    if (!isHydrated) {
      return
    }

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
      // Ignore storage failures; language still applies for this session.
    }
  }, [isHydrated, language])

  React.useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === LANGUAGE_STORAGE_KEY && isLanguage(event.newValue)) {
        setLanguageState(event.newValue)
      }
    }

    window.addEventListener("storage", onStorage)

    return () => {
      window.removeEventListener("storage", onStorage)
    }
  }, [])

  const setLanguage = React.useCallback((nextLanguage: Language) => {
    if (!isLanguage(nextLanguage)) {
      return
    }

    setLanguageState(nextLanguage)
  }, [])

  const toggleLanguage = React.useCallback(() => {
    setLanguageState((current) => (current === "en" ? "bn" : "en"))
  }, [])

  const t = React.useCallback(
    (key: TranslationKey, params?: TranslationParams) =>
      translate(language, key, params),
    [language]
  )

  const value = React.useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, toggleLanguage, t }),
    [language, setLanguage, t, toggleLanguage]
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

function useLanguage() {
  const context = React.useContext(LanguageContext)

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }

  return context
}

const useTranslation = useLanguage

export { LanguageProvider, useLanguage, useTranslation }
export type { LanguageContextValue }
