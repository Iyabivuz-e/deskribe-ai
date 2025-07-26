// app/manifest.ts
import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Deskribe AI - Professional Invoice Generator',
    short_name: 'Deskribe AI',
    description: 'Transform your work into professional invoice descriptions with AI',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    orientation: 'portrait',
    scope: '/',
    lang: 'en',
    categories: ['business', 'productivity', 'finance'],
    icons: [
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png'
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png'
      }
    ],
    shortcuts: [
      {
        name: 'Generate Invoice',
        short_name: 'Generate',
        description: 'Quickly generate invoice line items',
        url: '/dashboard?tab=generator',
        icons: [{ src: '/shortcut-generator.png', sizes: '96x96' }]
      },
      {
        name: 'View History',
        short_name: 'History',
        description: 'View previous generations',
        url: '/dashboard?tab=history',
        icons: [{ src: '/shortcut-history.png', sizes: '96x96' }]
      }
    ]
  }
}