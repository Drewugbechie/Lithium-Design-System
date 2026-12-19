# LithiumUI

LithiumUI is a design system for people and AI agents. It ships React components that read only design tokens, a machine-readable registry that describes every component, and an MCP server so coding agents can query the system while they work.

- **17 components built** in `@lithium/ui`, each with examples, extracted props, accessibility notes and tests.
- **50 more components and patterns designed and specified** in the registry, each with a ready-to-paste build prompt.
- **200+ design tokens** with light and dark themes, exported as CSS variables, JSON and Figma variables.

## Start locally

```bash
npm install
npm run docs
```

Open [http://localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_SITE_URL` to your deployed URL so prompts and `llms.txt` contain absolute links.

## Use it in a project

```bash
npm install @lithium/ui @lithium/tokens
```

```tsx
// app/layout.tsx
import '@lithium/tokens/theme.css'
import '@lithium/ui/styles.css'

// anywhere
import { Button, StatusChip } from '@lithium/ui'
```

The packages are not published to npm yet. Until they are, use the workspaces or copy a component's source from its docs page.

## For AI agents

| Path | Purpose |
| --- | --- |
| `/llms.txt` | Where to start |
| `/llms-full.txt` | Everything in one file |
| `/registry/v1/index.json` | The full registry |
| `/registry/v1/resources/<id>.json` | One component |
| `/api/search?q=<intent>` | Search by task |
| `/tokens/tokens.json`, `/tokens/theme.css` | Design tokens |

### MCP server

```bash
npm run build:foundations
claude mcp add lithium -- node /absolute/path/to/packages/mcp/dist/index.js
```

Tools: `search_components`, `get_component`, `list_components`, `get_tokens`, `get_guidelines`.

## Quality checks

```bash
npm run check
```

Runs lint, typecheck, tests (tokens, contrast, registry, components, keyboard behaviour, MCP) and the production docs build.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for ownership boundaries and how to add a component.
