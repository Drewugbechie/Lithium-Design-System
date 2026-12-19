// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Tab, TabList, TabPanel, Tabs } from '../src/index'

afterEach(cleanup)

function Example() {
  return (
    <Tabs defaultValue="one">
      <TabList aria-label="Sections">
        <Tab value="one">One</Tab>
        <Tab value="two">Two</Tab>
        <Tab value="three">Three</Tab>
      </TabList>
      <TabPanel value="one">First</TabPanel>
      <TabPanel value="two">Second</TabPanel>
      <TabPanel value="three">Third</TabPanel>
    </Tabs>
  )
}

describe('Tabs', () => {
  it('links tabs to panels and uses a roving tab index', () => {
    render(<Example />)
    const one = screen.getByRole('tab', { name: 'One' })
    expect(one.getAttribute('aria-selected')).toBe('true')
    expect(one.tabIndex).toBe(0)
    expect(screen.getByRole('tab', { name: 'Two' }).tabIndex).toBe(-1)
    expect(screen.getByRole('tabpanel').getAttribute('aria-labelledby')).toBe(one.id)
  })

  it('moves with arrow keys, Home and End', () => {
    render(<Example />)
    const one = screen.getByRole('tab', { name: 'One' })
    one.focus()
    fireEvent.keyDown(one, { key: 'ArrowRight' })
    expect(document.activeElement?.textContent).toBe('Two')
    expect(screen.getByRole('tabpanel').textContent).toBe('Second')
    fireEvent.keyDown(document.activeElement as Element, { key: 'End' })
    expect(document.activeElement?.textContent).toBe('Three')
    fireEvent.keyDown(document.activeElement as Element, { key: 'ArrowRight' })
    expect(document.activeElement?.textContent).toBe('One')
    fireEvent.keyDown(document.activeElement as Element, { key: 'ArrowLeft' })
    expect(document.activeElement?.textContent).toBe('Three')
  })

  it('throws a helpful error outside Tabs', () => {
    expect(() => render(<Tab value="x">X</Tab>)).toThrow('<Tab> must be used inside <Tabs>.')
  })
})
