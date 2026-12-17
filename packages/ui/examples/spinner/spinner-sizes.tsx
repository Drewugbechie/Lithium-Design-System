import { Spinner } from '@lithium/ui'

/** Sizes */
export default function SpinnerSizesExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" label="Loading revenue" />
    </div>
  )
}
