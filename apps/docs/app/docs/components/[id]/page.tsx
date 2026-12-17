import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Alert, StatusChip, Tab, TabList, TabPanel, Tabs } from '@lithium/ui'
import { examples } from '@lithium/ui/examples'
import { CodeBlock } from '../../../../components/code-block'
import { CopyButton } from '../../../../components/copy-button'
import { Inline } from '../../../../components/inline'
import { Section } from '../../../../components/page-header'
import { promptFor, registry, siteUrl } from '../../../../lib/registry'

export function generateStaticParams() {
  return registry.resources.map((resource) => ({ id: resource.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const resource = registry.resources.find((item) => item.id === id)
  return resource ? { title: resource.title, description: resource.summary } : {}
}

const List = ({ items }: { items: string[] | undefined }) => items?.length ? <ul>{items.map((item) => <li key={item}><Inline text={item} /></li>)}</ul> : null

export default async function ComponentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const resource = registry.resources.find((item) => item.id === id)
  if (!resource) notFound()
  const contract = resource.contract
  const related = resource.relations
    .map((relation) => ({ ...relation, target: registry.resources.find((item) => item.id === relation.target) }))
    .filter((relation) => relation.target)

  return (
    <article className="component-page">
      <header className="page-header">
        <p className="eyebrow">{resource.kind === 'pattern' ? 'Pattern' : resource.category}</p>
        <div className="title-row">
          <h1>{resource.title}</h1>
          {resource.implemented
            ? <StatusChip status="info" appearance="soft" size="sm">Beta</StatusChip>
            : <StatusChip status="unknown" appearance="soft" size="sm">Planned</StatusChip>}
        </div>
        <div className="page-lede"><p>{resource.summary}</p></div>
        <div className="page-actions">
          <CopyButton className="copy-primary" text={promptFor(resource)} label={resource.implemented ? 'Copy prompt' : 'Copy build prompt'} />
          {installImport(resource.installation?.importStatement)}
          <a className="li-button" data-variant="ghost" data-size="sm" href={`/registry/v1/resources/${resource.id}.json`}>View JSON</a>
        </div>
      </header>

      {!resource.implemented ? (
        <Alert tone="warning" title="Designed, not built yet">
          This {resource.kind} is specified in the LithiumUI design and registry but is not in <code>@lithium/ui</code> yet. Copy the build prompt and your agent can build it to spec with LithiumUI tokens.
        </Alert>
      ) : null}

      {resource.examples.length > 0 ? (
        <Section id="examples" title="Examples">
          {resource.examples.map((example) => {
            const Example = examples[example.id]
            return (
              <div className="example" key={example.id}>
                <h3>{example.title}</h3>
                <Tabs defaultValue="preview">
                  <TabList aria-label={`${example.title} example`}>
                    <Tab value="preview">Preview</Tab>
                    <Tab value="code">Code</Tab>
                  </TabList>
                  <TabPanel value="preview" className="example-preview">{Example ? <Example /> : null}</TabPanel>
                  <TabPanel value="code"><CodeBlock label={example.sourcePath.split('/').pop()} code={example.code} /></TabPanel>
                </Tabs>
              </div>
            )
          })}
        </Section>
      ) : null}

      {resource.installation ? (
        <Section id="installation" title="Installation">
          <CodeBlock label="Terminal" code={resource.installation.command} />
          <CodeBlock label="Once, at your app root" code={resource.installation.setup.join('\n')} />
          <CodeBlock label="Import" code={resource.installation.importStatement} />
          {contract?.clientComponent ? <p className="muted">This is a client component (it uses state). In the Next.js App Router you can still render it from server components.</p> : null}
        </Section>
      ) : null}

      {contract ? (
        <Section id="api" title="API">
          {contract.description ? <p><Inline text={contract.description} /></p> : null}
          <div className="table-scroll">
            <table className="doc-table props-table">
              <thead><tr><th scope="col" style={{ width: '18%' }}>Prop</th><th scope="col" style={{ width: '27%' }}>Type</th><th scope="col" style={{ width: '13%' }}>Default</th><th scope="col" style={{ width: '42%' }}>Description</th></tr></thead>
              <tbody>
                {contract.props.map((prop) => (
                  <tr key={prop.name}>
                    <td><code>{prop.name}</code>{prop.required ? <span className="required-mark"> required</span> : null}</td>
                    <td><code className="type">{prop.type}</code></td>
                    <td>{prop.defaultValue ? <code>{prop.defaultValue}</code> : <span className="muted">None</span>}</td>
                    <td>{prop.description ? <Inline text={prop.description} /> : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {contract.extends ? <p className="muted">Also accepts every attribute of <code>{contract.extends}</code>.</p> : null}
          {contract.parts.length > 0 ? <p className="muted">Parts exported with it: {contract.parts.map((part, index) => <span key={part}>{index ? ', ' : ''}<code>{part}</code></span>)}.</p> : null}
        </Section>
      ) : null}

      <Section id="usage" title="Usage">
        <div className="usage-grid">
          <div className="usage-card" data-tone="do"><h3>Use it for</h3><List items={resource.discovery.useFor} /></div>
          <div className="usage-card" data-tone="dont"><h3>Not for</h3><List items={resource.discovery.avoidFor} /></div>
        </div>
        <h3>Design</h3>
        <List items={resource.guidance.design} />
        <h3>Implementation</h3>
        <List items={resource.guidance.implementation} />
        <h3>Common mistakes</h3>
        <List items={resource.guidance.commonMistakes} />
      </Section>

      <Section id="accessibility" title="Accessibility">
        <List items={resource.accessibility.requirements} />
        {resource.accessibility.keyboard ? (<><h3>Keyboard</h3><List items={resource.accessibility.keyboard} /></>) : null}
        {resource.accessibility.dynamicContent ? (<><h3>Dynamic content</h3><List items={resource.accessibility.dynamicContent} /></>) : null}
      </Section>

      {related.length > 0 ? (
        <Section id="related" title="Related">
          <ul className="related-list">
            {related.map((relation) => (
              <li key={`${relation.type}-${relation.target?.id}`}>
                <span className="muted">{relation.type[0]?.toUpperCase()}{relation.type.slice(1).replace(/-/g, ' ')}</span>
                <Link href={`/docs/components/${relation.target?.id}`}>{relation.target?.title}</Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {resource.source ? (
        <Section id="source" title="Source">
          <p className="muted">Prefer to own the code? Copy this file into your project along with <code>@lithium/ui/styles.css</code>.</p>
          <details className="source-details">
            <summary>Show {resource.source.path}</summary>
            <CodeBlock label={resource.source.path} code={resource.source.code} copyLabel="Copy source" />
          </details>
        </Section>
      ) : null}

      <Section id="agents" title="For agents">
        <CodeBlock label="Registry" code={`${siteUrl}/registry/v1/resources/${resource.id}.json`} />
        <CodeBlock label="MCP" code={`get_component({ "id": "${resource.id}" })`} />
      </Section>
    </article>
  )
}

function installImport(statement: string | undefined) {
  return statement ? <CopyButton text={statement} label="Copy import" /> : null
}
