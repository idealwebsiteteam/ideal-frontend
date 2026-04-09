import { MetadataRoute } from "next"

// Interface for sitemap items
interface SitemapItem {
    name: string;
    slug: string;
    updated_at?: string;
    priority?: number;
}

// Configuration for site URLs
const SITE_CONFIG = {
    baseUrl: process.env.SITE_URL || 'https://idealcoffeemachines.com',
    apiUrl: process.env.NEXT_PUBLIC_API_URL || "https://api.idealcoffeemachines.com"
}

// Utility function to validate and format URL
function formatSitemapUrl(baseUrl: string, path: string = ''): string {
    try {
        return new URL(path, baseUrl).toString()
    } catch {
        return `${baseUrl}${path}`
    }
}

// Utility function to get appropriate route prefix
function getRoutePrefix(itemName: string): string {
    switch (itemName) {
        case 'product': return "/product/"
        case 'blog': return "/our-blogs/"
        case 'category': return "/category/"
        default: return "/"
    }
}

// Static routes configuration
function getStaticRoutes(baseUrl: string): MetadataRoute.Sitemap {
    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1,
        },
        {
            url: baseUrl + '/about-us',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: baseUrl + '/our-blogs',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: baseUrl + '/commercial-coffee-machines',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: baseUrl + '/contact',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/services',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/gallery',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/cart',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/signin',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/forgot-password',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/reset-password',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/address',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/checkout',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/edit-profile',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/order-cancelled',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/order-success',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/orderhistory',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/trackorder',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/wishlist',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: baseUrl + '/privacy-policy',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.2,
        },
        {
            url: baseUrl + '/terms-and-conditions',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.2,
        },
    ]
}

// Additional routes that should be excluded
const EXCLUDED_SLUGS = ['coffee-machines']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    try {
        // Fetch dynamic routes
        const response = await fetch(`${SITE_CONFIG.apiUrl}/api/user/get-site-map`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                // Optional: Add authorization if required
                // 'Authorization': `Bearer ${process.env.API_TOKEN}`
            },
            // Add timeout to prevent hanging
            signal: AbortSignal.timeout(5000) // 5 second timeout
        })

        // Handle fetch errors
        if (!response.ok) {
            console.warn(`Sitemap fetch failed with status: ${response.status}`)
            return getStaticRoutes(SITE_CONFIG.baseUrl)
        }

        
        // Parse response
        const data = await response.json()
        const mainData: SitemapItem[] = data?.data || []
        console.log("sitemap response", mainData)

        // Generate dynamic routes
        const dynamicRoutes: MetadataRoute.Sitemap = mainData
            .filter((item: SitemapItem) =>
                item.slug &&
                !EXCLUDED_SLUGS.includes(item.slug)
            )
            .map((item: SitemapItem) => ({
                url: formatSitemapUrl(
                    SITE_CONFIG.baseUrl,
                    `${getRoutePrefix(item.name)}${item.slug}`
                ),
                lastModified: item.updated_at
                    ? new Date(item.updated_at)
                    : new Date(),
                changeFrequency: 'weekly',
                priority: item.priority || 0.8,
            }))

        // Combine and return routes
        return [
            ...getStaticRoutes(SITE_CONFIG.baseUrl),
            ...dynamicRoutes
        ]
    } catch (error) {
        // Log error and return static routes
        console.error('Sitemap generation error:', error)
        return getStaticRoutes(SITE_CONFIG.baseUrl)
    }
}