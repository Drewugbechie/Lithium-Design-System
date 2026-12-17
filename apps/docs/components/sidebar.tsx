'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMemo, useState } from 'react'
import type { NavGroup } from '../lib/registry'

export function Sidebar({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname()
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
    if (terms.length === 0) return groups
    return groups
      .map((group) => ({ ...group, items: group.items.filter((item) => terms.every((term) => `${item.label} ${item.keywords ?? ''} ${group.title}`.toLowerCase().includes(term))) }))
      .filter((group) => group.items.length > 0)
  }, [groups, query])

  return (
    <nav aria-label="Documentation" className="sidebar">
      <label className="sidebar-search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        <span className="li-visually-hidden">Filter navigation</span>
        <input type="search" placeholder="Search docs" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      {filtered.length === 0 ? <p className="sidebar-empty">No pages match “{query}”.</p> : null}
      {filtered.map((group) => (
        <div className="sidebar-group" key={group.title}>
          <p className="sidebar-heading">{group.title}</p>
          <ul>
            {group.items.map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href}>
                  <Link href={item.href} className="sidebar-link" aria-current={active ? 'page' : undefined}>
                    <span>{item.label}</span>
                    {item.planned ? <span className="sidebar-tag">Planned</span> : null}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
