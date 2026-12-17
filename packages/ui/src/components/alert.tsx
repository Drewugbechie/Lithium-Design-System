import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { CloseIcon, ErrorIcon, InfoIcon, SuccessIcon, WarningIcon } from '../icons.js'

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Meaning of the message. `danger` uses `role="alert"`, the others `role="status"`.
   * @default 'info'
   */
  tone?: 'info' | 'success' | 'warning' | 'danger'
  /** One short line saying what happened. */
  title: ReactNode
  /** What it means or what to do next. */
  children?: ReactNode
  /** A link or button for the next step, such as "Add funds". */
  action?: ReactNode
  /** Shows a dismiss button when provided. */
  onDismiss?: () => void
}

const icons = { info: InfoIcon, success: SuccessIcon, warning: WarningIcon, danger: ErrorIcon }

/** An inline message placed next to what it describes. */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { tone = 'info', title, children, action, onDismiss, className, ...props },
  ref,
) {
  const Icon = icons[tone]
  return (
    <div ref={ref} role={tone === 'danger' ? 'alert' : 'status'} className={cx('li-alert', className)} data-tone={tone} {...props}>
      <Icon size={18} className="li-alert-icon" />
      <div className="li-alert-body">
        <p className="li-alert-title">{title}</p>
        {children ? <div className="li-alert-text">{children}</div> : null}
        {action ? <div className="li-alert-action">{action}</div> : null}
      </div>
      {onDismiss ? (
        <button type="button" className="li-alert-dismiss" aria-label="Dismiss" onClick={onDismiss}>
          <CloseIcon size={14} />
        </button>
      ) : null}
    </div>
  )
})
