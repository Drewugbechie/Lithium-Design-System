import { TextField } from '@lithium/ui'

/** States */
export default function TextFieldStatesExample() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
      <TextField label="Campaign name" defaultValue="Stir in strength" description="Creators see this name." />
      <TextField label="Budget" defaultValue="40" leading="$" trailing="USD" error="Minimum budget is $100." />
      <TextField label="Search creators" hideLabel appearance="sunken" placeholder="Search" leading={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>} />
      <TextField label="Campaign ID" defaultValue="CMP-20931" readOnly />
    </div>
  )
}
