'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import '../../styles/articles.scss'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { useApi } from '@/hooks/useApi';
import { motion } from 'framer-motion'
import { useFetchData } from '@/hooks/useFetchData';
import { PinContainer } from '@/components/3d-pin';
import Link from 'next/link'

function Blog() {
    const [enabled, setEnabled] = useState(false)
    const queryClient = useQueryClient()
    const params = useParams()
    const router = useRouter()
    // const cachedData = queryClient.getQueryData(['allblogs']);
    const { queryData: blogsData, } = useFetchData('get', '/get-blog', 'blogs')
    // Related article Function to call the API
    const relatedArticleHook = (data) => {
        const formData = new URLSearchParams();
        formData.append('article_news_cat_id', data);
        return useApi('post', '/get-related-article-news', {}, formData)
    }

    const [containerHeight, setContainerHeight] = useState(100)

    const handleSetContainerHeight = (height) => {
        setContainerHeight((height > containerHeight) ? height : containerHeight)
    }

    // Article details Function to call the API
    const blogDetailHook = (data) => useApi('post', '/get-blog-detail', {}, null, data)

    // fetch artical details
    const { data: blogDetail, isLoading } = useQuery({
        queryKey: ['blogDetails'],
        queryFn: () => blogDetailHook(params?.slug),
    })

    const { data: relatedBlog } = useQuery({
        queryKey: ['relatedArticle'],
        queryFn: () => relatedArticleHook(localStorage.getItem('blogId')),
        retry: false, // Disable automatic retries
    })

    const styleBlogLinks = (html) => {
      if (!html) return "";
    
      return html.replace(
        /<a\s/gi,
        `<a style="color:#92400e;text-decoration:underline;font-weight:500;" `
      );
    };



    return (
        <>
            <div className='blog_background_main' style={{ backgroundImage: `url(${blogDetail?.blog_path}${blogDetail?.data?.image})` }}>
                <div className='h-full flex flex-col container gap-4 justify-center'>
                    <div className='max-w-5xl mt-10'>
                        <h1 className='main-heading mid text-white mb-6'>{blogDetail?.data?.title}</h1>
                        <p className='text-white text-base lg:text-lg'>Date: {blogDetail?.data?.created_at}</p>
                    </div>
                </div>
            </div>
            <div className='relative'>
                <Image src="/images/coffee-svg.png" className=' absolute top-0 left-0' width={165} height={165} />
                <Image src="/images/coffee-svg-2.png" className=' absolute top-1/2 right-0 -translate-y-1/2' width={165} height={165} />
                <div className='blog_content_main '>
                    {/* <p className='intro_txt'>Investing in a high-quality coffee machine is more than just a purchase; it’s an investment in your daily coffee experience. Here are some key benefits:
                    </p> */}
                    <div className='pera_1 blog-css'>
                        <div
                          dangerouslySetInnerHTML={{
                            __html: styleBlogLinks(blogDetail?.data?.description),
                          }}
                        />
                    </div>
                </div>
            </div>
            <div className="under_line"></div>
            {/* <div className="last-section under_line">
            <div className='child-flex last_section'>
                <h3 className='bigg-font'>Related Articles</h3>
                <button className='btn-more' onClick={() => { router.push('/articles') }}>View All</button>
            </div>
            <div className='child-flex last_section'>

                {
                    relatedBlog?.data?.map((item, index) => {
                        return (
                            <>
                                <div className='reletive-position' key={index}>
                                    <Image src={`${relatedBlog?.path}${item?.image}`} alt="cupImage" width={730} height={809} />
                                    <p>{item?.name}</p>
                                </div>
                            </>
                        )
                    })
                }


            </div>
        </div> */}
            {blogDetail?.data?.products && blogDetail?.data?.products?.length > 0 &&
                <>
                    <div className='container lg:px-24 mt-14 mb-14'>
                        <h2 className="main-heading mid mb-10">Featured Machines</h2>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
                            {blogDetail?.data?.products?.map((item, i) => {
                                return (
                                    <Link href={"/product/" + item?.product_slug} className="bg-white rounded-lg overflow-hidden">
                                        <div className="relative">
                                            <img src={blogDetail?.product_path + item?.productsingleimg[0]?.file_620_x_620} alt={item?.product_name} className="w-full object-cover rounded-lg aspect-square" />
                                        </div>
                                        <h5 className="text-left mt-4 font-normal text-xl lg:text-3xl">{item?.product_name}</h5>
                                    </Link>
                                    // <Link href={"/product/" + item?.product_slug} key={item?.id} className='bg-[#F0F0F0] p-6 rounded-xl'>
                                    //     <img src={blogDetail?.product_path + item?.productsingleimg[0]?.file_620_x_620} alt="" className="w-full aspect-[1] object-cover rounded-lg object-center" />
                                    //     <h3 className="text-lg md:text-xl lg:text-2xl xl:text-3xl text-center bg-[#F0F0F0] mt-5">{item?.product_name}</h3>
                                    // </Link>
                                )
                            })}
                            {/* <div className='bg-[#F0F0F0] p-6'>
                        <img src="/images/corporate/2.png" alt="" className="w-full aspect-[1] object-contain object-center" />
                        <h3 className=" text-lg md:text-xl lg:text-2xl xl:text-3xl text-center bg-[#F0F0F0]">Ideal D24 Pro</h3>
                    </div>
                    <div className='bg-[#F0F0F0] p-6'>
                        <img src="/images/corporate/2.png" alt="" className="w-full aspect-[1] object-contain object-center" />
                        <h3 className=" text-lg md:text-xl lg:text-2xl xl:text-3xl text-center bg-[#F0F0F0]">Ideal E61</h3>
                    </div> */}
                        </div>
                    </div>
                    <div className="under_line"></div>
                </>
            }

            {blogDetail?.getRelatedBlogs && blogDetail?.getRelatedBlogs?.length > 0 &&
                <div className='container lg:px-24 mt-14 mb-14'>
                    <div className='flex justify-between items-center'>
                        <motion.h2
                            className='text-4xl md:text-5xl lg:text-5xl'
                            initial={{
                                x: -150,
                                opacity: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            whileInView={{
                                x: 0,
                                opacity: 1
                            }}
                            transition={{
                                duration: 0.45,
                                delay: 0.2
                            }}
                        >
                            Related Blogs
                        </motion.h2>
                        <Link href="/our-blogs">
                            <button className='border rounded-3xl p-3 px-6 border-black text-base'>View Page</button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-8 mb-10 gap-6 mx-auto">
                        {blogDetail?.getRelatedBlogs?.map((item, index) => (
                            <div key={index}>
                                <PinContainer
                                    title="Read more"
                                    href={`/our-blogs/${item?.slug}`}
                                    // setContainerHeight={(height) => handleSetContainerHeight(height)}
                                    className='pb-10'
                                >
                                    <div className="w-full flex flex-col">
                                        <img className="aspect-[1.5] w-full object-cover rounded-xl rounded-b-none" src={`${blogDetail?.blog_path}${item?.image}`} alt="" />
                                        <div className='p-5'>
                                            <h3 className="!pb-3 !m-0 text-xl sm:text-2xl lg:text-3xl">
                                                {item?.title}
                                            </h3>
                                            <div className="text-[#756a5d] text-base sm:text-lg leading-snug">
                                                Date: {item?.created_at}
                                            </div>
                                        </div>
                                    </div>
                                </PinContainer>
                            </div>
                        ))}
                    </div>
                </div>
            }

        </>

    )
}

export default Blog