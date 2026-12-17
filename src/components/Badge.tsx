import type { ReactNode } from 'react'
import type { BadgeTone } from '@/data/types'

/**
 * One shape, one size, always solid, always ink text.
 * purple = what the step needs · green = complete · sky = partial, and what depends on the tool
 * pink = missing · quiet = wayfinding beside the chartreuse eyebrow
 */
export function Badge({ tone = 'quiet', children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`badge ${tone}`}>{children}</span>
}
