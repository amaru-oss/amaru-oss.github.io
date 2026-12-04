import { docsLlms } from '@/lib/source';

export const dynamic = 'force-static';
export const revalidate = false;
export const dynamicParams = false;

/**
 * Serves the per-page `.md` files and per-section `llms(-full).txt` files that
 * `/llms.txt` links to. Public URLs (`/docs/...md`, `/docs/...txt`) are
 * rewritten here in `next.config.mjs`.
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  return (
    (await docsLlms.serve(`/${path.join('/')}`)) ??
    new Response(null, { status: 404 })
  );
}

export async function generateStaticParams() {
  const params: { path: string[] }[] = [];
  for (const file of await docsLlms.files()) {
    if (/^\/llms(-full)?\.txt$/.test(file)) continue;
    params.push({ path: decodeURI(file).slice(1).split('/') });
  }
  return params;
}
