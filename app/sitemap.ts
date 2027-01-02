import { MetadataRoute } from 'next';
import dbConnect from '@/utils/lib/dbConnect';
import Blog from '@/models/Blog';
import CaseStudy from '@/models/CaseStudy';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://www.kodetri.com';
    // Next.js writes <loc> values without escaping them, so a raw "&" would break the XML.
    const xmlUrl = (path: string) => `${baseUrl}${path}`.replace(/&/g, '&amp;');
    const currentDate = new Date();

    const staticRoutes = [
        { route: '', priority: 1.0, changeFrequency: 'daily' as const },
        { route: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
        { route: '/website-development-company-in-indore', priority: 0.95, changeFrequency: 'weekly' as const },
        { route: '/services', priority: 0.9, changeFrequency: 'weekly' as const },
        { route: '/portfolio', priority: 0.8, changeFrequency: 'weekly' as const },
        { route: '/case-studies', priority: 0.8, changeFrequency: 'weekly' as const },
        { route: '/partner', priority: 0.8, changeFrequency: 'monthly' as const },
        { route: '/blog', priority: 0.8, changeFrequency: 'daily' as const },
        { route: '/news', priority: 0.7, changeFrequency: 'daily' as const },
        { route: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
        { route: '/faqs', priority: 0.7, changeFrequency: 'monthly' as const },
        { route: '/dynamic-website', priority: 0.8, changeFrequency: 'monthly' as const },
        { route: '/static-website', priority: 0.8, changeFrequency: 'monthly' as const },
        { route: '/mobile-app', priority: 0.8, changeFrequency: 'monthly' as const },
        { route: '/wordpress-development', priority: 0.8, changeFrequency: 'monthly' as const },
        { route: '/logo-&-graphic-design', priority: 0.8, changeFrequency: 'monthly' as const },
        { route: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const },
        { route: '/terms-&-condition', priority: 0.3, changeFrequency: 'yearly' as const },
        { route: '/refund-&-return-policy', priority: 0.3, changeFrequency: 'yearly' as const },
    ];

    const staticSitemap = staticRoutes.map((item) => ({
        url: xmlUrl(item.route),
        changeFrequency: item.changeFrequency,
        priority: item.priority,
    }));

    let dynamicBlogs: MetadataRoute.Sitemap = [];
    let dynamicCaseStudies: MetadataRoute.Sitemap = [];

    try {
        await dbConnect();

        const [blogItems, caseStudyItems] = await Promise.all([
            Blog.find({ deletedAt: null, status: { $ne: 'draft' } }).select('slug type updatedAt').lean(),
            CaseStudy.find({ deletedAt: null }).select('slug updatedAt').lean(),
        ]);

        dynamicBlogs = blogItems
            .filter((item: any) => item.slug)
            .map((item: any) => ({
                url: xmlUrl(`/${item.type === 'news' ? 'news' : 'blog'}/${item.slug}`),
                lastModified: item.updatedAt || currentDate,
                changeFrequency: 'monthly' as const,
                priority: 0.7,
            }));

        dynamicCaseStudies = caseStudyItems
            .filter((item: any) => item.slug)
            .map((item: any) => ({
                url: xmlUrl(`/case-studies/${item.slug}`),
                lastModified: item.updatedAt || currentDate,
                changeFrequency: 'monthly' as const,
                priority: 0.7,
            }));
    } catch (error) {
        console.error("Sitemap generation error:", error);
    }

    return [...staticSitemap, ...dynamicBlogs, ...dynamicCaseStudies];
}
