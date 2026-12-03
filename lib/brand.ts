import type { StaticImageData } from 'next/image';
import amaruLightLogo from '@/public/brand/amaru-light-logo.png';
import amaruLogo from '@/public/brand/amaru-logo.png';

/**
 * Brand images. Kept apart from lib/site.ts, which plain Node scripts import
 * (scripts/validate-content.mts) and which therefore cannot import images.
 * Source files live in public/brand/.
 */
export { amaruLogo, amaruLightLogo };

export const productLogos: Record<string, StaticImageData> = {
  amaru: amaruLogo,
  'amaru-light': amaruLightLogo,
};

/** 256px logo files for Open Graph images, by product slug, relative to public/. */
export const ogLogoFiles: Record<string, string> = {
  amaru: 'brand/amaru-logo-256.png',
  'amaru-light': 'brand/amaru-light-logo-256.png',
};
