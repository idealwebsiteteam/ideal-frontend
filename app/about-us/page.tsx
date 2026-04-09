import React from 'react'
import '../styles/about.scss'
import AboutDemo from './AboutDemo';
import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata'
import { Metadata, ResolvingMetadata } from 'next'
// export const metadata = seoMetaData.about

export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    return generateDynamicMetadata(MetaType.Page, 'about-us', props, parent)
}

export default function About() {

    return (
        <AboutDemo />
    )
}