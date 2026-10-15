import { MetadataRoute } from 'next';
import dbConnect from '@/utils/lib/dbConnect';
import Blog from '@/models/Blog';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://www.kodetri.com';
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
        '/logo-&-graphic-design',
        '/mobile-app',
        '/refund-&-return-policy',
        '/terms-&-condition',
    ];

    const staticSitemap = staticRoutes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date('2024-01-01'), changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    let dynamicSitemap: MetadataRoute.Sitemap = [];

    try {
        await dbConnect();
        const dynamicItems = await Blog.find({ deletedAt: null })
            .select('slug type updatedAt')
            .lean();

        dynamicSitemap = dynamicItems
            .filter((item: any) => item.slug) 
            .map((item: any) => ({
                url: `${baseUrl}/${item.type === 'news' ? 'news' : 'blog'}/${item.slug}`,
                lastModified: item.updatedAt || new Date(),
                changeFrequency: 'monthly' as const,
                priority: 0.6,
            }));
    } catch (error) {
        console.error("Sitemap generation error:", error);
    }

    return [...staticSitemap, ...dynamicSitemap];
}
