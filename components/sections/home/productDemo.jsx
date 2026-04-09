"use client"
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TextAnimate } from '@/components/animatedComp/textAnimations';
import { useFetchData } from '@/hooks/useFetchData';
import Link from 'next/link';
function productDemo() {

    const { queryData: categoryData, isLoading: categoryLoading } = useFetchData('get', '/shop-by-category-list', 'shopByCategoryList')
    const [actionCard, setActiveCard] = useState(0)
    const [isHover, setIsHover] = useState(false);


    useEffect(() => {
        const tm = setInterval(() => {
            if (!isHover) {
                setActiveCard((prev) => prev == (categoryData?.data?.length - 1) ? 0 : prev + 1)
            }
        }, 5000)
        return () => clearInterval(tm)
    }, [isHover])

    return (
        <section className='sm:px-[8%] py-14 md:py-24'>
            <div className="container">

                <h2 className='main-heading mid mb-8 lg:mb-20 text-center'>
                    Product Category
                </h2>
                <motion.div
                    initial={{ opacity: 0, y: 150 }}
                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}
                    viewport={{
                        once: true,
                        y: 0
                    }}
                    transition={{
                        duration: 0.5,
                        delay: 0.4
                    }}
                    className='md:flex w-full justify-center mx-auto max-w-[1200px]'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 lg:hidden'>
                        {categoryData?.data?.sort((a, b) => a?.orderwise_no - b?.orderwise_no).map((item, index) => (
                            <Link href={item?.category_id == 6 ? "/commercial-coffee-machines" : "/category/" + item?.icm_mstr_category?.slug} className='rounded-lg relative overflow-hidden'>
                                <img
                                    src={categoryData?.category_path + item?.icm_mstr_category?.image}
                                    alt={item?.icm_mstr_category?.name}
                                    className="w-full h-[30vh] md:h-full object-cover aspect-square"
                                />
                                <div
                                    className={`absolute inset-0 bg-black bg-opacity-10 flex justify-between items-end p-4 pb-7 text-white transition-all duration-500 opacity-100`}
                                >
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-medium capitalize">{item?.icm_mstr_category?.name?.replace(/-/g, ' ')?.toLowerCase()}</h3>
                                        <button
                                            className="mt-2 sm:mt-0 px-4 py-2 bg-[#fff] text-[#000] rounded-full text-sm transition-opacity duration-500"
                                        >
                                            Shop Now
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        ))

                        }
                    </div>
                    <div className="gap-4 hidden lg:flex">
                        {categoryData?.data?.sort((a, b) => a?.orderwise_no - b?.orderwise_no).map((item, index) => (
                            <Link
                                href={item?.category_id == 6 ? "/commercial-coffee-machines" : "/category/" + item?.icm_mstr_category?.slug}
                                key={index}
                                className={
                                    `relative w-[10%] h-[150px] md:h-[500px] overflow-hidden rounded-lg duration-500 ` +
                                    `${actionCard === index ? "flex-grow" : "flex-grow-0"} ` +
                                    `${index % 2 === 1 ? "mt-20" : ""}`
                                }
                                onMouseEnter={() => {
                                    setIsHover(true);
                                    setActiveCard(index);
                                }}
                                onMouseLeave={() => {
                                    setIsHover(false);
                                }}
                            >
                                <img
                                    src={categoryData?.category_path + item?.icm_mstr_category?.image}
                                    alt={item?.icm_mstr_category?.name}
                                    className="w-full h-full object-cover"
                                />
                                <div
                                    className={`absolute inset-0 bg-black bg-opacity-10 text-white transition-all duration-600 ${actionCard === index ? "opacity-0 pointer-events-none" : "opacity-100"
                                        }`}
                                >
                                    <h3 className="absolute bottom-10 left-11 text-center text-2xl font-medium text-nowrap capitalize"
                                        style={{
                                            writingMode: "vertical-rl",
                                            textOrientation: "mixed",
                                            transform: "rotate(180deg)"
                                        }}
                                    >
                                        {item?.icm_mstr_category?.name?.replace(/-/g, ' ')?.toLowerCase()}
                                    </h3>
                                </div>
                                <div
                                    className={`absolute inset-0 bg-black bg-opacity-10 flex justify-between items-end p-4 pb-7 text-white transition-all duration-500 ${actionCard === index ? "opacity-100" : "opacity-0 pointer-events-none"
                                        }`}
                                >
                                    <h3 className="text-2xl font-medium capitalize">{item?.icm_mstr_category?.name?.replace(/-/g, ' ')?.toLowerCase()}</h3>
                                    <button
                                        className="px-4 py-2 bg-[#fff] text-[#000] rounded-full text-sm transition-opacity duration-500"
                                    >
                                        Shop Now
                                    </button>
                                </div>

                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default productDemo