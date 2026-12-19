import Link from 'next/link'
import { Alert } from '@lithium/ui'
import { PageHeader, Section } from '../../components/page-header'
import { counts } from '../../lib/registry'

export const metadata = { title: 'Introduction' }

export default function DocsHome() {
  return (
    <article className="prose">
      <PageHeader overline="Get started" title="Introduction">
        <p>LithiumUI is a design system built for two kinds of users: people building products, and the AI agents that write code alongside them. Everything you see on this site is generated from the same three sources, so the docs, the JSON registry and the MCP server never disagree.</p>
      </PageHeader>

      <Alert tone="info" title={`${counts.built} components are built, ${counts.planned} more are designed`}>
        Built components ship in <code>@lithium/ui</code>. Planned components have a full spec and a ready-to-paste build prompt, so an agent can build them in your project today.
      </Alert>

      <Section id="sources" title="Three sources, one answer">
        <ul>
          <li><strong>Tokens</strong> own every value: colour, type, spacing, radius, shadow, motion. They compile to CSS variables named <code>--li-*</code>, JSON and Figma variables.</li>
          <li><strong>Components</strong> own behaviour and props. Prop tables are extracted from the TypeScript source, never typed by hand.</li>
          <li><strong>The registry</strong> owns meaning: when to use a component, what to avoid, accessibility rules and how pieces fit together.</li>
        </ul>
      </Section>

      <Section id="paths" title="Pick your path">
        <div className="link-cards">
          <Link href="/docs/installation" className="link-card"><strong>Install the packages</strong><span>React components and tokens in a few lines.</span></Link>
          <Link href="/docs/components" className="link-card"><strong>Browse components</strong><span>Live previews, props, copyable code and source.</span></Link>
          <Link href="/docs/ai-agents" className="link-card"><strong>Point an agent at it</strong><span>llms.txt, registry JSON and intent search.</span></Link>
          <Link href="/docs/mcp" className="link-card"><strong>Connect over MCP</strong><span>Let Claude, Cursor or any MCP client query the system.</span></Link>
        </div>
      </Section>

      <Section id="principles" title="Principles">
        <ul>
          <li><strong>Calm by default.</strong> Neutral surfaces and one confident blue. Data carries the colour, chrome stays quiet.</li>
          <li><strong>Accessible as built.</strong> Native elements first, WCAG 2.2 AA contrast checked in tests, keyboard support in every interactive part.</li>
          <li><strong>One fact, one owner.</strong> Nothing is described twice, so nothing drifts.</li>
        </ul>
      </Section>
    </article>
  )
}
