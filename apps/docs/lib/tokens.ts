import tokens from '@lithium/tokens/tokens.json'

type TokenNode = { $value?: unknown; $type?: string; [key: string]: unknown }
export type FlatToken = { path: string; cssVar: string; value: unknown; type?: string }

export function flatten(node: TokenNode, path: string[] = [], inherited?: string): FlatToken[] {
  const type = (node.$type as string | undefined) ?? inherited
  if ('$value' in node) {
    const cssVar = `--li-${path.join('-').replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`
    return [{ path: path.join('.'), cssVar, value: node.$value, ...(type ? { type } : {}) }]
  }
  return Object.entries(node)
    .filter(([key]) => !key.startsWith('$'))
    .flatMap(([key, child]) => flatten(child as TokenNode, [...path, key], type))
}

const primitives = tokens.primitives as unknown as TokenNode
const themes = tokens.themes as unknown as { light: TokenNode; dark: TokenNode }

export const primitiveTokens = flatten(primitives)
export const lightTokens = flatten(themes.light)
export const darkTokens = flatten(themes.dark)
export const tokenCount = primitiveTokens.length + lightTokens.length

export function group(prefix: string) {
  return primitiveTokens.filter((token) => token.path.startsWith(`${prefix}.`))
}

/** Human-readable value for a token. */
export function display(value: unknown): string {
  if (Array.isArray(value)) {
    if (value.every((item) => typeof item === 'number')) return `cubic-bezier(${value.join(', ')})`
    if (value.every((item) => typeof item === 'string')) return value.join(', ')
    return value.map((layer) => display(layer)).join(', ')
  }
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>
    if ('unit' in record) return `${String(record.value)}${String(record.unit)}`
    if ('offsetX' in record) return ['offsetX', 'offsetY', 'blur', 'spread'].map((key) => display(record[key])).join(' ') + ` ${String(record.color)}`
  }
  return String(value)
}

export function resolveAlias(value: unknown): unknown {
  if (typeof value === 'string' && /^\{.+\}$/.test(value)) {
    const target = primitiveTokens.find((token) => token.path === value.slice(1, -1))
    return target ? resolveAlias(target.value) : value
  }
  return value
}
