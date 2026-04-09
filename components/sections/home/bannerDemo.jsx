"use client";
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';
import { useApi } from '@/hooks/useApi';
import { useQuery } from '@tanstack/react-query';
import checkFileType from '@/utils/checkFileImgOrVid';
import Link from 'next/link';
import { TextAnimate } from '@/components/animatedComp/textAnimations';
import { Collapse, Space } from 'antd';

const items = [
    {
        key: '1',
        label: (
            <Space style={{ display: 'flex', justifyContent: 'space-between', alignItems: "center", width: '100%' }}>
                <Space>
                    <svg width="38" height="35" viewBox="0 0 42 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M30.1875 14.9375H25.8097L29.4564 10.769C29.9276 10.2309 30.1875 9.53984 30.1875 8.82453V8.70312C30.1875 7.07497 28.8625 5.75 27.2344 5.75C25.6062 5.75 24.2812 7.07497 24.2812 8.70312V9.6875H25.5938V8.70312C25.5938 7.79816 26.3294 7.0625 27.2344 7.0625C28.1393 7.0625 28.875 7.79816 28.875 8.70312V8.82453C28.875 9.22222 28.7306 9.60547 28.4688 9.90472L24.2812 14.6908V16.25H30.1875V14.9375Z" fill="#5C5C5C" />
                        <path d="M35.4375 16.25H36.75V14.2812H38.0625V12.9688H36.75V5.75H35.0319L31.5 12.8139V14.2812H35.4375V16.25ZM32.8899 12.9688L35.4375 7.87363V12.9688H32.8899Z" fill="#5C5C5C" />
                        <path d="M33.0783 21.9115C37.7974 20.8838 41.3438 16.6785 41.3438 11.6562C41.3438 5.86681 36.6332 1.15625 30.8438 1.15625C25.8215 1.15625 21.6162 4.70263 20.5885 9.42172C19.4303 9.16709 18.2483 9.03125 17.0625 9.03125C8.01609 9.03125 0.65625 16.3911 0.65625 25.4375C0.65625 34.4839 8.01609 41.8438 17.0625 41.8438C26.1089 41.8438 33.4688 34.4839 33.4688 25.4375C33.4688 24.2517 33.3329 23.0697 33.0783 21.9115ZM30.8438 2.46875C35.91 2.46875 40.0312 6.59 40.0312 11.6562C40.0312 16.7225 35.91 20.8438 30.8438 20.8438C25.7775 20.8438 21.6562 16.7225 21.6562 11.6562C21.6562 6.59 25.7775 2.46875 30.8438 2.46875ZM29.5057 24.7812H28.2188V26.0938H29.4978C29.3436 29.0364 28.1695 31.7067 26.3169 33.764L25.4146 32.8617L24.4867 33.7896L25.389 34.6919C23.3317 36.5452 20.6614 37.7186 17.7188 37.8728V36.5938H16.4062V37.8728C13.4636 37.7186 10.7933 36.5445 8.736 34.6919L9.63834 33.7896L8.71041 32.8617L7.80806 33.764C5.95481 31.7067 4.78144 29.0364 4.62722 26.0938H5.90625V24.7812H4.62722C4.78144 21.8386 5.95547 19.1683 7.80806 17.111L8.71041 18.0133L9.63834 17.0854L8.736 16.1831C10.7933 14.3298 13.4636 13.1564 16.4062 13.0022V14.2812H17.7188V12.9943C18.6624 13.0442 19.5969 13.203 20.5111 13.4668C21.2697 17.8053 24.694 21.2296 29.0332 21.9889C29.2963 22.9031 29.4551 23.8376 29.5057 24.7812ZM17.0625 40.5312C8.73928 40.5312 1.96875 33.7607 1.96875 25.4375C1.96875 17.1143 8.73928 10.3438 17.0625 10.3438C18.1821 10.3438 19.2983 10.4757 20.391 10.7224C20.3634 11.0308 20.3438 11.3413 20.3438 11.6562C20.3438 11.7934 20.3588 11.9273 20.3641 12.0638C19.2813 11.7954 18.1748 11.6562 17.0625 11.6562C9.46378 11.6562 3.28125 17.8388 3.28125 25.4375C3.28125 33.0362 9.46378 39.2188 17.0625 39.2188C24.6612 39.2188 30.8438 33.0362 30.8438 25.4375C30.8438 24.3252 30.7046 23.2187 30.4362 22.1359C30.5727 22.1412 30.7066 22.1562 30.8438 22.1562C31.1588 22.1562 31.4692 22.1366 31.7776 22.109C32.0243 23.2017 32.1562 24.3179 32.1562 25.4375C32.1562 33.7607 25.3857 40.5312 17.0625 40.5312Z" fill="#5C5C5C" />
                        <path d="M19.0312 25.4375C19.0312 24.5831 18.4807 23.8612 17.7188 23.5895V15.5938H16.4062V23.5895C15.6443 23.8612 15.0938 24.5831 15.0938 25.4375C15.0938 26.5229 15.9771 27.4063 17.0625 27.4063C17.3657 27.4063 17.6492 27.3321 17.9058 27.2087L22.5048 31.8077L23.4327 30.8798L18.8337 26.2808C18.9571 26.0242 19.0312 25.7407 19.0312 25.4375ZM16.4062 25.4375C16.4062 25.0753 16.7003 24.7813 17.0625 24.7813C17.4248 24.7813 17.7188 25.0753 17.7188 25.4375C17.7188 25.7998 17.4248 26.0938 17.0625 26.0938C16.7003 26.0938 16.4062 25.7998 16.4062 25.4375Z" fill="#5C5C5C" />
                        <path d="M36.75 23.4688C35.6646 23.4688 34.7813 24.3521 34.7813 25.4375C34.7813 26.2585 35.2872 26.9626 36.0032 27.2573C35.5917 31.578 33.707 35.6448 30.6534 38.7594L31.5906 39.6781C34.8712 36.3326 36.8891 31.9587 37.3163 27.3131C38.1248 27.0683 38.7188 26.3254 38.7188 25.4375C38.7188 24.3521 37.8354 23.4688 36.75 23.4688ZM36.75 26.0938C36.3878 26.0938 36.0938 25.7998 36.0938 25.4375C36.0938 25.0753 36.3878 24.7812 36.75 24.7812C37.1123 24.7812 37.4063 25.0753 37.4063 25.4375C37.4063 25.7998 37.1123 26.0938 36.75 26.0938Z" fill="#5C5C5C" />
                        <path d="M4.12317 11.481C7.17998 8.64537 11.1129 6.90172 15.2459 6.50731C15.5439 7.21803 16.2454 7.71875 17.0624 7.71875C18.1479 7.71875 19.0312 6.83544 19.0312 5.75C19.0312 4.66456 18.1479 3.78125 17.0624 3.78125C16.1752 3.78125 15.4317 4.37516 15.1869 5.18366C10.7434 5.59316 6.5152 7.47331 3.23132 10.519L4.12317 11.481ZM17.0624 5.09375C17.4247 5.09375 17.7187 5.38775 17.7187 5.75C17.7187 6.11225 17.4247 6.40625 17.0624 6.40625C16.7002 6.40625 16.4062 6.11225 16.4062 5.75C16.4062 5.38775 16.7002 5.09375 17.0624 5.09375Z" fill="#5C5C5C" />
                    </svg>
                    <span>24/7 Customer Support</span> {/* Heading */}
                </Space>
            </Space>
        ),
        children: <p>Around the clock brew-tiful support available whenever you need it.</p>,
    },
    {
        key: '2',
        label: (
            <Space style={{ display: 'flex', justifyContent: 'space-between', alignItems: "center", width: '100%' }}>
                <Space>
                    <svg width="37" height="35" viewBox="0 0 42 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15.75 22.8125L19.6875 26.75L26.25 17.5625M21 5.24951C17.0375 9.01242 11.7605 11.0763 6.29651 11C5.60147 13.1175 5.24821 15.3321 5.25001 17.5608C5.25001 27.3468 11.942 35.5683 21 37.901C30.058 35.57 36.75 27.3485 36.75 17.5625C36.75 15.27 36.3825 13.0633 35.7035 10.9983H35.4375C29.8445 10.9983 24.7625 8.81426 21 5.24951Z" stroke="#5C5C5C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>100% Secure Payments</span>
                </Space>
            </Space>
        ),
        children: <p>Pay confidently— your payment is as secure as your espresso cup.</p>,
    },


];

const secItems = [
    // {
    //     key: '1',
    //     label: (
    //         <Space style={{ display: 'flex', justifyContent: 'space-between', alignItems: "center", width: '100%' }}>
    //             <Space>
    //                 <svg width="37" height="35" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
    //                     <path d="M14.7812 37.625V28.8906C14.7812 27.778 15.6842 26.875 16.7969 26.875H20.8281C21.9407 26.875 22.8437 27.778 22.8437 28.8906V37.625M22.8437 37.625H30.9062V6.35146M22.8437 37.625H36.2812V19.2604M30.9062 6.35146L33.5937 5.375M30.9062 6.35146L12.0937 13.1938M36.2812 19.2604L30.9062 17.4687M36.2812 19.2604L38.9687 20.1562M4.03125 37.625H6.71875M6.71875 37.625H38.9687M6.71875 37.625V5.375H12.0937V13.1938M4.03125 16.125L12.0937 13.1938" stroke="#5C5C5C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    //                 </svg>
    //                 <span>On site training</span>
    //             </Space>
    //         </Space>
    //     ),
    //     children: <p>Receive expert-led on-site training sessions right at your location.</p>,
    // },
    {
        key: '3',
        label: (
            <Space style={{ display: 'flex', justifyContent: 'space-between', alignItems: "center", width: '100%' }}>
                <Space>
                    <svg width="38" height="35" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.4608 27.1796L30.9062 37.625C31.8021 38.4922 33.0029 38.9725 34.2496 38.9624C35.4964 38.9523 36.6893 38.4525 37.5709 37.5709C38.4525 36.6893 38.9523 35.4964 38.9624 34.2496C38.9725 33.0029 38.4922 31.8021 37.625 30.9062L27.0954 20.3766M20.4608 27.1796L24.9328 21.7508C25.5008 21.0628 26.2587 20.6292 27.0972 20.3784C28.0826 20.0846 29.1809 20.0416 30.22 20.1276C31.6208 20.2479 33.0287 19.9998 34.304 19.4079C35.5792 18.816 36.6776 17.901 37.49 16.7535C38.3024 15.6061 38.8006 14.2661 38.9353 12.8667C39.0699 11.4672 38.8362 10.0569 38.2575 8.77558L32.388 14.6469C31.406 14.4198 30.5074 13.9215 29.7947 13.2088C29.082 12.4961 28.5838 11.5976 28.3567 10.6156L34.2262 4.74612C32.9449 4.16735 31.5346 3.93368 30.1351 4.06831C28.7356 4.20293 27.3957 4.70117 26.2483 5.51358C25.1008 6.32599 24.1858 7.42433 23.5939 8.69961C23.002 9.97489 22.7539 11.3828 22.8742 12.7835C23.0372 14.7114 22.747 16.8399 21.2545 18.069L21.0718 18.2212M20.4608 27.1796L12.1206 37.3079C11.7164 37.8006 11.2135 38.2032 10.6443 38.4898C10.0751 38.7765 9.45213 38.9407 8.81559 38.9721C8.17905 39.0034 7.543 38.9011 6.94838 38.6718C6.35377 38.4424 5.81375 38.0911 5.36311 37.6405C4.91246 37.1898 4.56116 36.6498 4.33183 36.0552C4.10249 35.4606 4.00019 34.8245 4.03152 34.188C4.06285 33.5514 4.22711 32.9285 4.51373 32.3593C4.80035 31.7901 5.20298 31.2872 5.6957 30.883L17.9453 20.7959L10.587 13.4375H8.0625L4.03124 6.71875L6.71875 4.03125L13.4375 8.0625V10.587L21.07 18.2195L17.9435 20.7941M32.9219 32.9219L28.2187 28.2187M8.72004 34.2656H8.73437V34.28H8.72004V34.2656Z" stroke="#5C5C5C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>After-Sales Services</span>
                </Space>
            </Space>
        ),
        children: <p>We offer hassle-free after-sales services and expert-led on-site training for your ideal coffee moments.</p>,
    },
    {
        key: '2',
        label: (
            <Space style={{ display: 'flex', justifyContent: 'space-between', alignItems: "center", width: '100%' }}>
                <Space>
                    <img src="/images/demo/icon.png" alt="" className='w-[30px] h-[35px] object-contain' />
                    <span>Customizable Coffee Menu</span>
                </Space>
            </Space>
        ),
        children: <p>Our industry experts design a customised menu for your cafe, that caters to your customers' preferences.</p>,
    },
];
function BannerDemo() {
    // api logic start here
    const postApi = () => useApi('get', '/home-slider-list');

    const { data: sliderData, isLoading } = useQuery({
        queryKey: ['carouselData'],
        queryFn: postApi
    })


    return (
        <>
            <div className='banner_home'>
                {isLoading
                    ? <>
                        <div className="animate-pulse bg-gray-300 w-full h-[70vh]"></div>
                    </>
                    : <Swiper
                        modules={[Pagination, Autoplay]}
                        // navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        loop={true}
                        className="w-full"
                    >
                        {sliderData?.data?.map((slide, index) => (
                            <SwiperSlide key={slide?.id}>
                                <Link className="relative" href={slide?.button_link || "/"}>
                                    {checkFileType(slide.image) === "Image" ? (
                                        <img
                                            src={sliderData?.path + slide?.image}
                                            alt="banner01"
                                            className="w-full object-cover hidden md:block"
                                        />
                                    ) : (
                                        <video
                                            className="w-full object-cover hidden md:block"
                                            src={sliderData?.path + slide?.image}
                                            controls={false}
                                            autoPlay
                                            muted
                                            loop
                                        />
                                    )}

                                    {/* Mobile Image: Hidden on LG screens, visible on smaller screens */}
                                    {checkFileType(slide.mob_img) === "Image" ? (
                                        <img
                                            src={sliderData?.path + slide?.mob_img}
                                            alt="banner01"
                                            className="w-full object-cover md:hidden block mob"
                                        />
                                    ) : (
                                        <video
                                            className="w-full object-cover md:hidden block mob"
                                            src={sliderData?.path + slide?.mob_img}
                                            controls={false}
                                            autoPlay
                                            muted
                                            loop
                                        />
                                    )}

                                    {/* Content Section: Visible only on LG screens and above */}
                                    {/* <div className="absolute inset-0 items-center bg-black bg-opacity-50 hidden lg:flex">
                                        <div className="text-left text-white p-4 lg:pl-20 lg:pt-20 w-full max-w-2xl">
                                            <TextAnimate once={true} animation="blurInUp" by="word" as={index === 0 ? "h1" : "h2"} className="main-heading mid font-normal">
                                                {slide?.title}
                                            </TextAnimate>

                                            <TextAnimate once={true} animation="blurInUp" delay={2.5} by="word" as="p" className="mt-6 text-sm lg:text-xl font-light">
                                                {slide?.sub_title}
                                            </TextAnimate>

                                            <Link href={slide?.button_link || "/commercial-coffee-machines"}>
                                                <button className="mt-10 px-6 py-4 bg-white text-black font-semibold rounded-full text-sm">
                                                    {slide?.button_name || "See Our Products"}
                                                </button>
                                            </Link>
                                        </div>
                                    </div> */}
                                </Link>

                            </SwiperSlide>
                        ))}
                        {/* <SwiperSlide>
                            <div className="relative">
                                <img
                                    src="/images/demo/banner1.png"
                                    alt="banner01"
                                    className="w-full h-[75vh] min-h-[500px] object-cover"
                                />
                                <div className="absolute inset-0 flex items-center bg-black bg-opacity-50">
                                    <div className="text-left text-white pl-20 w-full max-w-2xl">
                                        <h1 className="main-title mid font-normal">
                                            Commercial Machines
                                        </h1>
                                        <p className="mt-6 text-xl font-light">
                                            Built for high-demand, keep up with the rush and still wow every client!
                                        </p>
                                        <button className="mt-10 px-6 py-4 bg-white text-black font-semibold rounded-full text-sm">
                                            Shop Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="relative">
                                <img
                                    src="/images/demo/banner3.png"
                                    alt="banner01"
                                    className="w-full h-[75vh] min-h-[500px] object-cover"
                                />
                                <div className="absolute inset-0 flex items-center bg-black bg-opacity-50">
                                    <div className="text-left text-white pl-20 w-full max-w-2xl">
                                        <h1 className="text-[52px] font-normal">
                                            Capsules
                                        </h1>
                                        <p className="mt-6 text-xl font-light">
                                            Sourced from coffee's roots to your cup coffee-nnect with the richness of every bean.
                                        </p>
                                        <button className="mt-10 px-6 py-4 bg-white text-black font-semibold rounded-full text-sm">
                                            Shop Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="relative">
                                <img
                                    src="/images/demo/banner2.png"
                                    alt="banner01"
                                    className="w-full h-[75vh] min-h-[500px] object-cover"
                                />
                                <div className="absolute inset-0 flex items-center bg-black bg-opacity-50">
                                    <div className="text-left text-white pl-20 w-full max-w-2xl">
                                        <h1 className="text-[52px] font-normal">
                                            Domestic Machines
                                        </h1>
                                        <p className="mt-6 text-xl font-light">
                                            Experience the luxury of cafe coffee in the comfort of your own home!
                                        </p>
                                        <button className="mt-10 px-6 py-4 bg-white text-black font-semibold rounded-full text-sm">
                                            Shop Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide> */}
                    </Swiper>
                }

            </div>
            <div className='overflow-auto shadow-[0px_1px_5px_0px_rgba(0,0,0,0.15)] hidden lg:block'>
                <div className='flex items-center gap-2 px-4'>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{
                            opacity: 1,
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.0
                        }}
                        className='flex gap-3 items-start p-2'>
                        <svg width="72" height="65" viewBox="0 0 42 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M30.1875 14.9375H25.8097L29.4564 10.769C29.9276 10.2309 30.1875 9.53984 30.1875 8.82453V8.70312C30.1875 7.07497 28.8625 5.75 27.2344 5.75C25.6062 5.75 24.2812 7.07497 24.2812 8.70312V9.6875H25.5938V8.70312C25.5938 7.79816 26.3294 7.0625 27.2344 7.0625C28.1393 7.0625 28.875 7.79816 28.875 8.70312V8.82453C28.875 9.22222 28.7306 9.60547 28.4688 9.90472L24.2812 14.6908V16.25H30.1875V14.9375Z" fill="#5C5C5C" />
                            <path d="M35.4375 16.25H36.75V14.2812H38.0625V12.9688H36.75V5.75H35.0319L31.5 12.8139V14.2812H35.4375V16.25ZM32.8899 12.9688L35.4375 7.87363V12.9688H32.8899Z" fill="#5C5C5C" />
                            <path d="M33.0783 21.9115C37.7974 20.8838 41.3438 16.6785 41.3438 11.6562C41.3438 5.86681 36.6332 1.15625 30.8438 1.15625C25.8215 1.15625 21.6162 4.70263 20.5885 9.42172C19.4303 9.16709 18.2483 9.03125 17.0625 9.03125C8.01609 9.03125 0.65625 16.3911 0.65625 25.4375C0.65625 34.4839 8.01609 41.8438 17.0625 41.8438C26.1089 41.8438 33.4688 34.4839 33.4688 25.4375C33.4688 24.2517 33.3329 23.0697 33.0783 21.9115ZM30.8438 2.46875C35.91 2.46875 40.0312 6.59 40.0312 11.6562C40.0312 16.7225 35.91 20.8438 30.8438 20.8438C25.7775 20.8438 21.6562 16.7225 21.6562 11.6562C21.6562 6.59 25.7775 2.46875 30.8438 2.46875ZM29.5057 24.7812H28.2188V26.0938H29.4978C29.3436 29.0364 28.1695 31.7067 26.3169 33.764L25.4146 32.8617L24.4867 33.7896L25.389 34.6919C23.3317 36.5452 20.6614 37.7186 17.7188 37.8728V36.5938H16.4062V37.8728C13.4636 37.7186 10.7933 36.5445 8.736 34.6919L9.63834 33.7896L8.71041 32.8617L7.80806 33.764C5.95481 31.7067 4.78144 29.0364 4.62722 26.0938H5.90625V24.7812H4.62722C4.78144 21.8386 5.95547 19.1683 7.80806 17.111L8.71041 18.0133L9.63834 17.0854L8.736 16.1831C10.7933 14.3298 13.4636 13.1564 16.4062 13.0022V14.2812H17.7188V12.9943C18.6624 13.0442 19.5969 13.203 20.5111 13.4668C21.2697 17.8053 24.694 21.2296 29.0332 21.9889C29.2963 22.9031 29.4551 23.8376 29.5057 24.7812ZM17.0625 40.5312C8.73928 40.5312 1.96875 33.7607 1.96875 25.4375C1.96875 17.1143 8.73928 10.3438 17.0625 10.3438C18.1821 10.3438 19.2983 10.4757 20.391 10.7224C20.3634 11.0308 20.3438 11.3413 20.3438 11.6562C20.3438 11.7934 20.3588 11.9273 20.3641 12.0638C19.2813 11.7954 18.1748 11.6562 17.0625 11.6562C9.46378 11.6562 3.28125 17.8388 3.28125 25.4375C3.28125 33.0362 9.46378 39.2188 17.0625 39.2188C24.6612 39.2188 30.8438 33.0362 30.8438 25.4375C30.8438 24.3252 30.7046 23.2187 30.4362 22.1359C30.5727 22.1412 30.7066 22.1562 30.8438 22.1562C31.1588 22.1562 31.4692 22.1366 31.7776 22.109C32.0243 23.2017 32.1562 24.3179 32.1562 25.4375C32.1562 33.7607 25.3857 40.5312 17.0625 40.5312Z" fill="#5C5C5C" />
                            <path d="M19.0312 25.4375C19.0312 24.5831 18.4807 23.8612 17.7188 23.5895V15.5938H16.4062V23.5895C15.6443 23.8612 15.0938 24.5831 15.0938 25.4375C15.0938 26.5229 15.9771 27.4063 17.0625 27.4063C17.3657 27.4063 17.6492 27.3321 17.9058 27.2087L22.5048 31.8077L23.4327 30.8798L18.8337 26.2808C18.9571 26.0242 19.0312 25.7407 19.0312 25.4375ZM16.4062 25.4375C16.4062 25.0753 16.7003 24.7813 17.0625 24.7813C17.4248 24.7813 17.7188 25.0753 17.7188 25.4375C17.7188 25.7998 17.4248 26.0938 17.0625 26.0938C16.7003 26.0938 16.4062 25.7998 16.4062 25.4375Z" fill="#5C5C5C" />
                            <path d="M36.75 23.4688C35.6646 23.4688 34.7813 24.3521 34.7813 25.4375C34.7813 26.2585 35.2872 26.9626 36.0032 27.2573C35.5917 31.578 33.707 35.6448 30.6534 38.7594L31.5906 39.6781C34.8712 36.3326 36.8891 31.9587 37.3163 27.3131C38.1248 27.0683 38.7188 26.3254 38.7188 25.4375C38.7188 24.3521 37.8354 23.4688 36.75 23.4688ZM36.75 26.0938C36.3878 26.0938 36.0938 25.7998 36.0938 25.4375C36.0938 25.0753 36.3878 24.7812 36.75 24.7812C37.1123 24.7812 37.4063 25.0753 37.4063 25.4375C37.4063 25.7998 37.1123 26.0938 36.75 26.0938Z" fill="#5C5C5C" />
                            <path d="M4.12317 11.481C7.17998 8.64537 11.1129 6.90172 15.2459 6.50731C15.5439 7.21803 16.2454 7.71875 17.0624 7.71875C18.1479 7.71875 19.0312 6.83544 19.0312 5.75C19.0312 4.66456 18.1479 3.78125 17.0624 3.78125C16.1752 3.78125 15.4317 4.37516 15.1869 5.18366C10.7434 5.59316 6.5152 7.47331 3.23132 10.519L4.12317 11.481ZM17.0624 5.09375C17.4247 5.09375 17.7187 5.38775 17.7187 5.75C17.7187 6.11225 17.4247 6.40625 17.0624 6.40625C16.7002 6.40625 16.4062 6.11225 16.4062 5.75C16.4062 5.38775 16.7002 5.09375 17.0624 5.09375Z" fill="#5C5C5C" />
                        </svg>
                        <div className=''>
                            <h4 className='whitespace-nowrap'>24/7 Customer Support</h4>
                            <span className='text-[12px] font-light'>Around the clock brew-tiful support available whenever you need it.</span>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{
                            opacity: 1,
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.4
                        }}
                        className='w-[1.5px] h-[80px] bg-gray-300' />
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{
                            opacity: 1,
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.1
                        }}
                        className='flex gap-3 items-start p-2'>
                        <svg width="72" height="65" viewBox="0 0 42 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.75 22.8125L19.6875 26.75L26.25 17.5625M21 5.24951C17.0375 9.01242 11.7605 11.0763 6.29651 11C5.60147 13.1175 5.24821 15.3321 5.25001 17.5608C5.25001 27.3468 11.942 35.5683 21 37.901C30.058 35.57 36.75 27.3485 36.75 17.5625C36.75 15.27 36.3825 13.0633 35.7035 10.9983H35.4375C29.8445 10.9983 24.7625 8.81426 21 5.24951Z" stroke="#5C5C5C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                        <div className=''>
                            <h4 className='whitespace-nowrap'>100% Secure Payments</h4>
                            <span className='text-[12px] font-light'>Pay confidently— your payment is as secure as your espresso cup.</span>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{
                            opacity: 1,
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.4
                        }}
                        className='w-[1.5px] h-[80px] bg-gray-300' />
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{
                            opacity: 1,
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.2
                        }}
                        className='flex gap-3 p-2 items-start'>
                        <svg width="72" height="65" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20.4608 27.1796L30.9062 37.625C31.8021 38.4922 33.0029 38.9725 34.2496 38.9624C35.4964 38.9523 36.6893 38.4525 37.5709 37.5709C38.4525 36.6893 38.9523 35.4964 38.9624 34.2496C38.9725 33.0029 38.4922 31.8021 37.625 30.9062L27.0954 20.3766M20.4608 27.1796L24.9328 21.7508C25.5008 21.0628 26.2587 20.6292 27.0972 20.3784C28.0826 20.0846 29.1809 20.0416 30.22 20.1276C31.6208 20.2479 33.0287 19.9998 34.304 19.4079C35.5792 18.816 36.6776 17.901 37.49 16.7535C38.3024 15.6061 38.8006 14.2661 38.9353 12.8667C39.0699 11.4672 38.8362 10.0569 38.2575 8.77558L32.388 14.6469C31.406 14.4198 30.5074 13.9215 29.7947 13.2088C29.082 12.4961 28.5838 11.5976 28.3567 10.6156L34.2262 4.74612C32.9449 4.16735 31.5346 3.93368 30.1351 4.06831C28.7356 4.20293 27.3957 4.70117 26.2483 5.51358C25.1008 6.32599 24.1858 7.42433 23.5939 8.69961C23.002 9.97489 22.7539 11.3828 22.8742 12.7835C23.0372 14.7114 22.747 16.8399 21.2545 18.069L21.0718 18.2212M20.4608 27.1796L12.1206 37.3079C11.7164 37.8006 11.2135 38.2032 10.6443 38.4898C10.0751 38.7765 9.45213 38.9407 8.81559 38.9721C8.17905 39.0034 7.543 38.9011 6.94838 38.6718C6.35377 38.4424 5.81375 38.0911 5.36311 37.6405C4.91246 37.1898 4.56116 36.6498 4.33183 36.0552C4.10249 35.4606 4.00019 34.8245 4.03152 34.188C4.06285 33.5514 4.22711 32.9285 4.51373 32.3593C4.80035 31.7901 5.20298 31.2872 5.6957 30.883L17.9453 20.7959L10.587 13.4375H8.0625L4.03124 6.71875L6.71875 4.03125L13.4375 8.0625V10.587L21.07 18.2195L17.9435 20.7941M32.9219 32.9219L28.2187 28.2187M8.72004 34.2656H8.73437V34.28H8.72004V34.2656Z" stroke="#5C5C5C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className=''>
                            <h4 className='whitespace-nowrap'>After-Sales Services</h4>
                            <span className='text-[12px] font-light'>We offer hassle-free after-sales services and expert-led on-site training for your ideal coffee moments.</span>
                        </div>
                    </motion.div>
                    {/* <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{
                            opacity: 1,
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.4
                        }}
                        className='w-[1.5px] h-[80px] bg-gray-300' />
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{
                            opacity: 1,
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.3
                        }}
                        className='flex gap-3 items-start p-2'>
                        <svg width="72" height="65" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14.7812 37.625V28.8906C14.7812 27.778 15.6842 26.875 16.7969 26.875H20.8281C21.9407 26.875 22.8437 27.778 22.8437 28.8906V37.625M22.8437 37.625H30.9062V6.35146M22.8437 37.625H36.2812V19.2604M30.9062 6.35146L33.5937 5.375M30.9062 6.35146L12.0937 13.1938M36.2812 19.2604L30.9062 17.4687M36.2812 19.2604L38.9687 20.1562M4.03125 37.625H6.71875M6.71875 37.625H38.9687M6.71875 37.625V5.375H12.0937V13.1938M4.03125 16.125L12.0937 13.1938" stroke="#5C5C5C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className=''>
                            <h4 className='whitespace-nowrap'>On site training</h4>
                            <span className='text-[12px] font-light'>Receive expert-led on-site training sessions right at your location.</span>
                        </div>
                    </motion.div> */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{
                            opacity: 1,
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.4
                        }}
                        className='w-[1.5px] h-[80px] bg-gray-300' />
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{
                            opacity: 1,
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.4
                        }}
                        className='flex gap-3 p-2 items-center'>
                        <img src="/images/demo/icon.png" alt="" className='w-[50px] h-[50px] object-contain' />
                        <div className='w-1/2 flex-grow'>
                            <h4 className='whitespace-nowrap'>Customisable Coffee Menu</h4>
                            <span className='text-[12px] font-light'>Our industry experts design a customised menu for your cafe, that caters to your customers' preferences.</span>
                        </div>
                    </motion.div>
                </div>
            </div>
            <div className='lg:hidden grid grid-cols-1 items-start md:grid-cols-2 phone_designaccordain'>
                <Collapse collapsible="header" items={items} />
                <Collapse collapsible="header" items={secItems} />
            </div>
        </>
    );
}

export default BannerDemo;
