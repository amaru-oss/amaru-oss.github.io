import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { generateOGImage } from 'fumadocs-ui/og';
import { notFound } from 'next/navigation';
import { ogLogoFiles } from '@/lib/brand';
import { siteName } from '@/lib/site';
import { getPageImage, source } from '@/lib/source';

export const dynamic = 'force-static';
export const revalidate = false;

/** The product's 256px logo as a data URL; Amaru's for the overview and the docs home. */
async function logoDataUrl(slug: string | undefined): Promise<string> {
  const file = ogLogoFiles[slug ?? ''] ?? ogLogoFiles.amaru;
  const data = await readFile(path.join(process.cwd(), 'public', file));
  return `data:image/png;base64,${data.toString('base64')}`;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug } = await params;
  // The last segment is the image file name (`image.png`).
  const page = source.getPage(slug.slice(0, -1));
  if (!page) notFound();

  const logo = await logoDataUrl(page.slugs[0]);

  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: siteName,
    // Gold (--amaru-gold); next/og cannot read CSS variables.
    primaryColor: 'rgba(213, 166, 83, 0.3)',
    primaryTextColor: '#d5a653',
    // eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser
    icon: <img src={logo} alt="" width={96} height={96} />,
  });
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    slug: getPageImage(page).segments,
  }));
}
