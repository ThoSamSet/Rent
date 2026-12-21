import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/campsites`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/the-shelter`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/film`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ];
}
