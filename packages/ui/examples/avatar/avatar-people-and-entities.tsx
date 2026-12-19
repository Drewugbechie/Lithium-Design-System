import { Avatar, AvatarGroup } from '@lithium/ui'

/** People and entities */
export default function AvatarPeopleAndEntitiesExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      <Avatar name="Maria Bell" />
      <Avatar name="Stir in strength" shape="square" tone="teal" />
      <Avatar name="Healthier every day" shape="square" tone="pink" />
      <Avatar name="Iron boost" shape="square" tone="purple" size="lg" />
      <AvatarGroup max={3}>
        <Avatar name="Sam Rotimi" size="sm" tone="blue" />
        <Avatar name="Dana Hudson" size="sm" tone="orange" />
        <Avatar name="Ada Okoro" size="sm" tone="teal" />
        <Avatar name="Kim Tran" size="sm" />
        <Avatar name="Lee Park" size="sm" />
      </AvatarGroup>
    </div>
  )
}
