import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { StatusGlyph, SpinnerGlyph } from '../icons.js'

export type Status = 'success' | 'info' | 'danger' | 'warning' | 'unknown'

export interface StatusChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** What the status means. Sets colour and the default icon. */
  status: Status
  /**
   * `outline` for lists and tables, `solid` for the one status that matters on screen, `soft` for connection and system state.
   * @default 'outline'
   */
  appearance?: 'outline' | 'solid' | 'soft'
  /**
   * 24 px for table cells, 36 px elsewhere.
   * @default 'md'
   */
  size?: 'sm' | 'md'
  /**
   * Replaces the status icon with a spinner for work in progress.
   * @default false
   */
  busy?: boolean
  /** Replaces the default icon. Keep it decorative: the label carries the meaning. */
  icon?: ReactNode
  /** The status in words. Required so status never relies on colour alone. */
  children: ReactNode
}

/** A labelled status. Every chip pairs an icon with a word so it reads without colour. */
export const StatusChip = forwardRef<HTMLSpanElement, StatusChipProps>(function StatusChip(
  { status, appearance = 'outline', size = 'md', busy = false, icon, className, children, ...props },
  ref,
) {
  const glyphSize = size === 'sm' ? 14 : 18
  return (
    <span ref={ref} className={cx('li-status-chip', className)} data-status={status} data-appearance={appearance} data-size={size} {...props}>
      {busy ? <SpinnerGlyph size={glyphSize} /> : icon ?? <StatusGlyph status={status} size={glyphSize} />}
      <span>{children}</span>
    </span>
  )
})
