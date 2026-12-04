import type { MetadataRoute } from 'next';
import { basePath, siteDescription, siteName } from '@/lib/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteName,
    description: siteDescription,
    start_url: `${basePath}/`,
    display: 'standalone',
    // Obsidian (--amaru-obsidian in app/styles/foundations.css); manifests cannot read CSS variables.
    background_color: '#080f12',
    theme_color: '#080f12',
    icons: [
      { src: `${basePath}/brand/android-chrome-192x192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${basePath}/brand/android-chrome-512x512.png`, sizes: '512x512', type: 'image/png' },
    ],
  };
}
