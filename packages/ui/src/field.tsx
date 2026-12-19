import type { ReactNode } from 'react'

/** Shared ids and wiring for labelled form controls. */
export function describedBy(...ids: Array<string | false | undefined>) {
  const value = ids.filter(Boolean).join(' ')
  return value || undefined
}

export function FieldText({ id, error, description }: { id: string; error?: ReactNode; description?: ReactNode }) {
  if (error) return <p id={`${id}-error`} className="li-field-error">{error}</p>
  if (description) return <p id={`${id}-description`} className="li-field-description">{description}</p>
  return null
}
