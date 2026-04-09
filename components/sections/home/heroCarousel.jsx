"use client"

import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { AnimatePresence, motion } from 'framer-motion';
import 'swiper/swiper-bundle.css';
import { useFetchData } from '@/hooks/useFetchData';

const HomeCarousel = () => {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const videoRef = useRef(null)

    const { queryData: carouselData, isLoading } = useFetchData('get', '/home-slider-list', 'carouseldata')


    // handle slide change
    const handleSlideChange = (swiper) => {
        setCurrentSlideIndex(swiper.activeIndex);
    };
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play()
        }
    }, [])

    function checkFileType(filename) {
        // Define arrays of image and video file extensions
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff'];
        const videoExtensions = ['.mp4', '.mov', '.avi', '.mkv', '.flv', '.wmv'];

        // Convert the filename to lower case to make the check case insensitive
        const lowerFilename = filename.toLowerCase();

        // Check for image extensions
        for (const ext of imageExtensions) {
            if (lowerFilename.endsWith(ext)) {
                return 'Image';
            }
        }

        // Check for video extensions
        for (const ext of videoExtensions) {
            if (lowerFilename.endsWith(ext)) {
                return 'Video';
            }
        }

        return 'Unknown';
    }

    return (
        <section className='home_img_slider'>
            <Swiper
                pagination={{ clickable: true }}
                modules={[Pagination, Autoplay]}
                className="hero-carousel"
                onSlideChange={handleSlideChange}
                autoPlay={{
                    delay: 8000,
                    disableOnInteraction: false,
                }}
            >
                {carouselData?.data?.map((item, i) => (
                    <SwiperSlide key={i}>
                        {checkFileType(item.image) === 'Image'
                            ? <div className='heroBanner' style={{ backgroundImage: `URL(https://api.growthgrids.com/idealcoffeemachine_staging/uploads/slider/${item.image})` }}>
                                <AnimatePresence>
                                    {currentSlideIndex === i && (
                                        <div className='hero-container mt-16'>
                                            <div className="relative text-2xl after:absolute after:w-20 after:h-[1px] after:bg-white after:content-[''] after:-left-24 after:top-2/4 after:-translate-y-2/4 before:absolute before:w-20 before:h-[1px] before:bg-white before:content-[''] before:-right-24 before:top-2/4 before:-translate-y-2/4 w-fit mx-auto">IDEAL</div>
                                            <motion.h1
                                                initial={{ x: -250, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                exit={{ x: 250, opacity: 0 }}
                                                transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
                                                className='main-heading mt-8 mb-10 leading-[110%]'
                                            >
                                                {item.title}
                                            </motion.h1>
                                            <motion.p
                                                initial={{ x: -250, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                exit={{ x: 250, opacity: 0 }}
                                                transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
                                                className='mb-20 text-base lg:text-xl px-0 2xl:px-28'
                                            >{item.sub_title}</motion.p>
                                            <motion.a
                                                href='/commercial-coffee-machines'
                                                initial={{ y: 150, opacity: 0 }}
                                                animate={{ y: 0, opacity: 1 }}
                                                exit={{ y: -150, opacity: 0 }}
                                                transition={{ duration: 0.5, delay: 0.6, type: 'spring' }}
                                                className='btn_one mx-auto w-fit'
                                            >
                                                {item?.button_name || "See Our Products"}
                                            </motion.a>
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                            : checkFileType(item.image) === 'Video'
                                ? <div className='heroBanner heroVideo'>
                                    <video
                                        className="w-full h-screen absolute inset-0 z-0 object-cover"
                                        src={`https://api.growthgrids.com/idealcoffeemachine_staging/uploads/slider/${item.image}`}
                                        controls={false}
                                        autoPlay
                                        ref={videoRef}
                                        muted
                                        loop />
                                    <AnimatePresence>
                                        <div className='hero-container mt-16 relative z-10'>
                                            <div className="relative text-2xl after:absolute after:w-20 after:h-[1px] after:bg-white after:content-[''] after:-left-24 after:top-2/4 after:-translate-y-2/4 before:absolute before:w-20 before:h-[1px] before:bg-white before:content-[''] before:-right-24 before:top-2/4 before:-translate-y-2/4 w-fit mx-auto">IDEAL</div>
                                            <motion.h1
                                                initial={{ x: -250, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                exit={{ x: 250, opacity: 0 }}
                                                transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
                                                className='main-heading mt-8 mb-10 leading-[110%]'
                                            >
                                                {item.title}
                                            </motion.h1>
                                            <motion.p
                                                initial={{ x: -250, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                exit={{ x: 250, opacity: 0 }}
                                                transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
                                                className='mb-20 text-base lg:text-xl px-0 2xl:px-28'
                                            >{item.sub_title}</motion.p>
                                            <motion.a
                                                href='/commercial-coffee-machines'
                                                initial={{ y: 150, opacity: 0 }}
                                                animate={{ y: 0, opacity: 1 }}
                                                exit={{ y: -150, opacity: 0 }}
                                                transition={{ duration: 0.5, delay: 0.6, type: 'spring' }}
                                                className='btn_one mx-auto w-fit'
                                            >
                                                {item?.button_name || "See Our Products"}
                                            </motion.a>
                                        </div>
                                    </AnimatePresence>
                                </div>
                                : <></>
                        }

                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default HomeCarousel;
