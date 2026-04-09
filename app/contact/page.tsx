import React from 'react'
import '../styles/contact.scss'
import { ContactCard } from './ContactCard'
import { seoMetaData } from '@/utils/seoMetaData'
import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata'
import { Metadata, ResolvingMetadata } from 'next'

// export const metadata = seoMetaData.contact_us
export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    return generateDynamicMetadata(MetaType.Page, 'contact', props, parent)
}

function Contact() {

    return (
        <>
            <ContactCard />
        </>

    )
}

export default Contact