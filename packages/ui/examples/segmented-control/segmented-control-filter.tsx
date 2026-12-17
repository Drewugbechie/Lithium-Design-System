import { SegmentedControl } from '@lithium/ui'

/** Filter */
export default function SegmentedControlFilterExample() {
  return (
    <SegmentedControl
      aria-label="Campaign filter"
      options={[
        { value: 'all', label: 'All campaigns' },
        { value: 'active', label: 'Active' },
        { value: 'action', label: 'Needs action', indicator: 'attention' },
      ]}
    />
  )
}
