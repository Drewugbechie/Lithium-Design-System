import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Accessible name. Required because the button has no visible text. */
  'aria-label': string
  /** The icon to show. Use a 16 to 20 px outline icon. */
  icon: ReactNode
  /**
   * `secondary` has a hairline border, `ghost` has none.
   * @default 'secondary'
   */
  variant?: 'secondary' | 'ghost'
  /**
   * `square` for toolbars, `round` for paging and floating controls.
   * @default 'square'
   */
  shape?: 'square' | 'round'
  /**
   * 28, 36 or 44 px square.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg'
}

/** A button that shows only an icon. Always labelled for screen readers. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, variant = 'secondary', shape = 'square', size = 'md', className, type = 'button', ...props },
  ref,
) {
  return (
    <button ref={ref} type={type} className={cx('li-icon-button', className)} data-variant={variant} data-shape={shape} data-size={size} {...props}>
      {icon}
    </button>
  )
})
