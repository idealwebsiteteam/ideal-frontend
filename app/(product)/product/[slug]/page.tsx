import { generateDynamicMetadata, MetadataProps, MetaType } from "@/utils/generateDynamicMetadata";
import { Metadata, ResolvingMetadata } from "next";
import ProductPage from "./ProductPage";


export async function generateMetadata(
  props: MetadataProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const slug = (await props?.params).slug
  return generateDynamicMetadata(MetaType.Product, slug, props, parent)
}


const page = ({ params }: { params: any }) => {
  return (
    <ProductPage slug={params?.slug} />
  )
}

export default page