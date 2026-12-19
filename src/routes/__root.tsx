import type { ReactNode } from 'react'
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#07110d' },
      {
        name: 'description',
        content:
          'An independent fan campaign asking for the complete creative vision of Avengers: Doomsday. Sign, share, and stand together.',
      },
      { title: 'Release the Russo Cut — The Doomsday Project' },
      { property: 'og:title', content: 'Release the Russo Cut — The Doomsday Project' },
      { property: 'og:description', content: 'The story isn’t over. We want the complete cut.' },
      { property: 'og:type', content: 'website' },
    ],
    links: [{ rel: 'preload', as: 'image', href: '/hero-emerald.png' }],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
