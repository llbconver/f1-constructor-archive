import { createContext, useContext, useEffect } from 'react'
import type { Locale, LocalizedName, LocalizedText, PersonName } from '../types'
import { messages, type Messages } from './messages'

const STORAGE_KEY = 'f1-archive-locale'
const LocaleContext = createContext<{ locale: Locale; t: Messages }>({ locale: 'en', t: messages.en })

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
    window.localStorage.setItem(STORAGE_KEY, locale)
  }, [locale])

  return <LocaleContext.Provider value={{ locale, t: messages[locale] }}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return useContext(LocaleContext)
}

export function localize(value: LocalizedText, locale: Locale) {
  return value[locale]
}

export function formatName(value: LocalizedName | PersonName, locale: Locale) {
  return locale === 'zh' && value.zh ? `${value.zh} ${value.en}` : value.en
}

export function preferredLocale(): Locale {
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'en' || saved === 'zh') return saved
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

export function usePageMeta(title: string, description: string, locale?: Locale) {
  useEffect(() => {
    document.title = title
    if (locale) document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (meta) meta.content = description
  }, [title, description, locale])
}
