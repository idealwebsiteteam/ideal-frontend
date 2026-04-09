'use client'
import BlogCarousel from "../../BlogPage"

const Page = ({ params }: { params: any }) => {
  // Ensure we're passing a string, not undefined or an object
  const category = params?.category || "";

  return (
    <BlogCarousel blogs_category={category} />
  )
}

export default Page;