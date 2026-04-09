'use client'
import React, { useRef, useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { useQuery } from '@tanstack/react-query';
import { authHeader } from '@/utils/authHeader';
import { useApi } from '@/hooks/useApi';
import checkFileType from '@/utils/checkFileImgOrVid';
import { Autoplay } from 'swiper/modules';
import { TextAnimate } from '@/components/animatedComp/textAnimations';

function galleryDemo() {


    const handleGalleryEvent = () => {
        const formData = new URLSearchParams();
        formData.append('gallery_cat_id', 'all')
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", })
        return useApi('post', '/get-cate-by-gallery', headers, formData)
    }

    const { data: galleryEvents, isSuccess } = useQuery({
        queryKey: ['galleryEvent'],
        queryFn: () => handleGalleryEvent(),
    })

    return (
        <>
            <div className='gallery_div mt-12 lg:mt-24'>
                <TextAnimate once={true} animation="blurInUp" by="character" as="h2" className='main-heading mid mb-8 px-10 md:px-20'>
                    Browse Gallery!
                </TextAnimate>

                <Swiper
                    spaceBetween={20}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    breakpoints={{
                        320: {
                            slidesPerView: 2,
                            spaceBetween: 10,
                        },
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 10,
                        },
                        768: {
                            slidesPerView: 4,
                            spaceBetween: 15,
                        },
                        1024: {
                            slidesPerView: 6,
                            spaceBetween: 20,
                        },
                        1280: {
                            slidesPerView: 8,
                            spaceBetween: 20,
                        },
                    }}
                    onSlideChange={() => console.log('slide change')}
                    onSwiper={(swiper) => console.log(swiper)}
                    key={galleryEvents?.data}
                    modules={[Autoplay]}
                >
                    {
                        galleryEvents?.data?.sort((a, b) => a?.orderwise_gallery - b?.orderwise_gallery)?.map((item, index) => {
                            return (
                                <SwiperSlide className="thumbnail" key={index}>

                                    {checkFileType(item?.image) === 'Image' &&
                                        <img src={`${galleryEvents?.path}${item?.image}`} alt="" className='aspect-[1] md:aspect-[0.6] object-cover transition-transform transform duration-300 hover:scale-110' />
                                    }
                                    {checkFileType(item?.image) === 'Video' &&
                                        <video
                                            src={`${galleryEvents?.path}${item?.image}`}
                                            controls={true}
                                            className="w-full object-cover aspect-[1] md:aspect-[0.6] ttransition-transform transform duration-300 hover:scale-110"
                                        />
                                    }

                                    {item?.description &&
                                        <p className="content">{item?.description}</p>
                                    }
                                </SwiperSlide>
                            )
                        })
                    }
                </Swiper>
            </div>
        </>
    )
}

export default galleryDemo