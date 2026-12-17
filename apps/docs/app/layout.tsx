import type { Metadata } from 'next'
import Script from 'next/script'
import './layers.css'
import '@lithium/tokens/theme.css'
import '@lithium/ui/styles.css'
import './styles.css'
import { SiteHeader } from '../components/site-header'

export const metadata: Metadata = {
  title: { default: 'LithiumUI', template: '%s · LithiumUI' },
  description: 'A design system for people and AI agents. Copy components, read the registry, or connect over MCP.',
}

const themeScript = `try{const saved=localStorage.getItem('lithium-theme');const system=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=saved||system}catch{document.documentElement.dataset.theme='light'}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body data-lithium-root>
        <Script id="lithium-theme" strategy="beforeInteractive">{themeScript}</Script>
        <a className="skip-link" href="#content">Skip to content</a>
        <SiteHeader />
        {children}
      </body>
    </html>
  )
}
