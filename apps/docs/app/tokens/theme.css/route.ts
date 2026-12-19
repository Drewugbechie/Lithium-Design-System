import css from '@lithium/tokens/theme-css'

export const dynamic = 'force-static'

export function GET() {
  return new Response(css, { headers: { 'content-type': 'text/css; charset=utf-8', 'cache-control': 'public, max-age=300, stale-while-revalidate=86400' } })
}
