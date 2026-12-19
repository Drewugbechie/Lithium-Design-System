import { readdir } from 'node:fs/promises'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import {
  Alert, Avatar, AvatarGroup, Badge, Button, Card, CardHeader, Checkbox, cx, Delta, IconButton, initialsFor,
  ProgressBar, SegmentedControl, Skeleton, Spinner, StatusChip, Switch, Textarea, TextField,
} from '../src/index'
import { examples } from '../examples/index'

const html = (node: ReactElement) => renderToStaticMarkup(node)

describe('cx', () => {
  it('joins conditional class names', () => {
    expect(cx('button', false, undefined, 'active')).toBe('button active')
  })
})

describe('Button', () => {
  it('renders a native button that defaults to type="button"', () => {
    const markup = html(<Button variant="primary">Save</Button>)
    expect(markup).toContain('<button type="button" class="li-button" data-variant="primary" data-size="md"')
  })

  it('disables and marks busy while loading', () => {
    const markup = html(<Button loading>Saving</Button>)
    expect(markup).toContain('disabled=""')
    expect(markup).toContain('aria-busy="true"')
  })
})

describe('IconButton', () => {
  it('keeps the accessible name', () => {
    expect(html(<IconButton aria-label="Refresh" icon={<svg />} />)).toContain('aria-label="Refresh"')
  })
})

describe('StatusChip', () => {
  it('always renders the label next to the icon', () => {
    const markup = html(<StatusChip status="danger" appearance="solid">Failure</StatusChip>)
    expect(markup).toContain('data-status="danger"')
    expect(markup).toContain('aria-hidden="true"')
    expect(markup).toContain('<span>Failure</span>')
  })
})

describe('Delta', () => {
  it('signs the value and announces direction', () => {
    const markup = html(<Delta value={24.1} unit="%" />)
    expect(markup).toContain('+24.1%')
    expect(markup).toContain('Up ')
    expect(markup).toContain('data-tone="positive"')
  })

  it('flips tone, not direction, when lower is better', () => {
    const markup = html(<Delta value={-3} lowerIsBetter />)
    expect(markup).toContain('data-direction="down"')
    expect(markup).toContain('data-tone="positive"')
    expect(markup).toContain('\u22123.0')
  })

  it('describes zero as no change', () => {
    expect(html(<Delta value={0} />)).toContain('No change')
  })
})

describe('Delta rounding', () => {
  it('reads "No change" when the value rounds to zero', () => {
    const markup = html(<Delta value={0.04} unit="%" />)
    expect(markup).toContain('No change')
    expect(markup).toContain('data-tone="neutral"')
    expect(markup).not.toContain('Up ')
  })
})

describe('ProgressBar bounds', () => {
  it('clamps the reported value to the range', () => {
    const markup = html(<ProgressBar label="Budget" value={140} max={100} />)
    expect(markup).toContain('aria-valuenow="100"')
    expect(markup).toContain('width:100%')
  })

  it('falls back to 100 when max is not positive', () => {
    expect(html(<ProgressBar label="Budget" value={5} max={0} />)).not.toContain('NaN')
  })
})

describe('aria-describedby merging', () => {
  it('keeps the error link when a caller adds its own description id', () => {
    const field = html(<TextField label="Email" id="email" error="Enter an email" aria-describedby="hint" />)
    expect(field).toContain('aria-describedby="email-error hint"')
    const area = html(<Textarea label="Bio" id="bio" description="Short" aria-describedby="hint" />)
    expect(area).toContain('aria-describedby="bio-description hint"')
    const box = html(<Checkbox label="Agree" id="agree" description="Required" aria-describedby="hint" />)
    expect(box).toContain('aria-describedby="agree-description hint"')
    const toggle = html(<Switch label="Alerts" id="alerts" description="Email me" aria-describedby="hint" />)
    expect(toggle).toContain('aria-describedby="alerts-description hint"')
  })
})

describe('Avatar', () => {
  it('derives initials and exposes the name', () => {
    expect(initialsFor('Maria  Bell')).toBe('MB')
    expect(initialsFor('Stir')).toBe('S')
    expect(html(<Avatar name="Maria Bell" />)).toContain('aria-label="Maria Bell"')
  })

  it('collapses overflow into a count', () => {
    const markup = html(<AvatarGroup max={2}><Avatar name="A B" /><Avatar name="C D" /><Avatar name="E F" /></AvatarGroup>)
    expect(markup).toContain('aria-label="1 more"')
  })
})

describe('form fields', () => {
  it('links the label, description and error', () => {
    const markup = html(<TextField id="budget" label="Budget" description="In USD" error="Minimum is $100." />)
    expect(markup).toContain('for="budget"')
    expect(markup).toContain('aria-invalid="true"')
    expect(markup).toContain('aria-describedby="budget-error"')
    expect(markup).not.toContain('In USD')
  })

  it('marks required fields in text', () => {
    expect(html(<TextField label="Name" required />)).toContain('(required)')
  })

  it('counts characters in a textarea', () => {
    const markup = html(<Textarea id="brief" label="Brief" maxLength={10} defaultValue="hello" />)
    expect(markup).toContain('5 / 10')
    expect(markup).toContain('aria-describedby="brief-count"')
  })

  it('renders a native checkbox and a switch role', () => {
    expect(html(<Checkbox label="Paid" />)).toContain('type="checkbox"')
    expect(html(<Switch label="Digest" />)).toContain('role="switch"')
  })

  it('builds a radio group for segmented controls', () => {
    const markup = html(<SegmentedControl aria-label="Filter" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />)
    expect(markup).toContain('role="radiogroup"')
    expect(markup.match(/type="radio"/g)).toHaveLength(2)
    expect(markup).toContain('checked=""')
  })
})

describe('feedback', () => {
  it('uses role="alert" only for danger', () => {
    expect(html(<Alert tone="danger" title="Failed" />)).toContain('role="alert"')
    expect(html(<Alert title="Note" />)).toContain('role="status"')
  })

  it('exposes progress values', () => {
    const markup = html(<ProgressBar label="Budget" value={96} tone="budget" />)
    expect(markup).toContain('role="progressbar"')
    expect(markup).toContain('aria-valuenow="96"')
    expect(markup).toContain('data-tone="warning"')
  })

  it('announces spinners and hides skeletons', () => {
    expect(html(<Spinner />)).toContain('Loading')
    expect(html(<Skeleton />)).toContain('aria-hidden="true"')
  })

  it('renders headings at the chosen level', () => {
    expect(html(<Card><CardHeader title="Revenue" level={2} /></Card>)).toContain('<h2 class="li-card-title">Revenue</h2>')
  })

  it('renders badges with a shape', () => {
    expect(html(<Badge shape="tag">51%</Badge>)).toContain('data-shape="tag"')
  })
})

describe('examples', () => {
  it('indexes every example file exactly once', async () => {
    const root = new URL('../examples/', import.meta.url)
    const folders = (await readdir(root, { withFileTypes: true })).filter((entry) => entry.isDirectory())
    const files = (await Promise.all(folders.map(async (folder) => (await readdir(new URL(`${folder.name}/`, root))).map((file) => file.replace(/\.tsx$/, ''))))).flat()
    expect(Object.keys(examples).sort()).toEqual(files.sort())
  })

  it('renders every example without throwing', () => {
    for (const [id, Example] of Object.entries(examples)) {
      expect(() => html(<Example />), id).not.toThrow()
    }
  })
})
