import Link from 'next/link'
import { PageHeader } from '../../../components/page-header'
import { componentGroups, counts, patternGroups } from '../../../lib/registry'

export const metadata = { title: 'Components' }

export default function Components() {
  const groups = [...componentGroups, { category: 'Patterns', items: patternGroups.flatMap((group) => group.items) }]
  return (
    <article>
      <PageHeader overline="Components" title="All components">
        <p>{counts.built} components ship today. {counts.planned} more are designed and specified: open one to copy a build prompt for your agent.</p>
      </PageHeader>
      {groups.map(({ category, items }) => (
        <section className="catalog-group" key={category} aria-labelledby={`cat-${category.replace(/\W+/g, '-')}`}>
          <h2 id={`cat-${category.replace(/\W+/g, '-')}`}>{category}</h2>
          <ul className="component-grid">
            {items.map((item) => (
              <li key={item.id}>
                <Link href={`/docs/components/${item.id}`} className="component-tile" data-planned={!item.implemented || undefined}>
                  <span className="component-tile-title">
                    {item.title}
                    {item.implemented ? null : <span className="sidebar-tag">Planned</span>}
                  </span>
                  <span className="component-tile-summary">{item.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  )
}
