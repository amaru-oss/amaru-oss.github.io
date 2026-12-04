import { serveLlms } from '@/lib/source';

export const dynamic = 'force-static';
export const revalidate = false;

export async function GET() {
  return serveLlms('/llms-full.txt');
}
