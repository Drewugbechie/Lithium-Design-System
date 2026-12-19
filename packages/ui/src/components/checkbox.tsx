'use client'

import { forwardRef, useCallback, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { describedBy } from '../field.js'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Visible label. Clicking it toggles the box. */
  label: ReactNode
  /** Secondary line under the label. */
  description?: ReactNode
  /**
   * Shows a dash for "some selected". Clears when the user toggles the box.
   * @default false
   */
  indeterminate?: boolean
}

/** A native checkbox with a label and optional description. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, indeterminate = false, id: providedId, className, 'aria-describedby': ariaDescribedBy, ...props },
  forwardedRef,
) {
  const generated = useId()
  const id = providedId ?? generated
  const ref = useCallback((node: HTMLInputElement | null) => {
    if (node) node.indeterminate = indeterminate
    if (typeof forwardedRef === 'function') forwardedRef(node)
    else if (forwardedRef) forwardedRef.current = node
  }, [forwardedRef, indeterminate])
  return (
    <div className={cx('li-check', className)}>
      <input ref={ref} id={id} type="checkbox" className="li-checkbox" {...props} aria-describedby={describedBy(description ? `${id}-description` : undefined, ariaDescribedBy)} />
      <div className="li-check-text">
        <label htmlFor={id}>{label}</label>
        {description ? <p id={`${id}-description`} className="li-field-description">{description}</p> : null}
      </div>
    </div>
  )
})
