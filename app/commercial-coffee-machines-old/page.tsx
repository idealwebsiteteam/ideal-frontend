import React from 'react'
import Hero from './Hero'
import BrandPillars from './brandPillars'
import OurTechnologies from './ourTechnologies'
import { CommercialCard } from './CommercialCard'


import MotionVideo from '@/components/sections/home/motionVideo'

import InstaComp from '@/components/sections/home/InstaComp';
import { seoMetaData } from '@/utils/seoMetaData'
import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata'
import { Metadata, ResolvingMetadata } from 'next'

// export const metadata = seoMetaData.commercial_product

export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    return generateDynamicMetadata(MetaType.Page, 'commercial-coffee-machines', props, parent)
}
const CorporateProducts = () => {
    return (
        <>
            <Hero />
            <BrandPillars />
            <OurTechnologies />
            <MotionVideo />
            <CommercialCard />
            <InstaComp token={process.env.NEXT_PUBLIC_INSTA_TOKEN} limit={4} />
        </>
    )
}

export default CorporateProducts