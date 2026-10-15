import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: '/admin/',
            },
            {
                userAgent: ['GPTBot', 'ChatGPT-User', 'CCBot', 'ClaudeBot', 'Google-Extended', 'Amazonbot', 'Applebot-Extended', 'Bytespider', 'meta-externalagent'],
                disallow: '/',
            }
        ],
        sitemap: 'https://www.kodetri.com/sitemap.xml',
    };
}

