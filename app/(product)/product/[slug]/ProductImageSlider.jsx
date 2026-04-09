"use client"
import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
// import { HeroVideoDialog } from '@/components/VideoDialog';
import { useSelector } from 'react-redux';
import dynamic from 'next/dynamic';
import { HeroVideoDialog } from '../../../../components/VideoDialog';

// const HeroVideoDialog = dynamic(() => import('../../../../components/VideoDialog'), {
//     ssr: false,
//     loading: () => <></>
// })
export default function ProductSlider({ imageArray }) {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);
    console.log("thumbsSwiper", thumbsSwiper)
    const [thumbHeight, setThumbHeight] = useState(100)

    const screenSize = useSelector(state => state?.ui?.screenSize)
    const isLgScreen = screenSize >= 1080
    const isMdScreen = screenSize >= 768
    const isSmScreen = screenSize >= 550

    const thumbRef = useRef(null)

    useEffect(() => {
        if (thumbRef.current) {
            setThumbHeight(thumbRef.current?.getBoundingClientRect().height)
            //    console.log("dfasdf dsfasddff dsfasdf",  thumbRef.current?.getBoundingClientRect().height)

        }
    }, [thumbRef])



    return (
        <div className="flex flex-col-reverse gap-4 w-full h-full">

            <div className="relative h-full">
                <div className="font-sans text-sm text-black m-0 p-0 h-full">
                    <div className='relative w-full h-4/5'>
                        <Swiper
                            // style={{
                            //     '--swiper-navigation-color': '#fff',
                            //     '--swiper-pagination-color': '#fff',
                            // }}
                            spaceBetween={10}
                            // navigation={true}
                            thumbs={{ swiper: thumbsSwiper }}
                            modules={[FreeMode, Navigation, Thumbs]}
                            className="w-full h-full mx-auto"
                            navigation={{
                                nextEl: ".custom-swiper-button-next",
                                prevEl: ".custom-swiper-button-prev",
                            }}
                            onSlideChange={(swiper) => {
                                setIsBeginning(swiper.isBeginning);
                                setIsEnd(swiper.isEnd);
                            }}
                        >
                            {imageArray?.map((img, index) => (
                                <SwiperSlide key={index} className="bg-cover bg-center text-center text-lg bg-white flex justify-center items-center">
                                    {img.type === 'image' ?
                                        <div className="h-full w-full object-cover bg-gray-100 rounded-lg overflow-hidden">
                                            <img
                                                src={img.originalSrc}
                                                alt={`Product view ${index + 1}`}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        : <>
                                            <HeroVideoDialog
                                                className="z-10"
                                                animationStyle="top-in-bottom-out"
                                                videoSrc={img.originalSrc}
                                                thumbnailSrc={img.ThumbSrc}
                                                thumbnailAlt="Hero Video"
                                            />
                                        </>
                                    }
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <button className={`custom-swiper-button-prev absolute bottom-3 right-10 md:bottom-6 md:right-20 z-10 text-white p-2 rounded-full ${isBeginning ? "opacity-50" : "opacity-100"}`}>
                            <svg className='size-8 md:size-12' viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M23.4375 18.75L17.1875 25M17.1875 25L23.4375 31.25M17.1875 25L32.8125 25M6.25 25C6.25 22.5377 6.73498 20.0995 7.67726 17.8247C8.61953 15.5498 10.0006 13.4829 11.7417 11.7418C13.4828 10.0007 15.5498 8.61954 17.8247 7.67726C20.0995 6.73498 22.5377 6.25 25 6.25C27.4623 6.25 29.9005 6.73498 32.1753 7.67726C34.4502 8.61953 36.5172 10.0007 38.2582 11.7418C39.9993 13.4828 41.3805 15.5498 42.3227 17.8247C43.265 20.0995 43.75 22.5377 43.75 25C43.75 29.9728 41.7746 34.7419 38.2583 38.2583C34.7419 41.7746 29.9728 43.75 25 43.75C20.0272 43.75 15.2581 41.7746 11.7418 38.2583C8.22544 34.7419 6.25 29.9728 6.25 25Z" stroke="white" stroke-width="3.125" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </button>
                        <button className={`custom-swiper-button-next absolute bottom-3 right-2 md:bottom-6 md:right-4 z-10 text-white p-2 rounded-full  ${isEnd ? "opacity-50" : "opacity-100"}`}>
                            <svg className='size-8 md:size-12' viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M26.5625 31.25L32.8125 25M32.8125 25L26.5625 18.75M32.8125 25H17.1875M43.75 25C43.75 27.4623 43.265 29.9005 42.3227 32.1753C41.3805 34.4502 39.9993 36.5172 38.2582 38.2582C36.5172 39.9993 34.4502 41.3805 32.1753 42.3227C29.9005 43.265 27.4623 43.75 25 43.75C22.5377 43.75 20.0995 43.265 17.8247 42.3227C15.5498 41.3805 13.4828 39.9993 11.7417 38.2582C10.0006 36.5172 8.61953 34.4502 7.67726 32.1753C6.73498 29.9005 6.25 27.4623 6.25 25C6.25 20.0272 8.22544 15.2581 11.7417 11.7417C15.2581 8.22544 20.0272 6.25 25 6.25C29.9728 6.25 34.7419 8.22544 38.2582 11.7417C41.7746 15.2581 43.75 20.0272 43.75 25Z" stroke="white" stroke-width="3.125" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </button>
                    </div>
                    <Swiper
                        onSwiper={setThumbsSwiper}
                        spaceBetween={8}
                        slidesPerView={isLgScreen ? 6 : 5}
                        freeMode={true}
                        watchSlidesProgress={true}
                        modules={[FreeMode, Navigation, Thumbs]} 
                        className="w-full h-1/5 box-border py-2 px-0 product-thumbnail-slider mt-4"
                    >
                        {imageArray?.map((img, index) => (
                            <SwiperSlide key={index} className="w-1/4 h-full bg-cover bg-center text-center text-lg bg-white flex justify-center items-center">
                                <div className="h-full rounded-lg overflow-hidden border-[3px] border-transparent hover:border-brand-primary cursor-pointer transition-all duration-300 ease-in-out">
                                    {img.type === 'image'
                                        ? <img
                                            src={img.ThumbSrc}
                                            alt={`Product thumbnail ${index + 1}`}
                                            className="h-full w-full aspect-square object-cover"
                                        />
                                        : <>
                                            <img
                                                src={img?.ThumbSrc}
                                                alt={`Product thumbnail ${index + 1}`}
                                                className="h-full w-full aspect-square object-cover"
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 text-white rounded-lg">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
                                                </svg>
                                            </div>
                                        </>
                                    }
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
            {/* Thumbnail Slider */}
            {/* <div className="!w-full">
                <Swiper
                    onSwiper={setThumbsSwiper}
                    // spaceBetween={8}
                    slidesPerView={5}
                    freeMode={true}
                    watchSlidesProgress={true}
                    modules={[FreeMode, Navigation, Thumbs]}
                    // direction={isMdScreen ? "vertical" : "horizontal"}
                    className="product-thumbnail-slider select-none !w-full"
                    ref={thumbRef}
                >
                    {imageArray?.map((img, index) => (
                        <SwiperSlide key={index} className="h-[120px] !w-[20%] object-cover">
                            <div className="h-full p-1 rounded-lg overflow-hidden border-[3px] border-transparent hover:border-brand-primary cursor-pointer transition-all duration-300 ease-in-out">
                                {img.type === 'image'
                                    ? <img
                                        src={img.ThumbSrc}
                                        alt={`Product thumbnail ${index + 1}`}
                                        className="h-full w-full aspect-square object-cover"
                                    />
                                    : <>
                                        <img
                                            src={img?.ThumbSrc}
                                            alt={`Product thumbnail ${index + 1}`}
                                            className="h-full w-full aspect-square object-cover"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 text-white rounded-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
                                            </svg>
                                        </div>
                                    </>
                                }
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div> */}

            {/* Main Slider */}
            {/* <div className="!w-full md:!flex-grow relative">
                <Swiper
                    spaceBetween={10}
                    thumbs={{ swiper: thumbsSwiper }}
                    modules={[FreeMode, Navigation, Thumbs]}
                    className="aspect-square rounded-lg !w-full"
                    style={{
                        maxHeight: isMdScreen ? `calc(100vh - 160px - ${thumbHeight}px)` : "auto",
                    }}
                    navigation={{
                        nextEl: ".custom-swiper-button-next",
                        prevEl: ".custom-swiper-button-prev",
                    }}
                    onSlideChange={(swiper) => {
                        setIsBeginning(swiper.isBeginning);
                        setIsEnd(swiper.isEnd);
                    }}
                >
                    {imageArray?.map((img, index) => (
                        <SwiperSlide key={index} className='!w-full'>
                            {img.type === 'image' ?
                                <div className="h-full w-full aspect-square object-cover bg-gray-100 rounded-lg overflow-hidden">
                                    <img
                                        src={img.originalSrc}
                                        alt={`Product view ${index + 1}`}
                                        className="h-full w-full aspect-square object-cover"
                                    />
                                </div>
                                : <>
                                    <HeroVideoDialog
                                        className="z-10"
                                        animationStyle="top-in-bottom-out"
                                        videoSrc={img.originalSrc}
                                        thumbnailSrc={img.ThumbSrc}
                                        thumbnailAlt="Hero Video"
                                    />
                                </>
                            }
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div> */}
        </div>
    );
}