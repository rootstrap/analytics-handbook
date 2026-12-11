import { SPRITES, type SpriteName } from '@/data/sprites'

interface Props {
  name: SpriteName
  /** Whole multiples only: 16, 24, 32, 40, 48, 64. */
  size?: number
  className?: string
  title?: string
}

/**
 * A pixel sprite. Ink is currentColor, the body fill is --sprite-fill.
 * Always decorative: every sprite in this handbook sits beside a word, never instead of one.
 */
export function Sprite({ name, size = 16, className, title }: Props) {
  return (
    <span
      className={['px', className].filter(Boolean).join(' ')}
      style={{ width: size, height: size, display: 'inline-flex' }}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{
        __html: SPRITES[name].replace('<svg ', `<svg width="${size}" height="${size}" `),
      }}
    />
  )
}
