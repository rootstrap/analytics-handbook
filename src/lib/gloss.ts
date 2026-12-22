import { GLOSSARY } from '@/data/glossary'
import { getLocale, t, type L } from '@/lib/i18n'

const FOUND = GLOSSARY.map((g) => ({ ...g, re: new RegExp(`(?<![\\p{L}-])(?:${g.match})(?![\\p{L}-])`, 'iu') }))

/**
 * One per page: reads an L in the locale in force and, in Spanish, gives each glossary term
 * its gloss the first time it appears in that page's prose. Read the prose in page order.
 */
export function glosser() {
  const seen = new Set<string>()
  return (l: L): string => {
    let s = t(l)
    if (getLocale() !== 'es') return s
    for (const g of FOUND) {
      if (seen.has(g.term)) continue
      const m = g.re.exec(s)
      if (!m) continue
      seen.add(g.term)
      let end = m.index + m[0].length
      // a term set in bold or italic takes its gloss after the closing marks
      while (s[end] === '*') end++
      const plural = g.many && m[0].toLowerCase() !== g.term.toLowerCase()
      s = `${s.slice(0, end)} (${plural ? g.many : g.gloss})${s.slice(end)}`
    }
    return s
  }
}
