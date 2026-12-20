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
        name: 'google-site-verification',
        content: 'txvEgY-VMVJ8Wg7qAsG8HreGSG14vTgFPBFfdzcoYeY',
      },
      {
        name: 'google-site-verification',
        content: 'txvEgY-VMVJ8Wg7qAsG8HreGSG14vTgFPBFfdzcoYeY',
      },

      // SEO
      {
        name: 'description',
        content:
          'Join the Release the Russo Cut campaign for Avengers: Doomsday. Sign the fan petition, support the movement and call for the complete creative vision from directors Anthony and Joe Russo.',
      },
      { name: 'robots', content: 'index, follow' },

      // Open Graph / Social Sharing
      {
        property: 'og:title',
        content: 'Release the Russo Cut — Avengers: Doomsday Fan Campaign',
      },
      {
        property: 'og:description',
        content:
          'The story isn’t over. Join fans calling for the complete creative vision of Avengers: Doomsday. Sign the petition and support the movement.',
      },
      { property: 'og:type', content: 'website' },
      {
        property: 'og:url',
        content: 'https://releasetherussocut.vercel.app/',
      },
      {
        property: 'og:site_name',
        content: 'The Russo Cut — The Doomsday Project',
      },

      // Twitter / X
      { name: 'twitter:card', content: 'summary_large_image' },
      {
        name: 'twitter:title',
        content: 'Release the Russo Cut — Avengers: Doomsday',
      },
      {
        name: 'twitter:description',
        content:
          'Join the fan movement asking for the complete creative vision of Avengers: Doomsday.',
      },

      {
        title:
          'Release the Russo Cut — Avengers: Doomsday Fan Petition',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://releasetherussocut.vercel.app/',
      },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      },
      {
        rel: 'preload',
        as: 'image',
        href: '/hero-emerald.png',
      },
    ],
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

        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MT852G5W"
        />

        <script
          dangerouslySetInnerHTML={{
            __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      `,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
