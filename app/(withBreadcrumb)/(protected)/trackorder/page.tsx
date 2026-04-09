import { generateDynamicMetadata, MetadataProps, MetaType } from "@/utils/generateDynamicMetadata";
import TrackOrderCard from "./TrackOrderCard";

import { seoMetaData } from '@/utils/seoMetaData'
import { Metadata, ResolvingMetadata } from "next";

// export const metadata = seoMetaData.trackorder

export async function generateMetadata(
    props: MetadataProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    return generateDynamicMetadata(MetaType.Page, 'track-order', props, parent)
}
const TrackOrder = () => {

    return (
        <>
            <TrackOrderCard />
        </>


    );
};

export default TrackOrder;