import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import { authoredResourceSchema } from '../src/schema'
import { getResource, listResources, searchResources } from '../src/query'
import type { PublishedResource, Registry } from '../src/schema'

const resource: PublishedResource = {
  schemaVersion: 1,
  registryVersion: '1.0.0',
  id: 'prompt-input',
  kind: 'component',
  title: 'Prompt Input',
  category: 'AI Input',
  summary: 'Composes an AI request.',
  status: 'beta',
  access: 'free',
  discovery: { intents: ['ask an AI'], useFor: ['natural-language prompts'], avoidFor: ['ordinary search'], keywords: ['composer'] },
  composition: {},
  relations: [],
  accessibility: { requirements: ['Provide an accessible name.'] },
  guidance: { design: ['Keep actions clear.'], implementation: ['Use a form.'], commonMistakes: ['Avoid boolean feature flags.'] },
  exampleIds: [],
  examples: [],
  implemented: false,
  searchText: 'prompt input ask an AI natural-language prompts composer',
}

describe('registry foundation', () => {
  it('rejects an invalid lifecycle', () => {
    expect(() => authoredResourceSchema.parse({ ...resource, status: 'done' })).toThrow()
  })

  it('discovers a component from user intent', () => {
    const registry: Registry = { schemaVersion: 1, registryVersion: '1.0.0', resources: [resource] }
    expect(searchResources(registry, 'ask AI')[0]?.resource.id).toBe('prompt-input')
  })

})

describe('published registry', () => {
  const load = async () => JSON.parse(await readFile(new URL('../dist/registry/v1/index.json', import.meta.url), 'utf8')) as Registry

  it('publishes built and planned resources in a stable order', async () => {
    const registry = await load()
    const ids = registry.resources.map((item) => item.id)
    expect(ids).toEqual([...ids].sort())
    expect(registry.resources.filter((item) => item.implemented).length).toBeGreaterThanOrEqual(17)
  })

  it('extracts contracts from component source instead of manifests', async () => {
    const button = getResource(await load(), 'button')
    expect(button?.contract?.exportName).toBe('Button')
    expect(button?.contract?.extends).toBe('ButtonHTMLAttributes<HTMLButtonElement>')
    expect(button?.contract?.variants).toContainEqual({ name: 'variant', values: ['primary', 'ink', 'secondary', 'ghost', 'danger'] })
    const variant = button?.contract?.props.find((prop) => prop.name === 'variant')
    expect(variant?.defaultValue).toBe("'secondary'")
    expect(variant?.description).toMatch(/Visual weight/)
  })

  it('lists compound parts and client components', async () => {
    const tabs = getResource(await load(), 'tabs')
    expect(tabs?.contract?.parts).toEqual(expect.arrayContaining(['Tab', 'TabList', 'TabPanel']))
    expect(tabs?.contract?.clientComponent).toBe(true)
    expect(tabs?.contract?.importStatement).toBe("import { Tab, TabList, TabPanel, Tabs } from '@lithium/ui'")
  })

  it('ships example code and full source for built components', async () => {
    const chip = getResource(await load(), 'status-chip')
    expect(chip?.examples.length).toBeGreaterThan(0)
    expect(chip?.examples[0]?.code).toContain("from '@lithium/ui'")
    expect(chip?.source?.code).toContain('export const StatusChip')
    expect(chip?.installation?.setup).toContain("import '@lithium/ui/styles.css'")
  })

  it('keeps planned resources experimental and without contracts', async () => {
    const planned = (await load()).resources.filter((item) => !item.implemented)
    expect(planned.length).toBeGreaterThan(30)
    for (const item of planned) {
      expect(item.status).toBe('experimental')
      expect(item.contract).toBeUndefined()
    }
  })

  it('filters by implementation status', async () => {
    const registry = await load()
    expect(listResources(registry, { implemented: true }).every((item) => item.implemented)).toBe(true)
  })

  it('finds status components by intent', async () => {
    expect(searchResources(await load(), 'show payment status')[0]?.resource.id).toBe('status-chip')
  })

  it('ignores filler words when ranking', async () => {
    const registry = await load()
    expect(searchResources(registry, 'a')).toEqual(searchResources(registry, ''))
    expect(searchResources(registry, 'show an error to the user')[0]?.resource.id).toBe('error-state')
  })
})
