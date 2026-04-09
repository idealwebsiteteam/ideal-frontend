// import Addressbar from './Addressbar'
import { generateDynamicMetadata, MetadataProps, MetaType } from '@/utils/generateDynamicMetadata'
import { seoMetaData } from '@/utils/seoMetaData'
import { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
// export const metadata = seoMetaData.address

export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    return generateDynamicMetadata(MetaType.Page, 'address', props, parent)
}

const Addressbar = dynamic(
    () => import('./Addressbar'),
    { ssr: false } // This is the key line that disables server-side rendering
)
const Page = () => {
    return (
        <Addressbar />
    )
}

export default Page