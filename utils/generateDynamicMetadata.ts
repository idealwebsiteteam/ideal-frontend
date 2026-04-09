// types/metadata.ts
import { Metadata, ResolvingMetadata } from 'next'

export type MetadataProps = {
    params: { [key: string]: string }
    searchParams?: { [key: string]: string | string[] | undefined }
}

export enum MetaType {
    Page = 'page',
    Category = 'category',
    Product = 'product',
    Blog = 'blog'
}


function cleanHtml(htmlString: string): string {
    // First, replace special HTML entities
    const decodedString = htmlString
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&mdash;/g, '—');

    // Remove all HTML tags
    const cleanText = decodedString.replace(/<[^>]*>/g, '');

    // Remove extra whitespace
    return cleanText.trim().replace(/\s+/g, ' ');
}

// utils/generateDynamicMetadata.ts
export async function generateDynamicMetadata(
    type: MetaType,
    pageName: string,
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL
    const siteUrl = process.env.SITE_URL

    const myHeaders = new Headers()
    myHeaders.append("Content-Type", "application/x-www-form-urlencoded")

    const urlencoded = new URLSearchParams()
    urlencoded.append("page_slug", pageName)



    try {
        const metaDataResponse = await fetch(`${baseUrl}/api/user/get-seo-list`, {
            method: "POST",
            headers: myHeaders,
            body: urlencoded,
            cache: "no-cache"
        }).then((res) => res.json())

        const data = metaDataResponse?.data[0]

        // console.log("fsdfsd dfsafsadfasd", metaDataResponse)

        if (data?.error) {
            return {
                title: 'Ideal Coffee',
                description: 'Best coffee machine in the world',
            }
        } else {
            if (type === MetaType.Page || type === MetaType.Category || type === MetaType.Blog) {
                return {
                    title: data?.title,
                    description: data.meta_description,
                    keywords: data.meta_keyword.split(',').map((item: string) => item.trim()),
                    alternates: {
                        canonical: type === MetaType.Page
                            ? '/' + (data?.page_slug === 'home' ? '' : data?.page_slug)
                            : type === MetaType.Category
                                ? '/category/' + data?.page_slug
                                : type === MetaType.Blog
                                    ? '/our-blogs/' + data?.page_slug
                                    : '/' + data?.page_slug
                    },
                    openGraph: {
                        title: data.title,
                        description: data.meta_description,
                        // images: [
                        //     {
                        //         url: `/images/${pageName}-og.jpg`,
                        //     }
                        // ],
                    },
                    twitter: {
                        card: 'summary_large_image',
                        title: data.title,
                        description: data.meta_description,
                        // images: [
                        //     {
                        //         url: `/images/${pageName}-twitter.jpg`,
                        //         width: 1200,
                        //         height: 600,
                        //         alt: `${pageName} Page`,
                        //     }
                        // ],
                    }
                }
            }
            else if (type === MetaType.Product) {
                return {
                    title: data?.title,
                    description: data.meta_description,
                    keywords: data.meta_keyword.split(',').map((item: string) => item.trim()),
                    alternates: {
                        canonical: '/product/' + data?.page_slug,
                    },
                    openGraph: {
                        title: data?.product_details?.product_name,
                        description: cleanHtml(data?.product_details?.description),
                        siteName: 'Ideal Coffee Machines',
                        images: [
                            {
                                url: metaDataResponse?.product_img_path + data?.selected_product_img,
                            }
                        ],
                        url: '/product/' + data?.page_slug,
                    },
                    twitter: {
                        card: 'summary_large_image',
                        title: data?.product_details?.product_name,
                        description: data.meta_description,
                        site: '@IDEALKITCHENAPP',
                        images: [
                            {
                                url: metaDataResponse?.product_img_path + data?.selected_product_img,
                                alt: `${pageName} Page`,
                            }
                        ],
                        // url: '/product/' + data?.page_slug,
                    },
                    other: {
                        ['og:type']: 'product',
                        ['product:price.amount']: String(data?.product_details?.price),
                        ['product:price.currency']: 'INR',
                        ['product:condition']: 'new',
                        ['product:availability']: data?.product_details?.stock_quantity == 0 ? "out stock" : "in stock",
                        ['twitter:url']: siteUrl + '/product/' + data?.page_slug,
                    }
                }
            }
            else {
                return {
                    title: data.title,
                    description: data.meta_description,
                    keywords: data.meta_keyword.split(',').map((item: string) => item.trim()),
                    alternates: {
                        canonical: '/' + data?.page_slug,
                    },
                    openGraph: {
                        title: data.title,
                        description: data.meta_description,
                    },
                    twitter: {
                        card: 'summary_large_image',
                        title: data.title,
                        description: data.meta_description,
                    }
                }
            }
        }
    } catch (error) {
        return {
            title: 'Ideal Coffee',
            description: 'Best coffee machine in the world',
        }
    }
}