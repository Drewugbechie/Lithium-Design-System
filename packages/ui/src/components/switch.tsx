'use client'

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { describedBy } from '../field.js'

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> {
  /** Visible label describing what turns on. */
  label: ReactNode
  /** Secondary line under the label. */
  description?: ReactNode
}

/** An on and off setting that takes effect immediately. A native checkbox with `role="switch"`. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch({ label, description, id: providedId, className, 'aria-describedby': ariaDescribedBy, ...props }, ref) {
  const generated = useId()
  const id = providedId ?? generated
  return (
    <div className={cx('li-check', className)}>
      <input ref={ref} id={id} type="checkbox" role="switch" className="li-switch" {...props} aria-describedby={describedBy(description ? `${id}-description` : undefined, ariaDescribedBy)} />
      <div className="li-check-text">
        <label htmlFor={id}>{label}</label>
        {description ? <p id={`${id}-description`} className="li-field-description">{description}</p> : null}
      </div>
    </div>
  )
})
