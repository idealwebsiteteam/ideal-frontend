import React from "react";
import OurBlog from "./OurBlog";
import BlogPage from "./BlogPage";
import {
  generateDynamicMetadata,
  MetadataProps,
  MetaType,
} from "@/utils/generateDynamicMetadata";
import { Metadata, ResolvingMetadata } from "next";

export async function generateMetadata(
  props: MetadataProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  return generateDynamicMetadata(MetaType.Page, "our-blogs", props, parent);
}

const page = () => {
  return (
    <>
      {/* <OurBlog /> */}
      <BlogPage />
    </>
  );
};

export default page;
