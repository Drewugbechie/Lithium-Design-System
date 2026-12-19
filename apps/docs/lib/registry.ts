import registry from '@lithium/registry/data'
import type { PublishedResource } from '@lithium/registry'

export { registry }

export const categoryOrder = [
  'Actions', 'Forms', 'Selection', 'Data display', 'Charts', 'Status and feedback', 'Loading and states', 'Navigation', 'Overlays', 'Layout',
]

export type NavItem = { href: string; label: string; planned?: boolean; keywords?: string }
export type NavGroup = { title: string; items: NavItem[] }

const byCategory = (kind: PublishedResource['kind']) => {
  const groups = new Map<string, PublishedResource[]>()
  for (const resource of registry.resources.filter((item) => item.kind === kind)) {
    groups.set(resource.category, [...(groups.get(resource.category) ?? []), resource])
  }
  return [...groups.entries()]
    .sort(([a], [b]) => (categoryOrder.indexOf(a) + 100) % 100 - (categoryOrder.indexOf(b) + 100) % 100 || a.localeCompare(b))
    .map(([category, items]) => ({ category, items: items.sort((a, b) => Number(b.implemented) - Number(a.implemented) || a.title.localeCompare(b.title)) }))
}

export const componentGroups = byCategory('component')
export const patternGroups = byCategory('pattern')

export const foundationPages = [
  { slug: 'colour', title: 'Colour' },
  { slug: 'typography', title: 'Typography' },
  { slug: 'spacing', title: 'Spacing, size and radius' },
  { slug: 'elevation', title: 'Elevation, borders and layers' },
  { slug: 'motion', title: 'Motion and states' },
  { slug: 'theming', title: 'Theming and breakpoints' },
  { slug: 'accessibility', title: 'Accessibility' },
  { slug: 'voice', title: 'Voice and formatting' },
] as const

const toItem = (resource: PublishedResource): NavItem => ({
  href: `/docs/components/${resource.id}`,
  label: resource.title,
  planned: !resource.implemented,
  keywords: [resource.id, resource.category, ...resource.discovery.keywords].join(' '),
})

export const navigation: NavGroup[] = [
  {
    title: 'Get started',
    items: [
      { href: '/docs', label: 'Introduction' },
      { href: '/docs/installation', label: 'Installation' },
      { href: '/docs/ai-agents', label: 'For AI agents' },
      { href: '/docs/mcp', label: 'MCP server' },
    ],
  },
  { title: 'Foundations', items: foundationPages.map((page) => ({ href: `/docs/foundations/${page.slug}`, label: page.title })) },
  ...componentGroups.map(({ category, items }) => ({ title: category, items: items.map(toItem) })),
  { title: 'Patterns', items: patternGroups.flatMap(({ items }) => items).sort((a, b) => a.title.localeCompare(b.title)).map(toItem) },
]

export const counts = {
  built: registry.resources.filter((item) => item.implemented).length,
  planned: registry.resources.filter((item) => !item.implemented).length,
  total: registry.resources.length,
}

const bullets = (items: string[] | undefined) => (items ?? []).map((item) => `- ${item}`).join('\n')

/** A self-contained prompt a person can paste into any coding agent. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '')

export function promptFor(resource: PublishedResource) {
  const common = [
    `Accessibility:\n${bullets(resource.accessibility.requirements)}${resource.accessibility.keyboard ? `\nKeyboard:\n${bullets(resource.accessibility.keyboard)}` : ''}`,
    `Design guidance:\n${bullets(resource.guidance.design)}`,
    `Avoid:\n${bullets(resource.guidance.commonMistakes)}`,
    `Full spec as JSON: ${siteUrl}/registry/v1/resources/${resource.id}.json`,
  ]
  if (resource.implemented && resource.contract && resource.installation) {
    const props = resource.contract.props
      .map((prop) => `- ${prop.name}${prop.required ? '' : '?'}: ${prop.type}${prop.defaultValue ? ` = ${prop.defaultValue}` : ''}${prop.description ? `. ${prop.description}` : ''}`)
      .join('\n')
    return [
      `Use the LithiumUI ${resource.title} component. ${resource.summary}`,
      `Install: ${resource.installation.command}`,
      `Import the styles once at the app root:\n${resource.installation.setup.join('\n')}`,
      `Import: ${resource.installation.importStatement}`,
      `Props${resource.contract.extends ? ` (also accepts ${resource.contract.extends})` : ''}:\n${props}`,
      ...common,
      resource.examples[0] ? `Example:\n${resource.examples[0].code}` : '',
    ].filter(Boolean).join('\n\n')
  }
  return [
    `Build a ${resource.title} for a product that uses the LithiumUI design system. ${resource.summary}`,
    'LithiumUI is not shipping this component yet, so build it in the project. Use only LithiumUI CSS variables (--li-*) for colour, type, spacing, radius, shadow and motion. Load them with @lithium/tokens/theme.css.',
    `Use it for:\n${bullets(resource.discovery.useFor)}\nDo not use it for:\n${bullets(resource.discovery.avoidFor)}`,
    `Implementation notes:\n${bullets(resource.guidance.implementation)}`,
    ...common,
  ].join('\n\n')
}
