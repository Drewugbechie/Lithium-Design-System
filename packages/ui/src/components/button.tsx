import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { SpinnerGlyph } from '../icons.js'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual weight. `primary` creates something, `ink` commits money or state, `secondary` is everything else.
   * @default 'secondary'
   */
  variant?: 'primary' | 'ink' | 'secondary' | 'ghost' | 'danger'
  /**
   * Control height: 28, 36 or 44 px.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Shows a spinner, keeps the button width and sets `aria-busy`. The button is disabled while loading.
   * @default false
   */
  loading?: boolean
  /** Icon placed before the label. Decorative: give the button a text label. */
  leadingIcon?: ReactNode
  /** Icon placed after the label, such as an arrow or chevron. */
  trailingIcon?: ReactNode
}

/** The main action control. Renders a native `<button>` that defaults to `type="button"`. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'secondary', size = 'md', loading = false, leadingIcon, trailingIcon, className, children, disabled, type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx('li-button', className)}
      data-variant={variant}
      data-size={size}
      data-loading={loading || undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <SpinnerGlyph size={size === 'lg' ? 18 : 16} /> : leadingIcon}
      {children}
      {!loading && trailingIcon}
    </button>
  )
})
