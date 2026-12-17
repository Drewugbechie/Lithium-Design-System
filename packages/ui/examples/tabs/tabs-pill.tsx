import { Tab, TabList, TabPanel, Tabs } from '@lithium/ui'

/** Pill tabs */
export default function TabsPillExample() {
  return (
    <Tabs defaultValue="grid" variant="pill">
      <TabList aria-label="Display">
        <Tab value="grid">Grid</Tab>
        <Tab value="list">List</Tab>
      </TabList>
      <TabPanel value="grid">Grid view</TabPanel>
      <TabPanel value="list">List view</TabPanel>
    </Tabs>
  )
}
