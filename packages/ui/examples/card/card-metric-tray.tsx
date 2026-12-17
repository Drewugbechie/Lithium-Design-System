import { Card, CardBody, CardHeader, Delta, IconTile, Tray } from '@lithium/ui'

/** Metric cards in a tray */
export default function CardMetricTrayExample() {
  return (
    <Tray columns={2}>
      <Card>
        <CardHeader icon={<IconTile><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true"><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></svg></IconTile>} title="Attributed revenue" />
        <CardBody>
          <div style={{ fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>$18,420</div>
          <Delta value={24.1} unit="%" comparison="vs $14,850" />
        </CardBody>
      </Card>
      <Card>
        <CardHeader icon={<IconTile tone="blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="7" width="16" height="13" rx="2.5" /><path d="M9 7V5.5a3 3 0 0 1 6 0V7" /></svg></IconTile>} title="Available to spend" />
        <CardBody>
          <div style={{ fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>$14.00</div>
          <span style={{ fontSize: 12, color: 'var(--li-color-text-secondary)' }}>Covers 0 of 22 pending approvals</span>
        </CardBody>
      </Card>
    </Tray>
  )
}
