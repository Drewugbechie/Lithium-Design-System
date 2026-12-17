import { CodeBlock } from '../../../components/code-block'
import { PageHeader, Section } from '../../../components/page-header'
import { siteUrl } from '../../../lib/registry'

export const metadata = { title: 'For AI agents' }

const endpoints = [
  ['/llms.txt', 'Where to start. Lists every component with a one-line summary and links.'],
  ['/llms-full.txt', 'Everything in one text file: install steps, props, guidance and accessibility for every component.'],
  ['/registry/v1/index.json', 'The full registry: every component, its contract, examples and source.'],
  ['/registry/v1/resources/<id>.json', 'One component, exactly. For example /registry/v1/resources/button.json.'],
  ['/api/search?q=<intent>', 'Search by what you want to do, such as "confirm a delete" or "show payment status".'],
  ['/tokens/tokens.json', 'All design tokens with light and dark themes.'],
  ['/tokens/theme.css', 'The same tokens as CSS variables.'],
]

export default function AiAgents() {
  return (
    <article className="prose">
      <PageHeader overline="Get started" title="For AI agents">
        <p>LithiumUI is written to be read by machines as well as people. An agent can find the right component from a plain-language task, read its exact props, and copy tested example code.</p>
      </PageHeader>
      <Section id="endpoints" title="Endpoints">
        <table className="doc-table">
          <thead><tr><th scope="col" style={{ width: '38%' }}>Path</th><th scope="col" style={{ width: '62%' }}>What it returns</th></tr></thead>
          <tbody>
            {endpoints.map(([path, body]) => (
              <tr key={path}><td><code>{path}</code></td><td>{body}</td></tr>
            ))}
          </tbody>
        </table>
      </Section>
      <Section id="copy-prompt" title="Copy prompt">
        <p>Every component page has a <strong>Copy prompt</strong> button. It copies a self-contained brief with install steps, props, accessibility rules and an example. Paste it into any coding agent. Planned components copy a build brief instead, so the agent can build them to spec in your project.</p>
      </Section>
      <Section id="instructions" title="Add LithiumUI to your agent's instructions">
        <p>Drop this into <code>CLAUDE.md</code>, <code>AGENTS.md</code> or your editor's rules file.</p>
        <CodeBlock label="CLAUDE.md" code={`## UI
Use the LithiumUI design system for all interface work.
- Before building UI, read ${siteUrl}/llms.txt.
- Find components by intent: ${siteUrl}/api/search?q=<what you need>
- Read the exact spec before using a component: ${siteUrl}/registry/v1/resources/<id>.json
- If a component is not implemented yet, build it in the project using only --li-* CSS variables and follow its guidance and accessibility fields.
- Never hard-code colours, spacing or radii. Use the tokens.`} />
      </Section>
      <Section id="search" title="Search by intent">
        <CodeBlock label="Terminal" code={`curl "${siteUrl}/api/search?q=confirm%20a%20delete"`} />
        <p className="muted">Results are ranked by ID, title, intents, use cases and keywords. The same function powers the MCP server.</p>
      </Section>
    </article>
  )
}
