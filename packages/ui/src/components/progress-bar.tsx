import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Visible label above the bar. */
  label: ReactNode
  /** Current value. Omit for an indeterminate bar. */
  value?: number
  /**
   * Value that means complete.
   * @default 100
   */
  max?: number
  /** Text on the right of the label, such as "340 of 500". Defaults to a percentage. */
  valueText?: string
  /**
   * Fill colour. `budget` turns orange past 90% to warn before something runs out.
   * @default 'brand'
   */
  tone?: 'brand' | 'success' | 'warning' | 'danger' | 'budget'
}

/** Shows how far along something is. Uses `role="progressbar"` with the current value. */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(function ProgressBar(
  { label, value, max = 100, valueText, tone = 'brand', className, ...props },
  ref,
) {
  const labelId = useId()
  const safeMax = max > 0 ? max : 100
  const clamped = value === undefined || Number.isNaN(value) ? undefined : Math.min(safeMax, Math.max(0, value))
  const percent = clamped === undefined ? undefined : (clamped / safeMax) * 100
  const resolvedTone = tone === 'budget' ? ((percent ?? 0) >= 90 ? 'warning' : 'success') : tone
  const text = valueText ?? (percent === undefined ? undefined : `${Math.round(percent)}%`)
  return (
    <div ref={ref} className={cx('li-progress', className)} data-tone={resolvedTone} {...props}>
      <div className="li-progress-meta">
        <span id={labelId}>{label}</span>
        {text ? <span className="li-progress-value">{text}</span> : null}
      </div>
      <div
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={clamped}
        aria-valuetext={text}
        className="li-progress-track"
        data-indeterminate={percent === undefined || undefined}
      >
        <span className="li-progress-fill" style={percent === undefined ? undefined : { width: `${percent}%` }} />
      </div>
    </div>
  )
})
