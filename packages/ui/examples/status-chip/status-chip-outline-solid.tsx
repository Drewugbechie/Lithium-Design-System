import { StatusChip } from '@lithium/ui'

/** Outline and solid */
export default function StatusChipOutlineSolidExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      <StatusChip status="success">Successful</StatusChip>
      <StatusChip status="info">Refreshed</StatusChip>
      <StatusChip status="danger">Failure</StatusChip>
      <StatusChip status="warning">Alert</StatusChip>
      <StatusChip status="unknown">Unknown</StatusChip>
    </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      <StatusChip appearance="solid" status="success">Successful</StatusChip>
      <StatusChip appearance="solid" status="info">Refreshed</StatusChip>
      <StatusChip appearance="solid" status="danger">Failure</StatusChip>
      <StatusChip appearance="solid" status="warning">Alert</StatusChip>
      <StatusChip appearance="solid" status="unknown">Unknown</StatusChip>
    </div>
    </div>
  )
}
