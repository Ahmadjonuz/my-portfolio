import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://akhmadjon.uz', lastModified: new Date() }];
}
