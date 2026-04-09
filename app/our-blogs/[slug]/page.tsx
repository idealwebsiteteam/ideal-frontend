import React from 'react'
import Blog from './Blog'
import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata'
import { Metadata, ResolvingMetadata } from 'next'

export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const slug = (await props?.params).slug
    return generateDynamicMetadata(MetaType.Blog, slug, props, parent)
}
const page = () => {
    return (
        <Blog />
    )
}

export default page