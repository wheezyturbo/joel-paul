import type { MetadataRoute } from 'next';
import { SITE } from '@/content/me';
import { projects } from '@/content/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/work/', '/projects/', ...projects.map(({ slug }) => `/projects/${slug}/`), '/contact/'].map((path) => ({ url: SITE + path }));
}
