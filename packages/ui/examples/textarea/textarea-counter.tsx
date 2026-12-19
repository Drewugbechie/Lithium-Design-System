import { Textarea } from '@lithium/ui'

/** With counter */
export default function TextareaCounterExample() {
  return (
    <Textarea label="Brief for creators" description="Shown on the campaign page." maxLength={280} defaultValue="Show how you add one scoop to your morning routine. Keep it real, no scripts." />
  )
}
