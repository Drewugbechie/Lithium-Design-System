import { Tab, TabList, TabPanel, Tabs } from '@lithium/ui'

/** Underline tabs */
export default function TabsUnderlineExample() {
  return (
    <Tabs defaultValue="overview">
      <TabList aria-label="Campaign sections">
        <Tab value="overview">Overview</Tab>
        <Tab value="creators" count={48}>Creators</Tab>
        <Tab value="content" count={7}>Content</Tab>
      </TabList>
      <TabPanel value="overview">Budget, reach and revenue for this campaign.</TabPanel>
      <TabPanel value="creators">48 creators have joined.</TabPanel>
      <TabPanel value="content">7 posts are waiting for review.</TabPanel>
    </Tabs>
  )
}
