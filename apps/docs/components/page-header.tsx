import type { ReactNode } from 'react'

export function PageHeader({ overline, title, children, actions }: { overline?: string; title: string; children?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="page-header">
      {overline ? <p className="eyebrow">{overline}</p> : null}
      <h1>{title}</h1>
      {children ? <div className="page-lede">{children}</div> : null}
      {actions ? <div className="page-actions">{actions}</div> : null}
    </header>
  )
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section className="doc-section" {...(id ? { id, 'aria-labelledby': `${id}-title` } : {})}>
      <h2 {...(id ? { id: `${id}-title` } : {})}>{title}</h2>
      {children}
    </section>
  )
}
