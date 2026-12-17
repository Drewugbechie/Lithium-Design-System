import { Delta } from '@lithium/ui'

/** Directions */
export default function DeltaDirectionsExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      <Delta value={24.1} unit="%" comparison="vs $14,850" />
      <Delta value={-0.4} />
      <Delta value={0} />
      <Delta value={-12} unit="%" lowerIsBetter comparison="cost per post" />
    </div>
  )
}
