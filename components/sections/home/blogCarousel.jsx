'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { PinContainer } from '@/components/3d-pin';
import { useFetchData } from '@/hooks/useFetchData';
import { TextAnimate } from '@/components/animatedComp/textAnimations';
import { useQuery } from '@tanstack/react-query';
import { useApi } from '@/hooks/useApi';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

function BlogCarousel() {
  const postApi = () => {
    const formData = new URLSearchParams();
    formData.append("limit", '3');
    formData.append("page_number", '1');
    return useApi(
      'post',
      "/get-all-blog",
      {
        "Accept": "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      formData
    )
  };

  const { data: blogsData, isLoading } = useQuery({
    queryKey: ["blog"],
    queryFn: postApi
  })


  const [containerHeight, setContainerHeight] = useState(100)

  const handleSetContainerHeight = (height) => {
    setContainerHeight((height > containerHeight) ? height : containerHeight)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section className="blog-section px-4 md:px-8 lg:px-12 xl:px-20">
      <div className="">
        <div className='flex justify-between items-center'>
          <TextAnimate once={true} animation="blurInUp" by="character" as="h2" className='main-heading mid text-left'>
            Our Blogs
          </TextAnimate>
          <Link href="/our-blogs">
            <button className='border rounded-3xl p-1 lg:p-3 px-2 lg:px-6 border-black text-xs lg:text-base'>View Page</button>
          </Link>
        </div>

        <div className='mt-8 mb-10'>
          <Swiper
            pagination={true}
            spaceBetween={20}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 15,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
            onSlideChange={() => console.log('slide change')}
            onSwiper={(swiper) => console.log(swiper)}
            modules={[Autoplay, Pagination]}
          >
            {blogsData?.blogs?.map((item, index) => (
              <SwiperSlide key={index} className="!h-auto">
                <PinContainer
                  title="Read more"
                  href={`/our-blogs/${item?.slug}`}
                  // setContainerHeight={(height) => handleSetContainerHeight(height)}
                  containerClassName='my-[6%]'
                >
                  <div className="w-full flex flex-col">
                    <img className="aspect-[1.5] w-full object-cover rounded-xl rounded-b-none" src={`${blogsData?.path}${item?.image}`} alt="" />
                    <div className='p-5'>
                      <h3 className="!pb-3 !m-0 text-xl sm:text-2xl lg:text-3xl">
                        {item?.title}
                      </h3>
                      <div className="text-[#756a5d] text-base sm:text-lg leading-snug">
                        Date: {formatDate(item?.created_at)}
                      </div>
                    </div>
                  </div>
                </PinContainer>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}

export default BlogCarousel;
