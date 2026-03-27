import { MetadataRoute } from 'next';
import { MOCK_MANGA } from '@/lib/mock-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mangaverse.com';

  const routes = [
    '',
    '/browse',
    '/latest',
    '/ranking',
    '/search',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const mangaRoutes = MOCK_MANGA.map((manga) => ({
    url: `${baseUrl}/manga/${manga.slug}`,
    lastModified: new Date(manga.lastUpdated),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...routes, ...mangaRoutes];
}
