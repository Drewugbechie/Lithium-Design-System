'use client'

import { forwardRef, useId, useState, type ChangeEvent, type ReactNode, type TextareaHTMLAttributes } from 'react'
import { cx } from '../cx.js'
import { describedBy, FieldText } from '../field.js'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Visible label. */
  label: ReactNode
  /** Help text under the field. Hidden while an error shows. */
  description?: ReactNode
  /** Error message. Sets `aria-invalid` and replaces the description. */
  error?: ReactNode
  /**
   * Shows a live "used / max" counter when `maxLength` is set.
   * @default true
   */
  showCount?: boolean
}

/** A labelled multi-line input with an optional character counter. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, description, error, showCount = true, maxLength, required, id: providedId, 'aria-describedby': ariaDescribedBy, className, value, defaultValue, onChange, rows = 4, ...props },
  ref,
) {
  const generated = useId()
  const id = providedId ?? generated
  const [uncontrolledLength, setUncontrolledLength] = useState(String(defaultValue ?? '').length)
  const length = value !== undefined ? String(value).length : uncontrolledLength
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    if (value === undefined) setUncontrolledLength(event.target.value.length)
    onChange?.(event)
  }
  const counting = showCount && maxLength !== undefined
  return (
    <div className={cx('li-field', className)}>
      <label htmlFor={id} className="li-field-label">
        {label}
        {required ? <span className="li-field-required"> (required)</span> : null}
      </label>
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        className="li-textarea"
        required={required}
        maxLength={maxLength}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        {...props}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(error ? `${id}-error` : description ? `${id}-description` : undefined, counting && `${id}-count`, ariaDescribedBy)}
        data-invalid={error ? true : undefined}
      />
      <div className="li-field-footer">
        <FieldText id={id} error={error} description={description} />
        {counting ? <span id={`${id}-count`} className="li-field-count" aria-live="polite">{length} / {maxLength}</span> : null}
      </div>
    </div>
  )
})
