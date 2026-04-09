'use client'
import { useInView, useMotionValueEvent, useScroll, motion, useTransform } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import TextScrollAnimation from '@/components/animatedComp/TextScrollAnimation'
import { Button } from "antd";
import Link from "next/link";
import { useSelector } from "react-redux";
import { useApi } from '@/hooks/useApi';
import { useQuery } from "@tanstack/react-query";
import { authHeader } from "@/utils/authHeader";
const Hero = () => {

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
        laBellaBlack: "/",
        E61Elegante: "/",
        D24Pro: "/"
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

    const { data: productsData, isLoading, isSuccess, isError, error } = useQuery({
        queryKey: ["pro"],
        queryFn: productCategoryApi,
    })

    // console.log("productsData", error)

    useEffect(() => {
        if (isSuccess) {
            console.log("productsData", productsData)
            productsData.data?.map((item) => {
                if (item.id == '1') {
                    setProductSlug((prev) => {
                        return {
                            ...prev,
                            laBellaBlack: item?.product_slug
                        }
                    })
                } else if (item.id == '22') {
                    setProductSlug((prev) => {
                        return {
                            ...prev,
                            E61Elegante: item?.product_slug
                        }
                    })
                } else if (item.id == "11") {
                    setProductSlug((prev) => {
                        return {
                            ...prev,
                            D24Pro: item?.product_slug
                        }
                    })
                }
            })
        }
    }, [productsData])

    return (
        <div>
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
                    <div className="flex justify-end gap-10 lg:justify-between flex-col-reverse lg:flex-col h-full pt-32 px-4 md:px-14 lg:pt-[180px] pb-[50px] lg:px-[120px]">
                        <div className="flex lg:justify-end">
                            <div className="max-w-3xl flex flex-col items-start lg:items-end gap-8">
                                <p className="text-white text-sm md:text-lg lg:text-xl leading-[180%] mix-blend-overlay lg:text-right">
                                    Take your brew-mance to the next level with Ideal coffee machines. We offer a wide range of commercial-grade coffee machines designed to deliver high-quality brews with precision and speed. From espresso machines to bean-to-cup brewers, we provide tailored solutions to meet the unique demands of cafes, restaurants, offices and more. Upscale your coffee service today.
                                </p>
                                <Link href="/category/commercial-coffee-machine" className="py-3 px-4 border  border-white text-white text-xl duration-300 hover:backdrop-blur-lg flex gap-4 items-center">
                                    See All Products
                                </Link>
                            </div>
                        </div>
                        <div className="overflow-hidden">
                            <motion.h1 className="text-white max-w-3xl main-heading">
                                Italian Tradition Meets
                                Innovation with Ideal Coffee
                                {/* Italian Tradition Meets <br />
                                Innovation with Ideal Coffee */}
                            </motion.h1>
                        </div>
                    </div>
                </div>
                <div className=" h-[30vh] w-full bg-transparent" ref={spacerRef} />
                <div className="px-[3%] flex flex-col gap-8" ref={aboutRef}>
                    <div className="flex p-[3%] gap-6 lg:gap-12 flex-col mb-[30vh] md:mb-0 md:pb-[30vh] z-20 relative bg-white bg-opacity-25 backdrop-blur-md md:bg-transparent md:backdrop-blur-0" >
                        <h2 className="main-heading mid">Discover IDEAL</h2>
                        <div className="md:w-1/2">
                            <TextScrollAnimation
                                text="Behind every great cup of coffee, there is a story of passion, expertise, and devotion. At Ideal, we provide machines that empower professional roasters, brewers, and baristas to perfect each blend into a cuppa-licious masterpiece. From the bean's first crack to the cup's final drop, Ideal is committed to delivering you the ultimate coffee experience."
                                duration={0.3}
                                easing="easeInOut"
                                className="scrollable-text"
                                textAlign="left"
                                transitionStartIndex={0}
                            />
                        </div>
                    </div>
                    <div className="px-[3%]">
                        <div className="flex items-center justify-between mb-8 lg:mb-14">
                            <h2 className="text-2xl  lg:text-3xl xl:text-5xl ">Our Products</h2>
                            <Button type="primary" size={isSmScreen ? isMdScreen ? "large" : "middle" : "small"} href="/category/commercial-coffee-machine">View All</Button>
                        </div>
                        <div className="grid grid-cols-12 gap-8">
                            <Link href={"/product/" + productSlugs.E61Elegante} className="hidden sm:block sm:col-span-6 bg-[#F0F0F0] p-6 md:col-span-4">
                                <img src="/images/corporate/2.png" alt="" className="w-full aspect-[1] object-contain object-center" />
                            </Link>
                            <Link href={"/product/" + productSlugs.D24Pro} className="hidden md:block bg-[#F0F0F0] p-6 md:col-span-4">
                                <img src="/images/products/11.webp" alt="" className="w-full aspect-[1]  object-contain object-center" />
                            </Link>
                            <Link href={"/product/" + productSlugs.laBellaBlack} className="col-span-12 md:col-span-4 sm:col-span-6 aspect-square bg-[#F0F0F0] h-full p-6">

                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            <div className="px-[6%] mt-6 mb-8 lg:mb-52">
                <div className="grid grid-cols-12 gap-8">
                    <h3 className="col-span-6 hidden sm:block md:col-span-4 text-lg md:text-xl lg:text-2xl xl:text-3xl">Ideal E61 Elegante</h3>
                    <h3 className="hidden md:block md:col-span-4 text-lg md:text-xl lg:text-2xl xl:text-3xl">Ideal D24 Pro</h3>
                    <h3 className="col-span-12 sm:col-span-6  md:col-span-4 text-lg md:text-xl lg:text-2xl xl:text-3xl">Ideal La Bella Black</h3>
                </div>
            </div>
            <div className="grid grid-cols-1 gap-8 px-[6%] sm:hidden">
                <Link href={"/product/" + productSlugs.E61Elegante} >
                    <div className="bg-[#F0F0F0] p-6">
                        <img src="/images/corporate/2.png" alt="" className="w-full aspect-[1] object-contain object-center" />
                    </div>
                    <h3 className="mt-6 text-lg md:text-xl lg:text-2xl xl:text-3xl">Ideal E61 Elegante</h3>
                </Link>
                <Link href={"/product/" + productSlugs.D24Pro} >
                    <div className="bg-[#F0F0F0] p-6">
                        <img src="/images/products/11.webp" alt="" className="w-full aspect-[1]  object-contain object-center" />
                    </div>
                    <h3 className="mt-6 text-lg md:text-xl lg:text-2xl xl:text-3xl">Ideal D24 Pro</h3>
                </Link>
            </div>
            {/* <div className="h-[400px]">

            </div> */}
        </div>
    );
};

export default Hero;
