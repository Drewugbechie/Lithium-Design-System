import { Button } from '@lithium/ui'

/** Sizes and states */
export default function ButtonSizesAndStatesExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      <Button size="sm">Review</Button>
      <Button>Review</Button>
      <Button size="lg">Review</Button>
      <Button variant="primary" loading>Saving</Button>
      <Button disabled>Disabled</Button>
    </div>
  )
}
