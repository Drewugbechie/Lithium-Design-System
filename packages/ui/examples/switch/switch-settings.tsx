import { Switch } from '@lithium/ui'

/** Settings */
export default function SwitchSettingsExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Switch label="Auto-approve posts" defaultChecked description="Approve content from creators you have worked with before." />
      <Switch label="Weekly digest" />
    </div>
  )
}
