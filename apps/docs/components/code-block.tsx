import { CopyButton } from './copy-button'

export function CodeBlock({ code, label, copyLabel }: { code: string; label?: string | undefined; copyLabel?: string | undefined }) {
  return (
    <div className="code-block">
      <div className="code-block-bar">
        <span>{label ?? 'Code'}</span>
        <CopyButton text={code} {...(copyLabel ? { label: copyLabel } : {})} />
      </div>
      <pre tabIndex={0}><code>{code.trimEnd()}</code></pre>
    </div>
  )
}
