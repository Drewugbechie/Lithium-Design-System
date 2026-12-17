import { ProgressBar } from '@lithium/ui'

/** Budget and import */
export default function ProgressBarBudgetExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <ProgressBar label="Budget used" value={96} tone="budget" />
      <ProgressBar label="Budget used" value={31} tone="budget" />
      <ProgressBar label="Importing creators" value={340} max={500} valueText="340 of 500" />
      <ProgressBar label="Connecting to Shopify" />
    </div>
  )
}
