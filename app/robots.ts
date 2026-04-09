import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    const siteUrl = process.env.SITE_URL || 'https://idealcoffeemachines.com'
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: [
                '/forgot-password',
                '/reset-password',
                "/order-cancelled",
                "/checkout",
                "/order-success"
            ]
        },
        sitemap: siteUrl + '/sitemap.xml',
        host: siteUrl
    }
}