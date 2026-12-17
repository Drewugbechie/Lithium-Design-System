import { counts, registry, siteUrl } from '../../lib/registry'

export const dynamic = 'force-static'

export function GET() {
  const built = registry.resources.filter((item) => item.implemented)
  const planned = registry.resources.filter((item) => !item.implemented)
  const line = (item: (typeof registry.resources)[number]) => `- [${item.title}](${siteUrl}/registry/v1/resources/${item.id}.json): ${item.summary}`
  const body = [
    '# LithiumUI',
    '',
    '> A React design system for people and AI agents. Token-driven styles, a machine-readable registry and an MCP server.',
    '',
    `Registry version ${registry.registryVersion}. ${counts.built} components built, ${counts.planned} designed and specified.`,
    '',
    '## Start here',
    `- Install: npm install @lithium/ui @lithium/tokens, then import '@lithium/tokens/theme.css' and '@lithium/ui/styles.css' once at the app root.`,
    `- Everything in one file: ${siteUrl}/llms-full.txt`,
    `- Full registry JSON: ${siteUrl}/registry/v1/index.json`,
    `- Search by intent: ${siteUrl}/api/search?q=<what you need>`,
    `- Tokens: ${siteUrl}/tokens/tokens.json and ${siteUrl}/tokens/theme.css`,
    `- MCP server: ${siteUrl}/docs/mcp`,
    '',
    '## Rules',
    '- Use only --li-* CSS variables for colour, type, spacing, radius, shadow and motion.',
    '- Prefer native elements. Every status pairs colour with an icon and a word.',
    '- Read a component spec before using it. Follow its guidance and accessibility fields.',
    '',
    '## Built components (in @lithium/ui)',
    ...built.map(line),
    '',
    '## Designed, not built yet (build them with tokens, following the spec)',
    ...planned.map(line),
  ].join('\n')
  return new Response(`${body}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
