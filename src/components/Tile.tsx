import type { CSSProperties } from 'react'
import { Sprite } from './Sprite'
import type { AccentName } from '@/data/types'
import type { SpriteName } from '@/data/sprites'

const ACCENT: Record<AccentName, string> = {
  green: 'var(--rs-accent-green)',
  pink: 'var(--rs-accent-pink)',
  purple: 'var(--rs-accent-purple)',
  sky: 'var(--rs-accent-sky)',
  turquoise: 'var(--rs-accent-turquoise)',
  'yellow-soft': 'var(--rs-accent-yellow-soft)',
}

/**
 * A solid accent square holding an ink sprite, never a tinted sprite on a tinted square.
 * The sprite is drawn in ink; its light details stay white so the shape keeps its
 * internal structure instead of collapsing into a silhouette.
 */
export function Tile({ icon, accent, size = 56 }: { icon: string; accent: AccentName; size?: number }) {
  const inner = Math.round(size * 0.6)
  const style = {
    background: ACCENT[accent],
    width: size,
    height: size,
    color: 'var(--ink)',
    ['--sprite-fill' as string]: 'var(--ink)',
    ['--sprite-paper' as string]: '#fff',
  } as CSSProperties
  return (
    <span className="tile" style={style}>
      <Sprite name={icon as SpriteName} size={inner} />
    </span>
  )
}
