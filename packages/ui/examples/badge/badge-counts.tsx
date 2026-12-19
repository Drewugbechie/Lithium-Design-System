import { Badge } from '@lithium/ui'

/** Counts and value tags */
export default function BadgeCountsExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      <Badge variant="solid">3<span className="li-visually-hidden"> unread messages</span></Badge>
      <Badge>48</Badge>
      <Badge shape="tag">51%</Badge>
      <Badge shape="tag">10.5 US</Badge>
    </div>
  )
}
