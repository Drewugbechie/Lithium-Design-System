'use client'

import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx.js'

export type SegmentedOption = {
  value: string
  label: ReactNode
  /** Small marker after the label, such as a red dot for items that need action. */
  indicator?: 'attention'
  disabled?: boolean
}

export interface SegmentedControlProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Accessible name for the group, such as "Campaign filter". */
  'aria-label': string
  /** Two to four choices. */
  options: SegmentedOption[]
  /** Selected value when controlled. */
  value?: string
  /** Initial value when uncontrolled. Defaults to the first option. */
  defaultValue?: string
  /** Called with the newly selected value. */
  onValueChange?: (value: string) => void
  /** Form field name. Generated when omitted. */
  name?: string
}

/** Two to four mutually exclusive filters. Native radio buttons, so arrow keys move the selection. */
export const SegmentedControl = forwardRef<HTMLDivElement, SegmentedControlProps>(function SegmentedControl(
  { options, value, defaultValue, onValueChange, name, className, ...props },
  ref,
) {
  const generatedName = useId()
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value)
  const selected = value ?? internal
  return (
    <div ref={ref} role="radiogroup" className={cx('li-segmented', className)} {...props}>
      {options.map((option) => {
        const id = `${generatedName}-${option.value}`
        return (
          <span key={option.value} className="li-segment">
            <input
              id={id}
              type="radio"
              name={name ?? generatedName}
              value={option.value}
              checked={selected === option.value}
              disabled={option.disabled}
              onChange={() => {
                if (value === undefined) setInternal(option.value)
                onValueChange?.(option.value)
              }}
            />
            <label htmlFor={id}>
              {option.label}
              {option.indicator === 'attention' ? <span className="li-segment-dot" aria-label="needs attention" role="img" /> : null}
            </label>
          </span>
        )
      })}
    </div>
  )
})
