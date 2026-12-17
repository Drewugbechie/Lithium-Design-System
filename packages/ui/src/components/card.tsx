import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * `flat` has a hairline border. `raised` adds a soft shadow for selected or draggable cards.
   * @default 'flat'
   */
  elevation?: 'flat' | 'raised'
  /**
   * Corner radius. `md` (12 px) inside trays, `lg` (20 px) for standalone widget cards.
   * @default 'md'
   */
  radius?: 'md' | 'lg'
}

/** A white surface that groups one idea. Compose with `CardHeader` and `CardBody`, and put rows of cards inside a `Tray`. */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card({ elevation = 'flat', radius = 'md', className, ...props }, ref) {
  return <div ref={ref} className={cx('li-card', className)} data-elevation={elevation} data-radius={radius} {...props} />
})

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Card title. Rendered as a heading at the level you choose. */
  title: ReactNode
  /**
   * Heading level for the title.
   * @default 3
   */
  level?: 2 | 3 | 4
  /** An icon tile before the title. */
  icon?: ReactNode
  /** Actions on the right, such as a menu button. */
  action?: ReactNode
}

/** The header strip: icon, title and an optional action, separated from the body by a hairline. */
export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader({ title, level = 3, icon, action, className, ...props }, ref) {
  const Heading = `h${level}` as 'h2' | 'h3' | 'h4'
  return (
    <div ref={ref} className={cx('li-card-header', className)} {...props}>
      {icon}
      <Heading className="li-card-title">{title}</Heading>
      {action ? <div className="li-card-action">{action}</div> : null}
    </div>
  )
})

export const CardBody = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function CardBody({ className, ...props }, ref) {
  return <div ref={ref} className={cx('li-card-body', className)} {...props} />
})

export interface TrayProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Number of equal columns. Collapses to one column on narrow screens.
   * @default 3
   */
  columns?: 1 | 2 | 3 | 4
  /** Cards. */
  children: ReactNode
}

/** A soft grey container that makes a row of cards read as one unit. */
export const Tray = forwardRef<HTMLDivElement, TrayProps>(function Tray({ columns = 3, className, style, ...props }, ref) {
  return <div ref={ref} className={cx('li-tray', className)} style={{ ...style, ['--li-tray-columns' as string]: columns }} {...props} />
})

export interface IconTileProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * `neutral` is outlined, for metrics. The others are filled, for card headers.
   * @default 'neutral'
   */
  tone?: 'neutral' | 'blue' | 'orange' | 'teal' | 'purple' | 'pink'
  /** A 16 px icon. */
  children: ReactNode
}

/** A rounded square that holds an icon at the start of a card header. Decorative. */
export const IconTile = forwardRef<HTMLSpanElement, IconTileProps>(function IconTile({ tone = 'neutral', className, ...props }, ref) {
  return <span ref={ref} aria-hidden="true" className={cx('li-icon-tile', className)} data-tone={tone} {...props} />
})
