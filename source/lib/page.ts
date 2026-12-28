import type { Metadata } from 'next';
import { SITE } from '@/content/me';

/** The title, description and preview picture of one page. `path` ends in a slash. */
export function page({ title, description, path, type = 'website' }: { title: string; description: string; path: string; type?: 'website' | 'article' }): Metadata {
  const url = SITE + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type,
      images: [{ url: `${SITE}/img/share.png`, width: 1200, height: 630, alt: 'The name Joel Paul as eight paper letters with faces, on green hills under a pink sky' }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
