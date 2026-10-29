import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/admin/', '/quotation'],
            },
            {
                userAgent: ['CCBot', 'Bytespider'],
                disallow: '/',
            }
        ],
        sitemap: 'https://www.kodetri.com/sitemap.xml',
    };
}
