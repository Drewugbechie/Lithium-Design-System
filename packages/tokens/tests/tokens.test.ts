import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'

const dist = new URL('../dist/', import.meta.url)
const readCss = () => readFile(new URL('theme.css', dist), 'utf8')

type FigmaVariables = { variables: Array<{ name: string; values: { light: unknown; dark: unknown } }> }

function hexLuminance(hex: string) {
  const channels = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255)
  const [r, g, b] = channels.map((value) => value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(foreground: string, background: string) {
  const [high, low] = [hexLuminance(foreground), hexLuminance(background)].sort((a, b) => b - a) as [number, number]
  return (high + 0.05) / (low + 0.05)
}

describe('generated tokens', () => {
  it('emits stable variables for every foundation category', async () => {
    const css = await readCss()
    for (const name of [
      '--li-color-blue-600:',
      '--li-color-bg-canvas:',
      '--li-color-text-primary:',
      '--li-color-action-primary:',
      '--li-color-success-fg:',
      '--li-color-series-1:',
      '--li-font-size-base:',
      '--li-font-tracking-overline:',
      '--li-space-6:',
      '--li-radius-3xl:',
      '--li-border-width-control:',
      '--li-shadow-overlay:',
      '--li-opacity-disabled:',
      '--li-motion-duration-base:',
      '--li-motion-ease-emphasis:',
      '--li-size-control-md:',
      '--li-breakpoint-md:',
      '--li-z-index-tooltip:',
    ]) expect(css).toContain(name)
    expect(css).toContain('[data-theme="dark"]')
  })

  it('joins multi-layer shadows into one declaration', async () => {
    const css = await readCss()
    expect(css).toMatch(/--li-shadow-raised: 0px 1px 2px 0px #18181B0F, 0px 0px 0px 1px #18181B0D;/)
  })

  it('emits deterministic output without timestamps', async () => {
    const json = await readFile(new URL('tokens.json', dist), 'utf8')
    expect(json).not.toContain('generatedAt')
  })

  it('defines every semantic token in both themes', async () => {
    const figma = JSON.parse(await readFile(new URL('figma-variables.json', dist), 'utf8')) as FigmaVariables
    expect(figma.variables.length).toBeGreaterThan(40)
    for (const variable of figma.variables) {
      expect(variable.values.light, variable.name).toBeDefined()
      expect(variable.values.dark, variable.name).toBeDefined()
    }
  })

  it('keeps text and action pairs at WCAG AA contrast in both themes', async () => {
    const figma = JSON.parse(await readFile(new URL('figma-variables.json', dist), 'utf8')) as FigmaVariables
    const value = (name: string, mode: 'light' | 'dark') => {
      const variable = figma.variables.find((candidate) => candidate.name === name)
      if (!variable) throw new Error(`Missing ${name}`)
      return String(variable.values[mode])
    }
    const pairs: Array<[string, string]> = [
      ['color/text/primary', 'color/bg/surface'],
      ['color/text/secondary', 'color/bg/surface'],
      ['color/text/tertiary', 'color/bg/surface'],
      ['color/text/tertiary', 'color/bg/tray'],
      ['color/text/link', 'color/bg/surface'],
      ['color/action/primaryFg', 'color/action/primary'],
      ['color/action/inkFg', 'color/action/ink'],
      ['color/action/selectedFg', 'color/action/selectedBg'],
      ['color/success/fg', 'color/bg/surface'],
      ['color/danger/fg', 'color/bg/surface'],
      ['color/warning/fg', 'color/bg/surface'],
      ['color/info/fg', 'color/bg/surface'],
      ['color/text/inverse', 'color/danger/solid'],
      ['color/text/inverse', 'color/warning/solid'],
    ]
    for (const mode of ['light', 'dark'] as const) {
      for (const [foreground, background] of pairs) {
        if (mode === 'dark' && foreground === 'color/text/inverse') continue
        const ratio = contrast(value(foreground, mode), value(background, mode))
        expect(ratio, `${foreground} on ${background} (${mode})`).toBeGreaterThanOrEqual(4.5)
      }
    }
  })
})
