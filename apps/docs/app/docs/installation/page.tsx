import { CodeBlock } from '../../../components/code-block'
import { PageHeader, Section } from '../../../components/page-header'

export const metadata = { title: 'Installation' }

export default function Installation() {
  return (
    <article className="prose">
      <PageHeader overline="Get started" title="Installation">
        <p>LithiumUI needs React 19. Styles are plain CSS that read design tokens, so it works with any bundler and with or without Tailwind.</p>
      </PageHeader>
      <Section id="install" title="1. Add the packages">
        <CodeBlock label="Terminal" code="npm install @lithium/ui @lithium/tokens" />
        <p className="muted">The packages are not on npm yet. Until they are, clone the repository and use the workspaces, or copy a component's source from its page.</p>
      </Section>
      <Section id="styles" title="2. Load tokens and styles once">
        <p>Import both stylesheets at the root of your app, then add <code>data-lithium-root</code> to the element that holds your app. It sets the font, colours and focus ring.</p>
        <CodeBlock label="app/layout.tsx" code={`import '@lithium/tokens/theme.css'
import '@lithium/ui/styles.css'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body data-lithium-root>{children}</body>
    </html>
  )
}`} />
      </Section>
      <Section id="tailwind" title="Using Tailwind CSS v4">
        <p>LithiumUI styles live in a <code>lithium</code> cascade layer. Declare the layer order before anything else so Tailwind's reset does not override component styles.</p>
        <CodeBlock label="app/globals.css" code={`@layer theme, base, lithium, components, utilities;
@import "tailwindcss";`} />
      </Section>
      <Section id="use" title="3. Use a component">
        <CodeBlock label="page.tsx" code={`import { Button, StatusChip } from '@lithium/ui'

export default function Page() {
  return (
    <>
      <StatusChip status="success">Paid</StatusChip>
      <Button variant="primary">New campaign</Button>
    </>
  )
}`} />
      </Section>
      <Section id="dark" title="Dark mode">
        <p>Set <code>data-theme=&quot;dark&quot;</code> on the <code>html</code> element. Only token values change, so every component follows.</p>
        <CodeBlock label="theme.ts" code={`document.documentElement.dataset.theme = 'dark'`} />
      </Section>
      <Section id="tokens-only" title="Tokens without React">
        <p>Using another framework? Load the CSS variables and style your own markup with them.</p>
        <CodeBlock label="styles.css" code={`@import '@lithium/tokens/theme.css';

.my-card {
  background: var(--li-color-bg-surface);
  border: var(--li-border-width-hairline) solid var(--li-color-border-default);
  border-radius: var(--li-radius-xl);
  padding: var(--li-space-4);
}`} />
        <p>You can also fetch them directly: <a href="/tokens/theme.css">/tokens/theme.css</a> and <a href="/tokens/tokens.json">/tokens/tokens.json</a>.</p>
      </Section>
    </article>
  )
}
