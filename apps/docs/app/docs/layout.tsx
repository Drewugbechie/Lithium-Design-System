import { Sidebar } from '../../components/sidebar'
import { navigation } from '../../lib/registry'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs-shell">
      <aside className="docs-aside">
        <details className="docs-nav-toggle">
          <summary>Browse docs</summary>
          <Sidebar groups={navigation} />
        </details>
        <div className="docs-nav-desktop">
          <Sidebar groups={navigation} />
        </div>
      </aside>
      <main id="content" className="docs-main">{children}</main>
    </div>
  )
}
