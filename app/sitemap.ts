import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://code-tri.vercel.app';

    // Define your routes here
    const routes = [
        '',
        '/about',
        '/contact',
        '/services',
        '/blog',
        '/news',
        '/portfolio',
        '/faqs',
        '/privacy-policy',
        '/dynamic-website',
        '/static-website',
        '/word-press',
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));
}
