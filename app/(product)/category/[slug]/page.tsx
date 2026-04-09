import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata'
import CategoryBar from './CategoryBar'
import { Metadata, ResolvingMetadata } from 'next'

export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const slug = (await props?.params).slug
    return generateDynamicMetadata(MetaType.Category, slug, props, parent)
}

const page = ({ params }: { params: any }) => {
    return (
        <CategoryBar params={params} />
    )
}

export default page