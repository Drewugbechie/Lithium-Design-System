import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js'
import registryData from '@lithium/registry/data'
import { getResource, listResources, searchResources, type PublishedResource, type Registry } from '@lithium/registry'
import themeCss from '@lithium/tokens/theme-css'
import tokens from '@lithium/tokens/tokens.json' with { type: 'json' }
import { z } from 'zod'

export const guidelines = `# Building with LithiumUI

## Setup
- npm install @lithium/ui @lithium/tokens
- Import '@lithium/tokens/theme.css' and '@lithium/ui/styles.css' once at the app root.
- Put data-lithium-root on the element that holds the app. Set data-theme="dark" on <html> for dark mode.
- With Tailwind CSS v4, declare "@layer theme, base, lithium, components, utilities;" before importing Tailwind.

## Rules
- Use only --li-* CSS variables for colour, type, spacing, radius, shadow, motion and z-index. Never hard-code hex values or pixel spacing.
- Use semantic colour tokens (--li-color-text-*, --li-color-bg-*, --li-color-action-*, --li-color-success-*) rather than primitive scales.
- Check get_component before using a component. Follow its guidance, avoidFor and accessibility fields.
- If a component is not implemented, build it in the project to its spec using tokens, and keep its documented accessibility behaviour.
- One primary (blue) button per view. Ink buttons commit money or state.
- Rows of cards go inside a Tray. Card titles are real headings.

## Accessibility (WCAG 2.2 AA)
- Native elements before ARIA. Every input has a visible label; errors are linked with aria-describedby.
- Every status pairs colour with an icon and a word. Changes say up or down in text.
- Keep the focus ring. Esc closes overlays and focus returns to the trigger.
- Touch targets are at least 44 px. Respect prefers-reduced-motion.

## Voice and formatting
- Direct, plain and calm. Sentence case. Buttons are verbs: "Review applications".
- Dates 17 Mar 2026. Money $1,240.50. Changes are signed with one decimal: +24.1%.
- Write None or Not set for missing values, never a dash.
`

type TokenNode = { $value?: unknown; [key: string]: unknown }

function pick(node: TokenNode, path: string[]): unknown {
  return path.reduce<unknown>((current, key) => (current && typeof current === 'object' ? (current as Record<string, unknown>)[key] : undefined), node)
}

/** A compact view for lists and search results. */
export function summarize(resource: PublishedResource) {
  return {
    id: resource.id,
    title: resource.title,
    kind: resource.kind,
    category: resource.category,
    summary: resource.summary,
    implemented: resource.implemented,
    status: resource.status,
  }
}

export function getTokens(format: 'json' | 'css' = 'json', group?: string) {
  if (format === 'css') {
    if (!group) return themeCss
    const prefix = `--li-${group.replace(/\./g, '-').replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`
    return themeCss.split('\n').filter((line) => line.trim().startsWith(prefix) || /[{}]|^\s*$/.test(line) || line.startsWith('/*') || line.startsWith(':root') || line.startsWith('[data-theme')).join('\n')
  }
  if (!group) return tokens
  const path = group.split('.')
  return {
    group,
    primitive: pick(tokens.primitives as unknown as TokenNode, path) ?? null,
    light: pick(tokens.themes.light as unknown as TokenNode, path) ?? null,
    dark: pick(tokens.themes.dark as unknown as TokenNode, path) ?? null,
  }
}

const json = (value: unknown) => ({ content: [{ type: 'text' as const, text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] })

export function createServer(registry: Registry = registryData) {
  const server = new McpServer(
    { name: 'lithium', version: registry.registryVersion },
    { instructions: 'LithiumUI design system. Call get_guidelines once, search_components to find the right component for a task, then get_component for its exact props, examples and accessibility rules.' },
  )

  server.registerTool('search_components', {
    title: 'Search components',
    description: 'Find LithiumUI components and patterns by what you want to do, such as "confirm a delete" or "show payment status". Returns the best matches first.',
    inputSchema: {
      query: z.string().describe('The task or intent in plain language.'),
      implemented: z.boolean().optional().describe('true for components that ship in @lithium/ui, false for designed but unbuilt ones.'),
      limit: z.number().int().min(1).max(50).optional().describe('Maximum results. Defaults to 8.'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async ({ query, implemented, limit }) => {
    const results = searchResources(registry, query, implemented === undefined ? {} : { implemented })
      .slice(0, limit ?? 8)
      .map(({ resource, score }) => ({ ...summarize(resource), score }))
    return json({ query, results })
  })

  server.registerTool('get_component', {
    title: 'Get component',
    description: 'The full spec for one component or pattern: props, variants, install steps, example code, accessibility, design guidance, related components and, when built, the full source.',
    inputSchema: {
      id: z.string().describe('Component ID, such as "button" or "status-chip".'),
      includeSource: z.boolean().optional().describe('Include the full component source. Defaults to false to save context.'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async ({ id, includeSource }) => {
    const resource = getResource(registry, id)
    if (!resource) {
      const suggestions = searchResources(registry, id.replace(/-/g, ' ')).slice(0, 5).map(({ resource: match }) => match.id)
      return { ...json({ error: `No component with id "${id}".`, suggestions }), isError: true }
    }
    const rest: Partial<PublishedResource> = { ...resource }
    delete rest.searchText
    delete rest.source
    return json(includeSource ? { ...rest, source: resource.source } : { ...rest, sourceAvailable: Boolean(resource.source) })
  })

  server.registerTool('list_components', {
    title: 'List components',
    description: 'Everything in the LithiumUI registry, optionally filtered by category, kind or implementation status.',
    inputSchema: {
      category: z.string().optional().describe('For example "Forms", "Navigation" or "Status and feedback".'),
      kind: z.enum(['component', 'pattern', 'template']).optional(),
      implemented: z.boolean().optional(),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async ({ category, kind, implemented }) => {
    const filters = { ...(category ? { category } : {}), ...(kind ? { kind } : {}), ...(implemented === undefined ? {} : { implemented }) }
    const items = listResources(registry, filters).map(summarize)
    const categories = [...new Set(registry.resources.map((resource) => resource.category))].sort()
    return json({ count: items.length, categories, items })
  })

  server.registerTool('get_tokens', {
    title: 'Get design tokens',
    description: 'LithiumUI design tokens as JSON (primitives plus light and dark themes) or as CSS variables. Narrow with a group such as "color", "color.action", "space", "radius", "shadow" or "motion".',
    inputSchema: {
      format: z.enum(['json', 'css']).optional().describe('Defaults to json.'),
      group: z.string().optional().describe('Dot path into the tokens, such as "space" or "color.bg".'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async ({ format, group }) => json(getTokens(format ?? 'json', group)))

  server.registerTool('get_guidelines', {
    title: 'Get guidelines',
    description: 'How to build with LithiumUI: setup, token rules, accessibility, voice and formatting. Read once before writing UI.',
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async () => json(guidelines))

  server.registerResource('component', new ResourceTemplate('lithium://components/{id}', {
    list: async () => ({
      resources: registry.resources.map((resource) => ({ uri: `lithium://components/${resource.id}`, name: resource.title, description: resource.summary, mimeType: 'application/json' })),
    }),
  }), { title: 'LithiumUI component', mimeType: 'application/json' }, async (uri, { id }) => {
    const resource = getResource(registry, String(id))
    if (!resource) throw new Error(`No component with id "${String(id)}".`)
    return { contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(resource, null, 2) }] }
  })

  server.registerResource('tokens', 'lithium://tokens', { title: 'LithiumUI design tokens', mimeType: 'application/json' }, async (uri) => ({
    contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(tokens, null, 2) }],
  }))

  server.registerResource('guidelines', 'lithium://guidelines', { title: 'LithiumUI guidelines', mimeType: 'text/markdown' }, async (uri) => ({
    contents: [{ uri: uri.href, mimeType: 'text/markdown', text: guidelines }],
  }))

  return server
}
