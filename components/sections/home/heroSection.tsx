"use client"

import { useApi } from "@/hooks/useApi";
import { useQuery } from "@tanstack/react-query";
import { Button } from "antd";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import checkFileType from '@/utils/checkFileImgOrVid'
import Link from "next/link";

interface ProductCardProps {
    title: string;
    buttonText: string;
    imageSrc: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ title, buttonText, imageSrc }) => (
    <div className="relative p-4 rounded-2xl bg-[#E7CFB3] bg-opacity-50">
        <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex flex-col sm:w-1/2 grow">
                <div className="flex relative flex-col gap-4 justify-between h-full w-full max-w-full sm:max-w-md p-4">
                    <h3 className="main-heading mid text-brand-primary capitalize">{title}</h3>
                    <Link href="/commercial-coffee-machines" className="flex gap-0">
                        <div className="px-12 py-3 text-lg bg-white rounded-full text-black">
                            Visit
                        </div>
                        <div className="h-full p-3.5 aspect-square flex justify-center items-center bg-white rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                            </svg>
                        </div>
                    </Link>
                    {/* <ActionButton text={buttonText} icon="https://cdn.builder.io/api/v1/image/assets/766be46e9945400fb0d82367510acded/3031dd6f07ed024763af6298e6806e89727bb2da44b11f15f1e89d71d2e2f276?apiKey=766be46e9945400fb0d82367510acded&" /> */}
                </div>
            </div>
            <img
                loading="lazy"
                src={imageSrc}
                alt="Commercial coffee machine showcase"
                className="w-full sm:h-[250px] sm:w-auto rounded-xl"
            />
        </div>
    </div>
);

const HeroSection: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null)
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play()
        }
    }, [])

    // api logic start here
    const postApi = () => useApi('get', '/home-slider-list');

    const { data: sliderData, isLoading } = useQuery({
        queryKey: ['carouselData'],
        queryFn: postApi
    })

    const categoryApi = () => useApi('get', '/shop-by-category-list')

    const { data: categoryData, isLoading: isCategoryDataLoading, isSuccess: isCategorySuccess } = useQuery({
        queryKey: ['categoryData'],
        queryFn: categoryApi
    })

    console.log("Category Data", categoryData)
    // api logic end here


    // slider logic start here
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };
    const swipeConfidenceThreshold = 10000;
    const swipePower = (offset: number, velocity: number) => {
        return Math.abs(offset) * velocity;
    };
    const paginate = (newDirection: number) => {
        setDirection(newDirection);
        setCurrentIndex((prevIndex) => {
            if (newDirection > 0) {
                return (prevIndex + 1) % sliderData?.data?.length;
            } else {
                return (prevIndex - 1 + sliderData?.data?.length) % sliderData?.data?.length;
            }
        });
    };
    // slider logic end here


    return (
        isLoading
            ? <div className=" gap-5">

            </div>
            : <AnimatePresence initial={false}>
                <div className="w-full min-h-screen sm:pt-[120px] sm:pb-6 sm:px-5 sm:gap-5 grid grid-cols-12">
                    <div className="col-span-12 xl:col-span-6 xl:h-full h-[100dvh]">
                        <div className="flex relative w-full h-full overflow-hidden sm:rounded-3xl">
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.2 }
                                }}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={1}
                                onDragEnd={(e, { offset, velocity }) => {
                                    const swipe = swipePower(offset.x, velocity.x);

                                    if (swipe < -swipeConfidenceThreshold) {
                                        paginate(1);
                                    } else if (swipe > swipeConfidenceThreshold) {
                                        paginate(-1);
                                    }
                                }}
                                className="relative w-full h-full flex items-center justify-center select-none z-10"
                            >
                                {checkFileType(sliderData?.data[currentIndex].image) === 'Image'
                                    ? <img
                                        src={sliderData?.path + sliderData?.data[currentIndex].image}
                                        alt={sliderData?.data[currentIndex].title}
                                        className="w-full h-full object-cover select-none sm:rounded-3xl"
                                        draggable="false"
                                    />
                                    : <video
                                        className="w-full h-full absolute inset-0 z-0 object-cover"
                                        src={sliderData?.path + sliderData?.data[currentIndex].image}
                                        controls={false}
                                        autoPlay
                                        ref={videoRef}
                                        muted
                                        loop
                                    />
                                }

                            </motion.div>
                            <img src='/images/logo-light.png' alt="Logo" className='block w-[120px] absolute top-[120px] sm:top-6 left-6 z-20' />
                            <div className="pointer-events-none sm:pointer-events-auto absolute bottom-0 left-0 bg-gradient-to-b from-transparent to-[#000000b0] z-20 px-6 pt-10 pb-16 md:pb-24">
                                <motion.div
                                    key={currentIndex}
                                    initial={{
                                        y: -50,
                                        opacity: 0
                                    }}
                                    animate={{
                                        y: 0,
                                        opacity: 1
                                    }}
                                    exit={{
                                        y: 50,
                                        opacity: 0
                                    }}
                                    transition={{
                                        duration: 0.5
                                    }}
                                    className="w-full text-2xl text-white"
                                >
                                    <h2 className="main-heading mid mb-5">
                                        {sliderData?.data[currentIndex].title}
                                    </h2>
                                    <p className="text-sm sm:text-lg md:text-xl font-normal mb-2 text-opacity-60">
                                        {sliderData?.data[currentIndex].sub_title}
                                    </p>

                                    {/* <button className="px-12 py-3 text-lg bg-white rounded-full text-black">
                                        View Coffee Machines
                                    </button> */}
                                </motion.div>

                                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-2">
                                    {sliderData?.data?.map((_: any, index: number) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                setDirection(index > currentIndex ? 1 : -1);
                                                setCurrentIndex(index);
                                            }}
                                            className={`h-2 rounded-full bg-white ${index === currentIndex ? 'w-6 opacity-100' : 'w-2 opacity-60'}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-12 xl:col-span-6 h-auto xl:h-full">
                        <div className="w-full h-auto xl:h-full relative overflow-hidden bg-brand-primary-light sm:rounded-3xl px-3 pb-3 md:px-6 pt-10 md:pb-6 flex flex-col gap-4 xl:justify-between">
                            <img
                                loading="lazy"
                                src="/images/coffee-machine-svg.png"
                                alt="coffee machine vector"
                                className="object-cover absolute -bottom-8 -right-8 size-full"
                            />
                            <h1 className="relative self-start text-7xl text-black text-opacity-80 max-md:max-w-full max-md:text-4xl main-heading">
                                Where Innovation Meets Your Morning Ritual
                            </h1>
                            <div className="flex flex-col gap-4 invisibleScrollBar mt-10">
                                <div className="overflow-auto w-full">
                                    <div className="flex w-max gap-3 p-1.5">
                                        {isCategorySuccess &&
                                            categoryData?.data?.sort((a: any, b: any) => a?.orderwise_no - b?.orderwise_no)?.map((item: any) => {
                                                return (
                                                    <Link href={"/category/" + item?.icm_mstr_category?.slug} className="w-full">
                                                        <Button type="default" size="large" shape="round" className="bg-transparent hover:!bg-transparent capitalize">
                                                            {item?.icm_mstr_category?.name?.replace(/-/g, ' ')?.toLowerCase()}
                                                        </Button>
                                                    </Link>
                                                )
                                            })
                                        }
                                    </div>
                                </div>
                                <ProductCard
                                    title="View our Commercial Coffee Machines"
                                    buttonText="View"
                                    imageSrc="https://cdn.builder.io/api/v1/image/assets/766be46e9945400fb0d82367510acded/4840c90ca58dc512604170fce1189adc8ee2916115a574584965ab06daa8a092?apiKey=766be46e9945400fb0d82367510acded&"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </AnimatePresence>
    );
};

export default HeroSection