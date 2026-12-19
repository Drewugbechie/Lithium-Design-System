import { forwardRef, type HTMLAttributes } from 'react'
import { cx } from '../cx.js'
import { SpinnerGlyph } from '../icons.js'

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * 16, 24 or 36 px.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Announced to screen readers.
   * @default 'Loading'
   */
  label?: string
}

/** An indeterminate loading indicator for waits under about four seconds. */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner({ size = 'md', label = 'Loading', className, ...props }, ref) {
  const pixels = { sm: 16, md: 24, lg: 36 }[size]
  return (
    <span ref={ref} role="status" className={cx('li-spinner', className)} data-size={size} {...props}>
      <SpinnerGlyph size={pixels} />
      <span className="li-visually-hidden">{label}</span>
    </span>
  )
})
