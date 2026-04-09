import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata'
import { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import React from 'react'
// import CartComp from './cartComp'

const CartComp = dynamic(
    () => import('./cartComp'),
    { ssr: false } // This is the key line that disables server-side rendering
)

export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    return generateDynamicMetadata(MetaType.Page, 'cart', props, parent)
}

const page = () => {
    return (
        <CartComp />
    )
}

export default page