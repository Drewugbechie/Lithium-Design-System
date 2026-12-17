import registry from '@lithium/registry/data'
import { searchResources } from '@lithium/registry'

export function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const query = params.get('q') ?? ''
  const implemented = params.get('implemented')
  const filters = implemented === null ? {} : { implemented: implemented === 'true' }
  const results = searchResources(registry, query, filters).map(({ resource, score }) => ({
    id: resource.id,
    title: resource.title,
    kind: resource.kind,
    category: resource.category,
    summary: resource.summary,
    implemented: resource.implemented,
    score,
    url: `/registry/v1/resources/${resource.id}.json`,
  }))
  return Response.json({ schemaVersion: 1, query, results })
}
