import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.APP_URL || 'https://your-domain.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/success',
        '/cancel',
        '/_next/',
        '/_vercel/',
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}