import sitemap from '../sitemap';
import { isProductionIndexable } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isProductionIndexable()) {
    return new Response('', {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'no-store',
      },
    });
  }

  const urls = (await sitemap()).map(({ url }) => url);
  return new Response(`${urls.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  });
}
