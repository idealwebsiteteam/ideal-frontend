import { seoMetaData } from '@/utils/seoMetaData';
import { ServiceCard } from './ServiceCard'
import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata';
import { Metadata, ResolvingMetadata } from 'next';
export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    return generateDynamicMetadata(MetaType.Page, 'services', props, parent)
}
export default function OurServices() {

    return (
        <>
            <ServiceCard />
        </>
    );
}
