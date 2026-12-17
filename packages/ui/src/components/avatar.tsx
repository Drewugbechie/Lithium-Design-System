import { Children, forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Person or entity name. Used for the initials and the accessible name. */
  name: string
  /** Optional image URL. Falls back to initials when absent. */
  src?: string
  /**
   * `circle` for people, `square` for campaigns, brands and workspaces.
   * @default 'circle'
   */
  shape?: 'circle' | 'square'
  /**
   * 28, 36 or 48 px.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Background for initials. `neutral` for people, series colours for entities.
   * @default 'neutral'
   */
  tone?: 'neutral' | 'blue' | 'orange' | 'teal' | 'purple' | 'pink'
}

export function initialsFor(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? '' : ''
  return `${first}${last}`.toUpperCase()
}

/** A person or entity marker. Shows an image when given one, otherwise initials. */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { name, src, shape = 'circle', size = 'md', tone = 'neutral', className, ...props },
  ref,
) {
  return (
    <span ref={ref} role="img" aria-label={name} className={cx('li-avatar', className)} data-shape={shape} data-size={size} data-tone={tone} {...props}>
      {src ? <img src={src} alt="" /> : <span aria-hidden="true">{initialsFor(name)}</span>}
    </span>
  )
})

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Avatars shown before collapsing the rest into a count.
   * @default 4
   */
  max?: number
  /** `Avatar` elements. */
  children: ReactNode
}

/** Overlapping avatars with a "+N" overflow count. */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup({ max = 4, className, children, ...props }, ref) {
  const items = Children.toArray(children)
  const hidden = Math.max(0, items.length - max)
  return (
    <div ref={ref} role="group" className={cx('li-avatar-group', className)} {...props}>
      {items.slice(0, max)}
      {hidden > 0 ? <span className="li-avatar" data-size="sm" data-tone="neutral" data-shape="circle" role="img" aria-label={`${hidden} more`}><span aria-hidden="true">+{hidden}</span></span> : null}
    </div>
  )
})
