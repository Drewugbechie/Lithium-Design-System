import Link from 'next/link'
import { Button, Card, CardBody, CardHeader, Delta, IconTile, StatusChip, Tray } from '@lithium/ui'
import { counts, registry } from '../lib/registry'
import { tokenCount } from '../lib/tokens'
import { CodeBlock } from '../components/code-block'

const audiences = [
  {
    title: 'For product teams',
    body: 'Browse every component with live previews, props and accessibility notes. Copy the code or the full source.',
    href: '/docs/components',
    cta: 'Browse components',
  },
  {
    title: 'For AI agents',
    body: 'Start at /llms.txt. Read exact specs from the JSON registry, search by intent, or connect over MCP.',
    href: '/docs/ai-agents',
    cta: 'Agent guide',
  },
  {
    title: 'For designers',
    body: 'Colour, type, spacing, motion and accessibility rules, with every value exported for Figma variables.',
    href: '/docs/foundations/colour',
    cta: 'See foundations',
  },
]

export default function Home() {
  const featured = registry.resources.filter((item) => item.implemented).slice(0, 8)
  return (
    <main id="content" className="home">
      <section className="home-hero">
        <p className="eyebrow">Design system · v0.1</p>
        <h1>Calm components for people and the agents that build with them.</h1>
        <p className="lede">LithiumUI is a React design system with token-driven styles, a machine-readable registry and an MCP server. Use it by hand, or let your coding agent pull exactly what it needs.</p>
        <div className="home-actions">
          <Link className="li-button" data-variant="primary" data-size="lg" href="/docs">Get started</Link>
          <Link className="li-button" data-variant="secondary" data-size="lg" href="/docs/ai-agents">Connect an agent</Link>
        </div>
      </section>

      <Tray columns={4} className="home-stats" role="group" aria-label="What is inside">
        {[
          ['Components built', counts.built],
          ['Designed, coming next', counts.planned],
          ['Design tokens', tokenCount],
          ['Themes', 2],
        ].map(([label, value]) => (
          <Card key={String(label)}>
            <CardBody>
              <div className="stat-value">{value}</div>
              <div className="stat-label">{label}</div>
            </CardBody>
          </Card>
        ))}
      </Tray>

      <section className="home-grid" aria-label="Ways to use LithiumUI">
        {audiences.map((audience) => (
          <Card key={audience.title} radius="lg">
            <CardBody className="audience-card">
              <h2>{audience.title}</h2>
              <p>{audience.body}</p>
              <Link href={audience.href} className="text-link">{audience.cta} →</Link>
            </CardBody>
          </Card>
        ))}
      </section>

      <section className="home-split">
        <div>
          <p className="eyebrow">Install</p>
          <h2>Two packages, two stylesheets.</h2>
          <p className="muted">Tokens hold every value as a CSS variable. Components read only those variables, so a theme change is one edit.</p>
          <CodeBlock label="Terminal" code="npm install @lithium/ui @lithium/tokens" />
          <CodeBlock label="app/layout.tsx" code={"import '@lithium/tokens/theme.css'\nimport '@lithium/ui/styles.css'"} />
        </div>
        <Card radius="lg" className="home-preview" aria-label="Component preview">
          <CardHeader icon={<IconTile tone="blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="7" width="16" height="13" rx="2.5" /><path d="M9 7V5.5a3 3 0 0 1 6 0V7" /></svg></IconTile>} title="Available to spend" level={2} />
          <CardBody className="home-preview-body">
            <div className="stat-value">$14.00</div>
            <Delta value={24.1} unit="%" comparison="vs last month" />
            <div className="chip-row">
              <StatusChip status="success" size="sm">Paid</StatusChip>
              <StatusChip status="warning" size="sm">Budget low</StatusChip>
              <StatusChip status="info" appearance="soft" size="sm">Connected</StatusChip>
            </div>
            <Button variant="ink">Add funds</Button>
          </CardBody>
        </Card>
      </section>

      <section className="home-components">
        <div className="section-head">
          <h2>Built and ready</h2>
          <Link href="/docs/components" className="text-link">All {counts.total} components →</Link>
        </div>
        <ul className="component-grid">
          {featured.map((item) => (
            <li key={item.id}>
              <Link href={`/docs/components/${item.id}`} className="component-tile">
                <span className="component-tile-title">{item.title}</span>
                <span className="component-tile-summary">{item.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
