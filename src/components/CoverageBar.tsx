const FILL = { yes: 'var(--accent)', partial: 'var(--rs-accent-sky)', no: 'var(--line)' } as const

/**
 * Segmented, never continuous: a reader counts the segments instead of estimating
 * a percentage, which is almost always what they wanted. Always paired with a badge
 * that spells out the count, because colour alone is never the signal.
 */
export function CoverageBar({ coverage }: { coverage: readonly ('yes' | 'partial' | 'no')[] }) {
  return (
    <span className="cov" role="presentation">
      {coverage.map((c, i) => (
        <i key={i} style={{ background: FILL[c] }} />
      ))}
    </span>
  )
}
