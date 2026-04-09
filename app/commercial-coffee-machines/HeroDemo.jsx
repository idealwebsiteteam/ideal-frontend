'use client'
import { useInView, useMotionValueEvent, useScroll, motion, useTransform } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import TextScrollAnimation from '@/components/animatedComp/TextScrollAnimation'
import { Button } from "antd";
import Link from "next/link";
import { useSelector } from "react-redux";
import { useApi } from '@/hooks/useApi';
import { useMutation, useQuery } from "@tanstack/react-query";
import { authHeader } from "@/utils/authHeader";
import { TextAnimate } from "@/components/animatedComp/textAnimations";
import { OpenNotificationWithIcon } from "@/utils/OpenNotificationWithIcon";
const HeroDemo = () => {
    const { loginData, token } = useSelector(state => state.auth)
    const screenSize = useSelector(state => state?.ui?.screenSize)
    const isLgScreen = screenSize >= 1080
    const isMdScreen = screenSize >= 768
    const isSmScreen = screenSize >= 550

    const spacerRef = useRef(null)
    // const spacerRefEnter = useInView(spacerRef)
    const { scrollYProgress: spacerRefScrollProgress } = useScroll({
        target: spacerRef,
        smooth: true,
        offset: ["start end", "end end"]
    });

    const warperOpacity = useTransform(spacerRefScrollProgress, [0, 1], [1, 0])

    const aboutRef = useRef(null);

    const { scrollYProgress: aboutSecScrollProgress } = useScroll({
        target: spacerRef,
        smooth: true,
        offset: ["start end", "end start"]
    });

    const widthTransformArray = isSmScreen ? isMdScreen ? ["80%", "50%", "28%"] : ["80%", "90%", "46%"] : ["100%", "100%", "100%"]
    const bottomTransformArray = isSmScreen ? isMdScreen ? isLgScreen ? ["-40%", "10%", "2%"] : ["-20%", "10%", "2%"] : ["-10%", "50%", "2%"] : ["-10%", "50%", "2%"]
    const rightTransformArray = isSmScreen ? isMdScreen ? ["-18%", "5%", "5%"] : ["-12%", "10%", "3%"] : ["0%", "0%", "0%"]

    const imgWidth = useTransform(aboutSecScrollProgress, [0, 0.5, 1], widthTransformArray)
    const imgBottom = useTransform(aboutSecScrollProgress, [0, 0.5, 1], bottomTransformArray)
    const imgRight = useTransform(aboutSecScrollProgress, [0, 0.5, 1], rightTransformArray)
    const videoRef = useRef(null)
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play()
        }
    }, [])


    const [productSlugs, setProductSlug] = useState({
        laBellaBlack: null,
        E61Elegante: null,
        D24Pro: null,
        e61: null,
        laBellaWhite: null,
    })

    const [otherItems, setOtherItems] = useState([])

    const [ProductData, setProductData] = useState({
        laBela: [],
        e61e: [],
        d24Pro: [],
        others: []
    })

    const productCategoryApi = () => {
        const formData = new URLSearchParams();
        const authState = localStorage.getItem('authState') ? JSON.parse(localStorage.getItem('authState')) : null;
        if (authState?.token) {
            formData.append('user_id', authState?.loginData?.id)
        }
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/get-category-detail', headers, formData, "commercial-coffee-machine")
    }
    const [productId, setProductId] = useState()

    const [fetchKey, setFetchKey] = useState('init')

    const { data: productsData, isLoading, isSuccess, isError, error } = useQuery({
        queryKey: [fetchKey],
        queryFn: productCategoryApi,
    })
    // console.log("productsData", error)

    useEffect(() => {
        if (isSuccess) {
            let otherItemsArray = []

            productsData.data?.map((item) => {
                if (item.id == '1') {
                    setProductSlug((prev) => {
                        return {
                            ...prev,
                            laBellaBlack: item
                        }
                    })
                } else if (item.id == '22') {
                    setProductSlug((prev) => {
                        return {
                            ...prev,
                            E61Elegante: item
                        }
                    })
                } else if (item.id == "11") {
                    setProductSlug((prev) => {
                        return {
                            ...prev,
                            D24Pro: item
                        }
                    })
                } else {
                    otherItemsArray.push(item)
                }
            })

            setOtherItems(otherItemsArray)
        }
    }, [productsData])


    const addWishlistApi = (formData) => {
        const headers = authHeader()
        return useApi('post', '/add-wishlist', headers, formData)
    }

    const wishList = useMutation({
        mutationFn: (formData) => {
            return addWishlistApi(formData)
        },
        onSuccess: (data) => {
            setFetchKey(`p-${productId}-is_wishlist-${data?.is_wishlist}`)
            OpenNotificationWithIcon('success', data?.message, 3, "wishlist_update")
        },
        onError: () => OpenNotificationWithIcon('error', 'Failed to update wishlist', 3, "failed_wishlist"),
    })

    const handleAddToWishList = (id) => {
        if (!token) {
            OpenNotificationWithIcon('error', 'You need to be logged in to update the wishlist', 3, "not_login");
            return;
        } else {
            setProductId(id)
            const formData = new URLSearchParams();
            formData.append('product_id', id);
            wishList.mutate(formData)
        }
    }
    return (
        <div className="">
            <section>
                <div className="h-screen w-full sticky top-0 overflow-hidden pointer-events-none z-20">
                    <motion.div
                        style={{
                            opacity: warperOpacity
                        }}
                        className=" absolute w-full h-full bg-[#5e5e5e]"
                    >
                    </motion.div>

                    <motion.img
                        src="/images/corporate/IpyPoqCLgO36xFar8OD8UncHZHo.avif"
                        className="absolute z-10 pointer-events-none"
                        style={{
                            width: imgWidth,
                            bottom: imgBottom,
                            right: imgRight
                        }}
                    />
                </div>
                <div className="w-full h-screen absolute top-0 left-0 z-20">
                    <div className="flex justify-end gap-10 lg:justify-end flex-col-reverse lg:flex-col h-full pt-32 px-4 md:px-14 lg:pt-[180px] pb-[50px] lg:px-[120px]">
                        {/* <div className="flex lg:justify-end">
                            <div className="max-w-3xl flex flex-col items-start lg:items-end gap-8">
                                <p className="text-white text-sm md:text-lg lg:text-xl leading-[180%] mix-blend-overlay lg:text-right">
                                    Take your brew-mance to the next level with Ideal coffee machines. We offer a wide range of commercial-grade coffee machines designed to deliver high-quality brews with precision and speed. From espresso machines to bean-to-cup brewers, we provide tailored solutions to meet the unique demands of cafes, restaurants, offices and more. Upscale your coffee service today.
                                </p>
                                <Link href="/category/commercial-coffee-machine" className="py-3 px-4 border  border-white text-white text-xl duration-300 hover:backdrop-blur-lg flex gap-4 items-center">
                                    See All Products
                                </Link>
                            </div>
                        </div> */}
                        <div className="overflow-hidden">
                            <TextAnimate once={true} delay={0.6} animation="blurInUp" by='word' as="h1" className='main-heading text-white max-w-3xl'>
                                Our Key Commercial Machines
                            </TextAnimate>

                            <motion.p className="text-lg lg:text-xl xl:text-2xl mid text-white mt-5"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 1, delay: 1.2 }}
                                viewport={{ once: true }}
                            >Unleash the Future of Coffee</motion.p>
                        </div>
                    </div>
                </div>
                <div className=" h-[30vh] w-full bg-transparent" ref={spacerRef} />
                <div className="px-[3%] flex flex-col gap-8" ref={aboutRef}>
                    <div className="flex p-[3%] gap-6 lg:gap-12 flex-col mb-[30vh] md:mb-0 md:pb-[30vh] z-20 relative bg-white bg-opacity-25 backdrop-blur-md md:bg-transparent md:backdrop-blur-0" >
                        <h2 className="main-heading mid">Caffeinate Your Journey  <br /> To The Ideal World</h2>
                        <div className="md:w-1/2">
                            <TextScrollAnimation
                                text="At Ideal, we understand the demands of bustling commercial spaces. We bridge the gap between operational needs, high functionality, and aesthetic character, ensuring smoother operations. Our coffee machines bring together advanced technology and expert-grade performance, complemented by a wide variety of features. This combination guarantees optimised productivity even in the busiest environments. "
                                duration={0.3}
                                easing="easeInOut"
                                className="scrollable-text"
                                textAlign="left"
                                transitionStartIndex={0}
                            />
                            <TextScrollAnimation
                                text=" Let Ideal Coffee Machines strengthen your business with the successful integration of bean-powered technology and caffeine-charged performance."
                                duration={0.3}
                                easing="easeInOut"
                                className="scrollable-text !mt-5"
                                textAlign="left"
                                transitionStartIndex={0}
                            />
                        </div>
                    </div>
                    <div className="px-[3%]">
                        <div className="flex items-center justify-between mb-8 lg:mb-14">
                            <h2 className="text-2xl  lg:text-3xl xl:text-5xl ">Our Products</h2>
                        </div>
                        <div className="block sm:grid grid-cols-12 md:grid-cols-12 gap-8">
                            <div className="hidden sm:block sm:col-span-6  md:col-span-4 relative p-6 bg-[#F0F0F0]">
                                <div className='bg-white absolute top-4 left-4 z-50 cursor-pointer w-[50px] h-[50px] rounded-full border border-[#d4d4d4] flex items-center justify-center' onClick={() => { handleAddToWishList(productSlugs.E61Elegante?.id) }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill={productSlugs.E61Elegante?.is_wishlist === 1 ? "red" : 'none'} viewBox="0 0 24 24" strokeWidth="1.5" stroke={productSlugs.E61Elegante?.is_wishlist === 1 ? "red" : 'black'} className="size-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                    </svg>
                                </div>
                                <Link href={"/product/" + productSlugs.E61Elegante?.product_slug} className=" w-full">
                                    <img src={productsData?.path_for_transperent_img + (productSlugs.E61Elegante?.transparent_img || productSlugs.E61Elegante?.special_medias?.transparent_img)} alt="" className="w-full aspect-[1] object-contain object-center" />
                                            </Link>
                            </div>
                            <div className="hidden md:block bg-[#F0F0F0] p-6 md:col-span-4 relative">
                                <Link href={"/product/" + productSlugs.D24Pro?.product_slug} >
                                    <img src={productsData?.path_for_transperent_img + (productSlugs?.D24Pro?.transparent_img || productSlugs?.D24Pro?.special_medias?.transparent_img)} alt="" className="w-full aspect-[1]  object-contain object-center" />
                                </Link>
                                <div className='bg-white absolute top-4 left-4 z-50 cursor-pointer w-[50px] h-[50px] rounded-full border border-[#d4d4d4] flex items-center justify-center' onClick={() => handleAddToWishList(productSlugs.D24Pro?.id)}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill={productSlugs.D24Pro?.is_wishlist === 1 ? "red" : 'none'} viewBox="0 0 24 24" strokeWidth="1.5" stroke={productSlugs.D24Pro?.is_wishlist === 1 ? "red" : 'black'} className="size-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="block col-span-12 md:col-span-4 sm:col-span-6 aspect-square bg-[#F0F0F0] h-full p-6 relative">
                                <Link href={"/product/" + productSlugs.laBellaBlack?.product_slug} className="w-full aspect-square block">
                                </Link>
                                <div className='bg-white absolute top-4 left-4 z-50 cursor-pointer w-[50px] h-[50px] rounded-full border border-[#d4d4d4] flex items-center justify-center' onClick={() => handleAddToWishList(productSlugs.laBellaBlack?.id)}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill={productSlugs.laBellaBlack?.is_wishlist === 1 ? "red" : 'none'} viewBox="0 0 24 24" strokeWidth="1.5" stroke={productSlugs.laBellaBlack?.is_wishlist === 1 ? "red" : 'black'} className="size-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="px-[6%] mt-6 mb-8">
                <div className="sm:grid sm:grid-cols-12 gap-8">
                    <Link className="col-span-6 hidden sm:block md:col-span-4" href={"/product/" + productSlugs.E61Elegante?.product_slug}>
                        <h3 className="text-lg md:text-xl lg:text-2xl xl:text-3xl">{productSlugs.E61Elegante?.product_name}</h3>
                    </Link>
                    <Link className="hidden md:block md:col-span-4" href={"/product/" + productSlugs.D24Pro?.product_slug}>
                        <h3 className=" text-lg md:text-xl lg:text-2xl xl:text-3xl">{productSlugs.D24Pro?.product_name}</h3>
                    </Link>
                    <Link className="col-span-12 sm:col-span-6 md:col-span-4 " href={"/product/" + productSlugs.laBellaBlack?.product_slug}>
                        <h3 className=" text-lg md:text-xl lg:text-2xl xl:text-3xl">{productSlugs.laBellaBlack?.product_name}</h3>
                    </Link>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 px-[6%] mb-24">
                <div className="sm:hidden relative" >
                    <div className='bg-white absolute top-4 left-4 z-50 cursor-pointer w-[50px] h-[50px] rounded-full border border-[#d4d4d4] flex items-center justify-center' onClick={() => handleAddToWishList(productSlugs.E61Elegante?.id)}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill={productSlugs.E61Elegante?.is_wishlist === 1 ? "red" : 'none'} viewBox="0 0 24 24" strokeWidth="1.5" stroke={productSlugs.E61Elegante?.is_wishlist === 1 ? "red" : 'black'} className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                    </div>
                    <Link href={"/product/" + productSlugs.E61Elegante?.product_slug} >
                        <div className="bg-[#F0F0F0] p-6">
                            <img src={productsData?.path_for_transperent_img + (productSlugs.E61Elegante?.transparent_img || productSlugs.E61Elegante?.special_medias?.transparent_img)} alt="" className="w-full aspect-[1] object-contain object-center" />
                                 </div>
                        <h3 className="mt-6 text-lg md:text-xl lg:text-2xl xl:text-3xl">{productSlugs.E61Elegante?.product_name}</h3>
                    </Link>
                </div>
                <div className="md:hidden relative">
                    <Link href={"/product/" + productSlugs.D24Pro?.product_slug}>
                        <div className="bg-[#F0F0F0] p-6">
                            <img src={productsData?.path_for_transperent_img + (productSlugs.D24Pro?.transparent_img || productSlugs.D24Pro?.special_medias?.transparent_img)} alt="" className="w-full aspect-[1]  object-contain object-center" />
                                 </div>
                        <h3 className="mt-6 text-lg md:text-xl lg:text-2xl xl:text-3xl">{productSlugs.D24Pro?.product_name}</h3>
                    </Link>
                    <div className='bg-white absolute top-4 left-4 z-50 cursor-pointer w-[50px] h-[50px] rounded-full border border-[#d4d4d4] flex items-center justify-center' onClick={() => handleAddToWishList(productSlugs.D24Pro?.id)}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill={productSlugs.D24Pro?.is_wishlist === 1 ? "red" : 'none'} viewBox="0 0 24 24" strokeWidth="1.5" stroke={productSlugs.D24Pro?.is_wishlist === 1 ? "red" : 'black'} className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                    </div>
                </div>
                {otherItems.map((item, i) => {
                    return (
                        <div className="block relative">
                            <Link href={"/product/" + item?.product_slug} className="">
                                <div className="bg-[#F0F0F0] p-6">
                                    <img src={productsData?.path_for_transperent_img + (item?.transparent_img || item?.special_medias?.transparent_img)} alt="" className="w-full aspect-[1]  object-contain object-center" />
                                                 </div>
                                <h3 className="mt-6 text-lg md:text-xl lg:text-2xl xl:text-3xl">{item?.product_name}</h3>
                            </Link>
                            <div className='bg-white absolute top-4 left-4 z-50 cursor-pointer w-[50px] h-[50px] rounded-full border border-[#d4d4d4] flex items-center justify-center' onClick={() => handleAddToWishList(item?.id)}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill={item?.is_wishlist === 1 ? "red" : 'none'} viewBox="0 0 24 24" strokeWidth="1.5" stroke={item?.is_wishlist === 1 ? "red" : 'black'} className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                </svg>
                            </div>
                        </div>
                    )
                })}

            </div>
        </div>
    );
};

export default HeroDemo;
