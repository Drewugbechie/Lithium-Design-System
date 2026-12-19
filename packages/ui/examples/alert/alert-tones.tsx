import { Alert } from '@lithium/ui'

/** Tones */
export default function AlertTonesExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Alert title="Payouts run every Friday" action={<a href="#schedule">View schedule</a>}>Creators paid this week will see funds by Monday.</Alert>
      <Alert tone="success" title="Shopify connected">Revenue from the last 30 days is now attributed.</Alert>
      <Alert tone="warning" title="Budget almost used" action={<a href="#funds">Add funds</a>}>Stir in strength has 4% of its budget left.</Alert>
      <Alert tone="danger" title="Payment failed">Your card was declined. Update it to keep campaigns live.</Alert>
    </div>
  )
}
