import { counts, promptFor, registry, siteUrl } from '../../lib/registry'

export const dynamic = 'force-static'

export function GET() {
  const sections = registry.resources.map((resource) => [
    `## ${resource.title} (${resource.id})`,
    `Kind: ${resource.kind}. Category: ${resource.category}. Status: ${resource.implemented ? `built, ${resource.status}` : 'designed, not built yet'}.`,
    '',
    promptFor(resource),
  ].join('\n'))
  const body = [
    '# LithiumUI, full reference',
    '',
    `${counts.built} built components and ${counts.planned} designed components and patterns. Source of truth: ${siteUrl}/registry/v1/index.json`,
    '',
    ...sections,
  ].join('\n\n')
  return new Response(`${body}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
