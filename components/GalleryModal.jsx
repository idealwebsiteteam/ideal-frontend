'use client'
import { Modal } from 'antd'
import React, { useState, useEffect } from 'react'
import ImageWithLoader from '@/components/ImageWithLoader';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs } from 'swiper/modules';

const GalleryModal = ({
    openGallery,
    handleCloseGallery,
    productBaseUrl
}) => {

    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [swiperRef, setSwiperRef] = useState(null);

    useEffect(() => {
        if (swiperRef && openGallery?.status) {
            swiperRef.slideTo(0);
        }
    }, [openGallery, swiperRef]);

    return (
        <Modal
            title='Image Gallery'
            open={openGallery?.status}
            onOk={handleCloseGallery}
            onCancel={handleCloseGallery}
            footer={null}
        >
            <>
                <Swiper
                    onSwiper={setSwiperRef}
                    style={{
                        // '--swiper-navigation-color': '#fff',
                        '--swiper-pagination-color': '#fff',
                    }}
                    spaceBetween={10}
                    initialSlide={0}
                    // slidesPerView={5}
                    thumbs={{ swiper: thumbsSwiper }}
                    modules={[Thumbs]}
                    className="mySwiper2"
                >

                    {
                        openGallery?.gallery?.map((val, index) => (
                            <SwiperSlide key={index}>
                                <div className='w-full relative mb-4'>
                                    <ImageWithLoader
                                        src={`${productBaseUrl}${val?.file_1200_x_1200}`}
                                        smSrc={`${productBaseUrl}${val?.file_200_x_200}`}
                                        className='w-full aspect-square object-contain '
                                    />
                                </div>
                            </SwiperSlide>
                        ))
                    }

                </Swiper>
                <Swiper
                    onSwiper={setThumbsSwiper}
                    spaceBetween={10}
                    slidesPerView={5}
                    watchSlidesProgress={true}
                    modules={[Navigation]}
                    className="mySwiper"
                >
                    {
                        openGallery?.gallery?.map((val, index) => (
                            <SwiperSlide key={index}>
                                <img
                                    src={`${productBaseUrl}${val?.file_200_x_200}`}
                                    alt="thumbline image"
                                    className='border border-gray-200 rounded-sm object-cover object-center w-[100px] h-[100px]'
                                />
                            </SwiperSlide>
                        ))
                    }

                </Swiper>
            </>
        </Modal>
    )
}

export default GalleryModal