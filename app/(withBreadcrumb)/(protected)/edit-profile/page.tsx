import { generateDynamicMetadata, MetadataProps, MetaType } from "@/utils/generateDynamicMetadata";
import EditProfileCard from "./EditProfileCard";
import { seoMetaData } from '@/utils/seoMetaData'
import { Metadata, ResolvingMetadata } from "next";
// export const metadata = seoMetaData.profile
export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    return generateDynamicMetadata(MetaType.Page, 'edit-profile', props, parent)
}
export default function Profile() {

    return (
        <section className='p-8 bg-gray-100 min-h-screen'>
            <EditProfileCard mainUrl={process.env.MAIL_URL} />
        </section>
    );
}