import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/">
        <span className="wordmark-mark" aria-hidden="true">Li</span>
        LithiumUI
      </Link>
      <nav aria-label="Primary" className="site-nav">
        <Link href="/docs">Docs</Link>
        <Link href="/docs/components">Components</Link>
        <Link href="/docs/foundations/colour">Foundations</Link>
        <Link href="/docs/ai-agents">For agents</Link>
        <a href="https://github.com/Drewugbechie/Lithium-Design-System">GitHub</a>
      </nav>
      <ThemeToggle />
    </header>
  )
}
