import { forwardRef, type HTMLAttributes } from 'react'
import { cx } from '../cx.js'

export interface DeltaProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The change. Positive, negative or zero. */
  value: number
  /**
   * Text after the number, such as `%` or `×`.
   * @default ''
   */
  unit?: string
  /**
   * Decimal places shown.
   * @default 1
   */
  decimals?: number
  /**
   * Set when a decrease is good news, such as cost per post. Flips the colour, never the arrow.
   * @default false
   */
  lowerIsBetter?: boolean
  /** Context read after the value, such as "vs last month". */
  comparison?: string
}

/** A signed change with a direction icon. Announces "up" or "down" to screen readers. */
export const Delta = forwardRef<HTMLSpanElement, DeltaProps>(function Delta(
  { value, unit = '', decimals = 1, lowerIsBetter = false, comparison, className, ...props },
  ref,
) {
  const magnitude = Math.abs(value).toFixed(decimals)
  // Use the rounded value so a change too small to show reads "No change", not "+0.0".
  const rounded = Number(magnitude) === 0 ? 0 : value
  const direction = rounded > 0 ? 'up' : rounded < 0 ? 'down' : 'flat'
  const tone = direction === 'flat' ? 'neutral' : (direction === 'up') !== lowerIsBetter ? 'positive' : 'negative'
  const text = direction === 'flat' ? 'No change' : `${direction === 'up' ? '+' : '\u2212'}${magnitude}${unit}`
  return (
    <span ref={ref} className={cx('li-delta', className)} data-tone={tone} data-direction={direction} {...props}>
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <circle cx="8" cy="8" r="8" className="li-delta-disc" />
        {direction === 'flat'
          ? <path d="M4.8 8h6.4" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" />
          : <path d={direction === 'up' ? 'M8 11.5V4.8M5.2 7.4L8 4.6l2.8 2.8' : 'M8 4.5v6.7M5.2 8.6L8 11.4l2.8-2.8'} stroke="#fff" strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <span className="li-visually-hidden">{direction === 'flat' ? '' : direction === 'up' ? 'Up ' : 'Down '}</span>
      <span>{text}</span>
      {comparison ? <span className="li-delta-comparison">{comparison}</span> : null}
    </span>
  )
})
