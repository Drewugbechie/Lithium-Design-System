import { StatusChip } from '@lithium/ui'

/** Soft, for system state */
export default function StatusChipSoftExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      <StatusChip appearance="soft" status="info">Connected</StatusChip>
      <StatusChip appearance="soft" status="warning" busy>Working…</StatusChip>
      <StatusChip appearance="soft" status="unknown">Not connected</StatusChip>
      <StatusChip appearance="outline" size="sm" status="success">Paid</StatusChip>
    </div>
  )
}
