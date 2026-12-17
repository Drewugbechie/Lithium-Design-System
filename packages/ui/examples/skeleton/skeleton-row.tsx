import { Skeleton } from '@lithium/ui'

/** Loading row */
export default function SkeletonRowExample() {
  return (
    <div aria-busy="true" aria-label="Loading campaigns" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <Skeleton shape="circle" width={36} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Skeleton width="40%" />
        <Skeleton width="22%" height={10} />
      </div>
      <Skeleton shape="block" width={72} height={28} />
    </div>
  )
}
