'use client'

import { createContext, forwardRef, useContext, useId, useRef, useState, type ButtonHTMLAttributes, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react'
import { cx } from '../cx.js'

type TabsContextValue = { baseId: string; selected: string; select: (value: string) => void; variant: 'underline' | 'pill' }
const TabsContext = createContext<TabsContextValue | null>(null)

function useTabs(part: string) {
  const context = useContext(TabsContext)
  if (!context) throw new Error(`<${part}> must be used inside <Tabs>.`)
  return context
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Selected tab when controlled. */
  value?: string
  /** Initially selected tab when uncontrolled. */
  defaultValue: string
  /** Called with the value of the newly selected tab. */
  onValueChange?: (value: string) => void
  /**
   * `underline` switches views inside a page. `pill` switches how a collection is displayed.
   * @default 'underline'
   */
  variant?: 'underline' | 'pill'
}

/** Switches between views that share one place on the page. Follows the WAI-ARIA tabs pattern with automatic activation. */
export function Tabs({ value, defaultValue, onValueChange, variant = 'underline', className, children, ...props }: TabsProps) {
  const baseId = useId()
  const [internal, setInternal] = useState(defaultValue)
  const selected = value ?? internal
  const select = (next: string) => {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }
  return (
    <TabsContext.Provider value={{ baseId, selected, select, variant }}>
      <div className={cx('li-tabs', className)} data-variant={variant} {...props}>{children}</div>
    </TabsContext.Provider>
  )
}

export interface TabListProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name for the set of tabs. */
  'aria-label': string
}

/** Holds the `Tab` buttons. Arrow keys, Home and End move between tabs. */
export const TabList = forwardRef<HTMLDivElement, TabListProps>(function TabList({ className, onKeyDown, ...props }, ref) {
  const localRef = useRef<HTMLDivElement | null>(null)
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    const tabs = Array.from(localRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? [])
    const index = tabs.indexOf(document.activeElement as HTMLButtonElement)
    if (index < 0) return
    const targets: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }
    const target = targets[event.key]
    if (target === undefined) return
    event.preventDefault()
    const next = tabs[(target + tabs.length) % tabs.length]
    next?.focus()
    next?.click()
  }
  return (
    <div
      ref={(node) => {
        localRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      role="tablist"
      className={cx('li-tab-list', className)}
      onKeyDown={handleKeyDown}
      {...props}
    />
  )
})

export interface TabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  /** Identifies the tab and its panel. */
  value: string
  /** Optional count shown after the label. */
  count?: number
  /** Optional leading icon. */
  icon?: ReactNode
}

export const Tab = forwardRef<HTMLButtonElement, TabProps>(function Tab({ value, count, icon, className, children, onClick, ...props }, ref) {
  const { baseId, selected, select } = useTabs('Tab')
  const active = selected === value
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-controls={`${baseId}-panel-${value}`}
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      className={cx('li-tab', className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) select(value)
      }}
      {...props}
    >
      {icon}
      {children}
      {count !== undefined ? <span className="li-tab-count">{count}</span> : null}
    </button>
  )
})

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Matches the `value` of its `Tab`. */
  value: string
}

export const TabPanel = forwardRef<HTMLDivElement, TabPanelProps>(function TabPanel({ value, className, ...props }, ref) {
  const { baseId, selected } = useTabs('TabPanel')
  return (
    <div
      ref={ref}
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      hidden={selected !== value}
      tabIndex={0}
      className={cx('li-tab-panel', className)}
      {...props}
    />
  )
})
