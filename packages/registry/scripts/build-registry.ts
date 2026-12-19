import { access, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { authoredResourceSchema, type AuthoredResource, type PublishedResource, type Registry } from '../src/schema.js'
import { extractContract } from './extract-contract.js'

const packageRoot = new URL('../', import.meta.url)
const resourcesDirectory = new URL('src/resources/', packageRoot)
const outputDirectory = new URL('dist/registry/v1/', packageRoot)
const uiRoot = new URL('../ui/', packageRoot)
const exists = (url: URL) => access(url).then(() => true, () => false)

const filenames = (await readdir(resourcesDirectory))
  .filter((filename) => filename.endsWith('.json'))
  .sort((left, right) => left.localeCompare(right))

const authored = await Promise.all(filenames.map(async (filename) => {
  const input = JSON.parse(await readFile(new URL(filename, resourcesDirectory), 'utf8')) as unknown
  return authoredResourceSchema.parse(input)
}))

const ids = new Set<string>()
for (const resource of authored) {
  if (ids.has(resource.id)) throw new Error(`Duplicate resource ID: ${resource.id}`)
  ids.add(resource.id)
  if (filenameFor(resource.id) !== filenames[authored.indexOf(resource)]) {
    throw new Error(`Resource ${resource.id} must be stored in ${filenameFor(resource.id)}`)
  }
}

const targets = authored.flatMap((resource) => [
  ...resource.relations.map(({ target }) => ({ owner: resource.id, target })),
  ...(resource.composition.accepts ?? []).map((target) => ({ owner: resource.id, target })),
  ...(resource.composition.requires ?? []).map((target) => ({ owner: resource.id, target })),
  ...(resource.composition.slots ?? []).flatMap((slot) => slot.accepts.map((target) => ({ owner: resource.id, target }))),
])
for (const { owner, target } of targets) {
  if (!ids.has(target)) throw new Error(`${owner} references unknown resource ${target}`)
}

const componentFiles = (await readdir(new URL('src/components/', uiRoot))).filter((filename) => filename.endsWith('.tsx'))
for (const filename of componentFiles) {
  const id = filename.replace(/\.tsx$/, '')
  if (!ids.has(id)) throw new Error(`packages/ui/src/components/${filename} has no registry manifest at src/resources/${id}.json`)
}

async function publish(resource: AuthoredResource): Promise<PublishedResource> {
  const sourcePath = `packages/ui/src/components/${resource.id}.tsx`
  const sourceUrl = new URL(`src/components/${resource.id}.tsx`, uiRoot)
  const implemented = resource.kind === 'component' && await exists(sourceUrl)

  const examples = await Promise.all(resource.exampleIds.map(async (exampleId) => {
    const path = `packages/ui/examples/${resource.id}/${exampleId}.tsx`
    const url = new URL(`examples/${resource.id}/${exampleId}.tsx`, uiRoot)
    if (!await exists(url)) throw new Error(`${resource.id} lists example ${exampleId}, but ${path} does not exist`)
    const code = await readFile(url, 'utf8')
    const title = /\/\*\*\s*(.+?)\s*\*\//.exec(code)?.[1] ?? exampleId
    return { id: exampleId, title, sourcePath: path, code: code.replace(/\/\*\*.*?\*\/\n/, '') }
  }))

  if (!implemented) {
    if (resource.exampleIds.length > 0) throw new Error(`${resource.id} has examples but no implementation`)
    if (resource.status !== 'experimental') throw new Error(`${resource.id} is not implemented, so its status must be experimental`)
    return { ...resource, registryVersion: '1.0.0', implemented, examples, searchText: searchText(resource) }
  }
  if (examples.length === 0) throw new Error(`${resource.id} is implemented and needs at least one example`)

  const code = await readFile(sourceUrl, 'utf8')
  const contract = extractContract(resource.id, code, sourcePath)
  return {
    ...resource,
    registryVersion: '1.0.0',
    implemented,
    contract,
    installation: {
      packageName: contract.packageName,
      command: 'npm install @lithium/ui @lithium/tokens',
      importStatement: contract.importStatement,
      setup: ["import '@lithium/tokens/theme.css'", "import '@lithium/ui/styles.css'"],
    },
    source: { path: sourcePath, code },
    examples,
    searchText: searchText(resource),
  }
}

const resources: PublishedResource[] = await Promise.all(authored.map(publish))

function searchText(resource: AuthoredResource) {
  return [
    resource.id,
    resource.title,
    resource.category,
    resource.summary,
    ...resource.discovery.intents,
    ...resource.discovery.useFor,
    ...resource.discovery.avoidFor,
    ...resource.discovery.keywords,
  ].join(' ')
}

const registry: Registry = { schemaVersion: 1, registryVersion: '1.0.0', resources }
const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`
const registryJson = JSON.stringify(registry, null, 2)

await mkdir(new URL('resources/', outputDirectory), { recursive: true })
await Promise.all([
  writeFile(new URL('index.json', outputDirectory), `${registryJson}\n`),
  writeFile(new URL('data.js', outputDirectory), `/* Generated. Do not edit. */\nexport default ${registryJson}\n`),
  writeFile(new URL('data.d.ts', outputDirectory), "import type { Registry } from '../../lib/index.js'\ndeclare const registry: Registry\nexport default registry\n"),
  writeFile(new URL('search-index.json', outputDirectory), json(resources.map(({ id, kind, title, category, summary, status, access, searchText }) => ({ id, kind, title, category, summary, status, access, searchText })))),
  writeFile(new URL('public-projection.json', outputDirectory), json(registry)),
  ...resources.map((resource) => writeFile(new URL(`resources/${resource.id}.json`, outputDirectory), json(resource))),
])

function filenameFor(id: string) {
  return `${id}.json`
}
