"use client"
import React, { useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import { authHeader } from "@/utils/authHeader";
import { useApi } from "@/hooks/useApi";

function Recomended({ product_id }) {
  const params = useParams()
  const { loginData } = useSelector(state => state.auth)

  // Function to call the recommended Api

  const recommendedApi = () => {
    const formData = new URLSearchParams();
    formData.append('user_id', loginData?.id);
    formData.append('product_id', 9);
    formData.append('related_type', 'up_sell');
    const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
    return useApi('post', '/get-related-product', headers, formData)
  }

  // recommended products api

  const { data: productRecommenedData, status: RecommenedStatus } = useQuery({
    queryKey: ['recommenedData'],
    queryFn: () => recommendedApi(),

  })

  // const mutation = useMutation({
  //   mutationFn: (formData) => {
  //     return recommendedApi(formData)
  //   },
  // })


  return (
    <div className='recmnded_container mb-8 relative '>
      <img src="/images/gallery-leaf-right.png" className='right-0 top-4 absolute' alt="" />
      <img src="/images/gallery-leaf-left.png" className='left-0 top-0 absolute' alt="" />
      <h1>Recommended</h1>
      <div className='relatedItms_slider container mx-auto py-14'>
        <Swiper
          className='py-14'
          modules={[Pagination]}
          slidesPerView={3}
          spaceBetween={30}
          pagination={{
            clickable: true,
          }}
        >
          {productRecommenedData?.data.map((item, i) => {
            return (
              <SwiperSlide key={item?.relatedproduct?.id}>
                <Link href={`/product/${item?.relatedproduct?.product_slug}`} onClick={() => localStorage.setItem('productId', item?.relatedproduct?.id)} className='flex flex-col gap-4 items-center'>
                  <img src={`${productRecommenedData?.path}${item?.relatedproduct?.productimages[0]?.file_name}`} className='h-[250px] w-auto' alt="" />
                  <h5 className='text-3xl text-center'>{item?.relatedproduct?.product_name}</h5>
                </Link>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </div>
  )
}

export default Recomended