import { useEffect } from 'react'
import { useRoute } from '@/lib/router'

/**
 * Two languages. Every visible string is an L, and t() reads it in the locale in force.
 * The locale lives in the URL (#/es/step/turn-analytics-on, no prefix for English), so a
 * link in Spanish can be shared; the last one chosen is kept for the next visit, but the URL
 * always wins over what is kept.
 */
export type Locale = 'en' | 'es'
export type L = { en: string; es: string }
export const LOCALES: readonly Locale[] = ['en', 'es']

const KEY = 'handbook-locale'
let current: Locale = 'en'

/** The locale in force. The shell sets it from the URL before anything below it renders. */
export const getLocale = () => current
export const t = (l: L) => l[current]
/** t() with {name} slots filled in. */
export const fill = (l: L, vars: Record<string, string | number>) =>
  t(l).replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k]))

/** The locale the URL asks for. */
export function useLocale(): Locale {
  return useRoute().lang ?? 'en'
}

/**
 * Called once by the shell: makes the URL's locale the one t() reads, keeps it for the next
 * visit, and keeps <html lang> and the page's description in step with it.
 */
export function useLocaleFromUrl(meta: { description: L }): Locale {
  const locale = useLocale()
  current = locale
  useEffect(() => {
    document.documentElement.lang = locale
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description[locale])
    try {
      localStorage.setItem(KEY, locale)
    } catch {
      /* private mode: the URL still carries it */
    }
  }, [locale, meta])
  return locale
}

/**
 * Before the first render: a URL with no locale opens in the one kept from the last visit.
 * A URL that names one (#/es/..., or #/en/... to insist on English) is left alone.
 */
export function restoreLocale() {
  let kept: string | null = null
  try {
    kept = localStorage.getItem(KEY)
  } catch {
    return
  }
  const h = window.location.hash
  if (kept === 'es' && !/^#\/(en|es)(\/|$)/.test(h)) {
    window.location.replace('#/es' + (h.replace(/^#\/?/, '/') || '/'))
  }
}
