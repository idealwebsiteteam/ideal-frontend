import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata';
import { Metadata, ResolvingMetadata } from 'next';
import dynamic from 'next/dynamic';
import React from 'react'
// import Checkout from './checkoutComp'

const CheckoutContent = dynamic(() => import('./checkoutComp'), {
    ssr: false,
})

export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    return generateDynamicMetadata(MetaType.Page, 'checkout', props, parent)
}

const page = () => {
    const mainUrl = process.env.MAIL_URL
    const baseURL = process.env.NEXT_PUBLIC_API_URL;
    return (
        <CheckoutContent mainUrl={mainUrl} baseURL={baseURL} />
    )
}

export default page