import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createServer } from '../src/server'

let client: Client

beforeAll(async () => {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair()
  await createServer().connect(serverTransport)
  client = new Client({ name: 'test', version: '0.0.0' })
  await client.connect(clientTransport)
})

afterAll(async () => {
  await client.close()
})

const call = async (name: string, args: Record<string, unknown> = {}) => {
  const result = await client.callTool({ name, arguments: args })
  const [first] = result.content as Array<{ type: string; text: string }>
  return { result, text: first?.text ?? '' }
}

describe('Lithium MCP server', () => {
  it('lists the five tools', async () => {
    const { tools } = await client.listTools()
    expect(tools.map((tool) => tool.name).sort()).toEqual(['get_component', 'get_guidelines', 'get_tokens', 'list_components', 'search_components'])
  })

  it('finds components by intent', async () => {
    const { text } = await call('search_components', { query: 'confirm a delete', limit: 3 })
    expect(JSON.parse(text).results[0].id).toBe('dialog')
  })

  it('filters search to built components', async () => {
    const { text } = await call('search_components', { query: 'status', implemented: true })
    const results = JSON.parse(text).results as Array<{ implemented: boolean }>
    expect(results.length).toBeGreaterThan(0)
    expect(results.every((item) => item.implemented)).toBe(true)
  })

  it('returns a full contract without source by default', async () => {
    const { text } = await call('get_component', { id: 'button' })
    const button = JSON.parse(text)
    expect(button.contract.exportName).toBe('Button')
    expect(button.installation.command).toContain('@lithium/ui')
    expect(button.source).toBeUndefined()
    expect(button.sourceAvailable).toBe(true)
  })

  it('includes source on request', async () => {
    const { text } = await call('get_component', { id: 'button', includeSource: true })
    expect(JSON.parse(text).source.code).toContain('export const Button')
  })

  it('suggests matches for an unknown id', async () => {
    const { result, text } = await call('get_component', { id: 'date-input' })
    expect(result.isError).toBe(true)
    expect(JSON.parse(text).suggestions).toContain('date-picker')
  })

  it('lists by category', async () => {
    const { text } = await call('list_components', { category: 'Forms' })
    const body = JSON.parse(text)
    expect(body.count).toBeGreaterThan(3)
    expect(body.categories).toContain('Navigation')
  })

  it('returns token groups as JSON and CSS', async () => {
    const json = JSON.parse((await call('get_tokens', { group: 'color.action' })).text)
    expect(json.light.primary.$value).toBe('{color.blue.600}')
    const css = (await call('get_tokens', { format: 'css', group: 'space' })).text
    expect(css).toContain('--li-space-4:')
    expect(css).not.toContain('--li-radius-md:')
  })

  it('serves guidelines and component resources', async () => {
    expect((await call('get_guidelines')).text).toContain('--li-*')
    const resource = await client.readResource({ uri: 'lithium://components/status-chip' })
    const [content] = resource.contents as Array<{ text: string }>
    expect(JSON.parse(content?.text ?? '{}').id).toBe('status-chip')
    const { resources } = await client.listResources()
    expect(resources.some((item) => item.uri === 'lithium://tokens')).toBe(true)
  })
})
