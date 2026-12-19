'use client'

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { describedBy, FieldText } from '../field.js'

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visible label. Required: placeholders are not labels. */
  label: ReactNode
  /** Help text under the field. Hidden while an error shows. */
  description?: ReactNode
  /** Error message. Sets `aria-invalid` and replaces the description. Say what went wrong and how to fix it. */
  error?: ReactNode
  /** Content inside the field before the value, such as a currency symbol or search icon. */
  leading?: ReactNode
  /** Content inside the field after the value, such as a unit or keyboard shortcut. */
  trailing?: ReactNode
  /**
   * `default` is a white field with a border. `sunken` is a borderless grey field for search bars.
   * @default 'default'
   */
  appearance?: 'default' | 'sunken'
  /**
   * Hides the label visually while keeping it for screen readers. Use only when the context names the field, as in a search bar.
   * @default false
   */
  hideLabel?: boolean
}

/** A labelled single-line text input with description, error and inline adornments. */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, description, error, leading, trailing, appearance = 'default', hideLabel = false, required, id: providedId, 'aria-describedby': ariaDescribedBy, className, ...props },
  ref,
) {
  const generated = useId()
  const id = providedId ?? generated
  return (
    <div className={cx('li-field', className)}>
      <label htmlFor={id} className={cx('li-field-label', hideLabel && 'li-visually-hidden')}>
        {label}
        {required ? <span className="li-field-required"> (required)</span> : null}
      </label>
      <div className="li-input" data-appearance={appearance} data-invalid={error ? true : undefined}>
        {leading ? <span className="li-input-adornment">{leading}</span> : null}
        <input
          ref={ref}
          id={id}
          required={required}
          {...props}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(error ? `${id}-error` : description ? `${id}-description` : undefined, ariaDescribedBy)}
        />
        {trailing ? <span className="li-input-adornment">{trailing}</span> : null}
      </div>
      <FieldText id={id} error={error} description={description} />
    </div>
  )
})
