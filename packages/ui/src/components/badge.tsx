import { forwardRef, type HTMLAttributes } from 'react'
import { cx } from '../cx.js'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * `solid` draws attention to a count (unread messages). `outline` is a quiet count or value tag (48 creators, 51%).
   * @default 'outline'
   */
  variant?: 'solid' | 'outline'
  /**
   * `pill` for counts, `tag` (6 px radius) for values such as percentages and sizes.
   * @default 'pill'
   */
  shape?: 'pill' | 'tag'
}

/** A small count or value label. Pair a solid badge with visually hidden context, for example "3 unread". */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge({ variant = 'outline', shape = 'pill', className, ...props }, ref) {
  return <span ref={ref} className={cx('li-badge', className)} data-variant={variant} data-shape={shape} {...props} />
})
