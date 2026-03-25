import { MetadataRoute } from 'next';
import dbConnect from '@/utils/lib/dbConnect';
import Blog from '@/models/Blog';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://www.kodetri.com';

    await dbConnect();
    
    // Fetch all active blog and news items
    const dynamicItems = await Blog.find({ deletedAt: null }).select('slug type updatedAt').lean();

    // Define your static routes
    const staticRoutes = [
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

    const staticSitemap = staticRoutes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    const dynamicSitemap = dynamicItems.map((item: any) => ({
        url: `${baseUrl}/${item.type === 'news' ? 'news' : 'blog'}/${item.slug}`,
        lastModified: item.updatedAt || new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }));

    return [...staticSitemap, ...dynamicSitemap];
}
