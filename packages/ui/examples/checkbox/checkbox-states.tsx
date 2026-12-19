import { Checkbox } from '@lithium/ui'

/** States */
export default function CheckboxStatesExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Checkbox label="Paid" defaultChecked />
      <Checkbox label="Unfulfilled" />
      <Checkbox label="Select all creators" indeterminate description="12 of 48 selected" />
      <Checkbox label="Archived" disabled />
    </div>
  )
}
