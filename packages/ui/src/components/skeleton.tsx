import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react'
import { cx } from '../cx.js'

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * `text` is a 12 px bar, `block` a rounded rectangle, `circle` an avatar placeholder.
   * @default 'text'
   */
  shape?: 'text' | 'block' | 'circle'
  /**
   * CSS width.
   * @default '100%'
   */
  width?: string | number
  /** CSS height. Defaults by shape. */
  height?: string | number
}

/** A placeholder that mirrors the shape of content while it loads. Hidden from assistive technology: mark the loading region with `aria-busy` instead. */
export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(function Skeleton({ shape = 'text', width = '100%', height, className, style, ...props }, ref) {
  const sizing: CSSProperties = { width, ...(height !== undefined ? { height } : {}), ...style }
  return <span ref={ref} aria-hidden="true" className={cx('li-skeleton', className)} data-shape={shape} style={sizing} {...props} />
})
