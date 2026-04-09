import React from 'react'
import '../styles/gallery.scss'
import { GalleryCard } from './GalleryCard'
import { seoMetaData } from '@/utils/seoMetaData'
import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata'
import { Metadata, ResolvingMetadata } from 'next'

export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    return generateDynamicMetadata(MetaType.Page, 'gallery', props, parent)
}

function Gallery() {
    return (
        <>
            <GalleryCard />
        </>

    )
}

export default Gallery