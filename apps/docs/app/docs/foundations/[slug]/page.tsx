import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { CopyButton } from '../../../../components/copy-button'
import { PageHeader, Section } from '../../../../components/page-header'
import { foundationPages } from '../../../../lib/registry'
import { darkTokens, display, group, lightTokens, resolveAlias, type FlatToken } from '../../../../lib/tokens'

export function generateStaticParams() {
  return foundationPages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = foundationPages.find((item) => item.slug === slug)
  return page ? { title: page.title } : {}
}

function TokenTable({ tokens, preview }: { tokens: FlatToken[]; preview?: (token: FlatToken) => ReactNode }) {
  return (
    <div className="table-scroll">
      <table className="doc-table token-table">
        <thead>
          <tr>
            <th scope="col" style={{ width: '34%' }}>Variable</th>
            <th scope="col" style={{ width: '24%' }}>Value</th>
            <th scope="col" style={{ width: '42%' }}>{preview ? 'Example' : 'Token path'}</th>
          </tr>
        </thead>
        <tbody>
          {tokens.map((token) => (
            <tr key={token.path}>
              <td><code>{token.cssVar}</code> <CopyButton text={`var(${token.cssVar})`} label="Copy" className="copy-inline" /></td>
              <td><code>{display(token.value)}</code></td>
              <td>{preview ? preview(token) : <code className="muted">{token.path}</code>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const scales = ['blue', 'neutral', 'green', 'red', 'orange']

function Colour() {
  const semanticGroups = [...new Set(lightTokens.map((token) => token.path.split('.')[1] ?? ''))]
  return (
    <>
      <Section id="palettes" title="Primitive palettes">
        <p>Ten steps per hue. Build with semantic tokens, not these, so a theme change is one edit.</p>
        {scales.map((scale) => (
          <div className="palette-row" key={scale}>
            <span className="palette-name">{scale}</span>
            <div className="palette-swatches">
              {group(`color.${scale}`).filter((token) => ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'].includes(token.path.split('.').pop() ?? '')).map((token) => (
                <div className="swatch" key={token.path}>
                  <span className="swatch-chip" style={{ background: `var(${token.cssVar})` }} />
                  <span className="swatch-step">{token.path.split('.').pop()}</span>
                  <code className="swatch-hex">{display(token.value)}</code>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Section>
      <Section id="semantic" title="Semantic tokens">
        <p>Each role points at a primitive in light mode and another in dark mode.</p>
        {semanticGroups.map((name) => (
          <div key={name} className="semantic-group">
            <h3>{name}</h3>
            <div className="table-scroll">
              <table className="doc-table">
                <thead><tr><th scope="col" style={{ width: '40%' }}>Variable</th><th scope="col" style={{ width: '30%' }}>Light</th><th scope="col" style={{ width: '30%' }}>Dark</th></tr></thead>
                <tbody>
                  {lightTokens.filter((token) => token.path.split('.')[1] === name).map((token) => {
                    const dark = darkTokens.find((candidate) => candidate.path === token.path)
                    const light = String(resolveAlias(token.value))
                    const darkValue = String(resolveAlias(dark?.value))
                    return (
                      <tr key={token.path}>
                        <td><code>{token.cssVar}</code></td>
                        <td><span className="mini-swatch" style={{ background: light }} /> <code>{light}</code></td>
                        <td><span className="mini-swatch" style={{ background: darkValue }} /> <code>{darkValue}</code></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </Section>
      <Section id="data" title="Data and entity colours">
        <p>Series colours are for charts, ordered by share. Entity colours are darker versions that pass 4.5:1 with white text, for avatars and icon tiles. Never use red or green as a series: they mean down and up.</p>
        <TokenTable tokens={[...group('color.data'), ...group('color.entity')]} preview={(token) => <span className="swatch-bar" style={{ background: `var(${token.cssVar})` }} />} />
      </Section>
    </>
  )
}

const typeStyles = [
  ['Widget hero', 'hero', 'tight', 'medium', 'tighter', '179'],
  ['Display', '5xl', 'tight', 'medium', 'tight', 'Foundations'],
  ['Metric XL', '4xl', 'tight', 'medium', 'tight', '$18,420'],
  ['Metric L', '3xl', 'snug', 'medium', 'tight', '$14.00'],
  ['Page title', '2xl', 'snug', 'medium', 'tight', 'Overview'],
  ['Section title', 'xl', 'snug', 'medium', 'normal', 'Campaigns that need you'],
  ['Card title', 'lg', 'body', 'medium', 'normal', 'Attributed revenue'],
  ['Body', 'base', 'body', 'regular', 'normal', 'Connect Google Analytics for web conversions.'],
  ['Body small', 'sm', 'body', 'regular', 'normal', '4 waiting over 5 days'],
  ['Caption', 'xs', 'snug', 'regular', 'normal', 'vs $14,850 · Active · day 41'],
  ['Overline', '2xs', 'snug', 'semibold', 'overline', 'PRIMITIVE PALETTES'],
] as const

function Typography() {
  return (
    <>
      <Section id="family" title="Typeface">
        <p>One family, Inter, in three weights: 400, 500 and 600. Every number uses tabular figures so columns and counters never jitter.</p>
        <div className="type-specimen"><span>Ag</span><div>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 $ % × →</div></div>
      </Section>
      <Section id="scale" title="Type scale">
        <div className="type-scale">
          {typeStyles.map(([name, size, line, weight, tracking, sample]) => (
            <div className="type-row" key={name}>
              <div className="type-meta"><strong>{name}</strong><code>font-size: var(--li-font-size-{size})</code></div>
              <div className="type-sample" style={{ fontSize: `var(--li-font-size-${size})`, lineHeight: `var(--li-font-line-height-${line})`, fontWeight: `var(--li-font-weight-${weight})`, letterSpacing: `var(--li-font-tracking-${tracking})`, fontVariantNumeric: 'tabular-nums' }}>{sample}</div>
            </div>
          ))}
        </div>
      </Section>
      <Section id="tokens" title="Tokens">
        <TokenTable tokens={[...group('font.size'), ...group('font.weight'), ...group('font.lineHeight'), ...group('font.tracking')]} />
      </Section>
      <Section id="rules" title="Rules">
        <ul>
          <li>Sentence case everywhere. Overlines are the only uppercase text.</li>
          <li>On hero money values, set cents at 60% size so the whole number dominates.</li>
          <li>Captions sit under the value they explain, in tertiary text.</li>
        </ul>
      </Section>
    </>
  )
}

function Spacing() {
  return (
    <>
      <Section id="spacing" title="Spacing">
        <p>A 4 px base. Card padding is 24 px, section gaps 32 px, page margins 64 px.</p>
        <TokenTable tokens={group('space')} preview={(token) => <span className="space-bar" style={{ width: `var(${token.cssVar})` }} />} />
      </Section>
      <Section id="radius" title="Radius">
        <p>Radius grows with the surface: chips 6, buttons 8, icon tiles 10, cards 12, trays 16, widget cards and sheets 20.</p>
        <TokenTable tokens={group('radius')} preview={(token) => <span className="radius-box" style={{ borderRadius: `var(${token.cssVar})` }} />} />
      </Section>
      <Section id="size" title="Size">
        <p>Control heights are 28, 36 and 44 px. Inputs are 40 px. Touch targets never go under 44 px.</p>
        <TokenTable tokens={group('size')} />
      </Section>
    </>
  )
}

function Elevation() {
  return (
    <>
      <Section id="shadow" title="Shadows">
        <p>Shadows stay soft and pair a blur with a faint ring. In dark mode, lean on borders instead.</p>
        <div className="elevation-row">
          {group('shadow').map((token) => (
            <div key={token.path} className="elevation-item">
              <span className="elevation-box" style={{ boxShadow: `var(${token.cssVar})`, ...(token.path.endsWith('floating') ? { background: 'var(--li-color-action-ink)', borderRadius: 'var(--li-radius-full)' } : {}) }} />
              <code>{token.cssVar}</code>
            </div>
          ))}
        </div>
        <TokenTable tokens={group('shadow')} />
      </Section>
      <Section id="border" title="Border widths">
        <TokenTable tokens={group('border.width')} preview={(token) => <span className="border-line" style={{ borderTopWidth: `var(${token.cssVar})` }} />} />
      </Section>
      <Section id="opacity" title="Opacity">
        <p>4 and 8 percent for hover and press overlays, 40 for disabled content, 64 for scrims.</p>
        <TokenTable tokens={group('opacity')} />
      </Section>
      <Section id="z-index" title="Layering">
        <TokenTable tokens={group('zIndex')} />
      </Section>
    </>
  )
}

const states = [
  ['Default', 'Base appearance.'],
  ['Hover', 'Ink overlay at 4% or the tray colour.'],
  ['Pressed', 'Ink overlay at 8%.'],
  ['Focus', '2 px ring in the focus colour with a 2 px gap. Keyboard focus only.'],
  ['Selected', 'Blue 100 fill with blue 700 text.'],
  ['Disabled', 'Content at 40% opacity and a not-allowed cursor.'],
]

function Motion() {
  return (
    <>
      <Section id="duration" title="Duration">
        <TokenTable tokens={group('motion.duration')} />
      </Section>
      <Section id="easing" title="Easing">
        <div className="curve-grid">
          {group('motion.ease').map((token) => {
            const [a, b, c, d] = token.value as number[]
            return (
              <figure key={token.path} className="curve">
                <svg viewBox="-6 -24 112 134" role="img" aria-label={`${token.path} curve`}>
                  <path d="M0 100 L100 100 M0 0 L0 100" className="curve-axis" />
                  <path d={`M0 100 C${(a ?? 0) * 100} ${100 - (b ?? 0) * 100} ${(c ?? 0) * 100} ${100 - (d ?? 0) * 100} 100 0`} className="curve-line" />
                </svg>
                <figcaption><code>{token.cssVar}</code><span>{display(token.value)}</span></figcaption>
              </figure>
            )
          })}
        </div>
        <p className="muted">With reduced motion on, skip movement and keep fades of 120 ms or less. Spinners keep turning, slowly, because they carry meaning.</p>
      </Section>
      <Section id="states" title="Interaction states">
        <div className="table-scroll">
          <table className="doc-table">
            <thead><tr><th scope="col" style={{ width: '22%' }}>State</th><th scope="col" style={{ width: '78%' }}>Treatment</th></tr></thead>
            <tbody>{states.map(([state, body]) => <tr key={state}><td><strong>{state}</strong></td><td>{body}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
    </>
  )
}

function Theming() {
  return (
    <>
      <Section id="themes" title="Light and dark">
        <p>Themes swap token values only. Set <code>data-theme=&quot;dark&quot;</code> on the root element. Use the toggle at the top of this site to compare.</p>
        <div className="theme-compare">
          {(['light', 'dark'] as const).map((mode) => (
            <div key={mode} data-theme={mode} className="theme-sample" data-lithium-root>
              <span className="eyebrow">{mode}</span>
              <div className="li-card" data-radius="md">
                <div className="li-card-header"><h3 className="li-card-title">Attributed revenue</h3></div>
                <div className="li-card-body theme-sample-body">
                  <strong>$18,420</strong>
                  <button type="button" className="li-button" data-variant="primary" data-size="sm">New campaign</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section id="breakpoints" title="Breakpoints">
        <p>Mobile first. Columns go 4, 8, then 12. The sidebar collapses to icons at lg and becomes a tab bar on phones.</p>
        <TokenTable tokens={group('breakpoint')} />
      </Section>
    </>
  )
}

function Accessibility() {
  return (
    <>
      <Section id="target" title="Target">
        <p>WCAG 2.2 AA. Text and action colour pairs are checked in the token test suite for both themes, so a token change that breaks contrast fails the build.</p>
      </Section>
      <Section id="rules" title="Rules every component follows">
        <ul>
          <li>Native elements before ARIA: buttons are buttons, checkboxes are inputs, tables are tables.</li>
          <li>Visible focus ring: 2 px in the focus colour with a 2 px gap, shown on keyboard focus only.</li>
          <li>Never colour alone: every status pairs colour with an icon and a word, and every change says up or down in text.</li>
          <li>Targets are 44 px on touch and at least 24 px in dense desktop rows.</li>
          <li>Every input has a visible label. Errors say what went wrong and how to fix it, and are linked with aria-describedby.</li>
          <li>Esc closes overlays and focus returns to what opened them.</li>
          <li>Reduced motion turns off movement.</li>
        </ul>
      </Section>
      <Section id="per-component" title="Per component">
        <p>Each component page lists its own accessibility requirements and keyboard support, taken from the registry.</p>
      </Section>
    </>
  )
}

const formats = [
  ['Dates', '17 Mar 2026', 'Today, Yesterday, then day month year'],
  ['Time', '9:15 am', '12 hour, lower case, no seconds'],
  ['Money', '$1,240.50', 'Symbol first, two decimals, thousands separator'],
  ['Large numbers', '18.4K', 'Abbreviate from 10,000 in cards, never in tables'],
  ['Change', '+24.1%', 'Always signed, one decimal'],
  ['Missing value', 'None', 'Write None or Not set, never a dash'],
  ['Buttons', 'Review applications', 'Verb first, sentence case, two or three words'],
]

function Voice() {
  return (
    <>
      <Section id="principles" title="Voice">
        <ul>
          <li><strong>Direct.</strong> Lead with the action or the answer. One idea per sentence.</li>
          <li><strong>Plain.</strong> Everyday words. No jargon, no hype, no exclamation marks except on real wins.</li>
          <li><strong>Calm.</strong> State problems without drama and always say what happens next.</li>
        </ul>
      </Section>
      <Section id="examples" title="Write this, not this">
        <div className="table-scroll">
          <table className="doc-table">
            <thead><tr><th scope="col" style={{ width: '50%' }}>Write this</th><th scope="col" style={{ width: '50%' }}>Not this</th></tr></thead>
            <tbody>
              <tr><td>Add funds to keep 22 posts on schedule.</td><td>Oops! Your wallet is running a bit low!</td></tr>
              <tr><td>Payment declined. Try another card.</td><td>An unexpected error has occurred.</td></tr>
              <tr><td>Delete campaign?</td><td>Are you sure you want to proceed?</td></tr>
              <tr><td>No campaigns yet. Create one to start matching creators.</td><td>Nothing to see here.</td></tr>
            </tbody>
          </table>
        </div>
      </Section>
      <Section id="formatting" title="Formatting">
        <div className="table-scroll">
          <table className="doc-table">
            <thead><tr><th scope="col" style={{ width: '22%' }}>Content</th><th scope="col" style={{ width: '28%' }}>Format</th><th scope="col" style={{ width: '50%' }}>Rule</th></tr></thead>
            <tbody>{formats.map(([content, format, rule]) => <tr key={content}><td>{content}</td><td><strong>{format}</strong></td><td>{rule}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
    </>
  )
}

const pages: Record<string, { lede: string; body: () => ReactNode }> = {
  colour: { lede: 'Primitive palettes feed a small set of semantic tokens. Build with the semantic tokens.', body: Colour },
  typography: { lede: 'One family in three weights. Big numbers carry the story, small grey captions give them context.', body: Typography },
  spacing: { lede: 'A 4 px base keeps every gap predictable. Radius grows with the size of the surface.', body: Spacing },
  elevation: { lede: 'Soft shadows, thin borders and a fixed stacking order for menus, dialogs, toasts and tooltips.', body: Elevation },
  motion: { lede: 'Movement is quick and quiet. Every interactive element has the same six states.', body: Motion },
  theming: { lede: 'Tokens switch the theme. Breakpoints switch the layout.', body: Theming },
  accessibility: { lede: 'Accessible as built, and checked in tests.', body: Accessibility },
  voice: { lede: 'The same voice everywhere: direct, plain and calm.', body: Voice },
}

export default async function FoundationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const meta = foundationPages.find((page) => page.slug === slug)
  const page = pages[slug]
  if (!meta || !page) notFound()
  const Body = page.body
  return (
    <article className="prose">
      <PageHeader overline="Foundations" title={meta.title}><p>{page.lede}</p></PageHeader>
      <Body />
    </article>
  )
}
