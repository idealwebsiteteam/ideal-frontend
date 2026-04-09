'use client'
import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useApi } from '@/hooks/useApi';
import { authHeader } from '@/utils/authHeader'
import { Spin } from 'antd'
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { updateBrownLayer } from '@/redux/uiSlice';
import { useFetchData } from '@/hooks/useFetchData';

function shopCategory() {
    const [tabVal, setTabVal] = useState()
    const [enabled, setEnabled] = useState(false)
    const [activeLink, setActiveLink] = useState()
    const router = useRouter()

    const { queryData: categoryData, isLoading: categoryLoading } = useFetchData('get', '/shop-by-category-list', 'shopByCategoryList')


    const sortedCategoryData = categoryData?.data?.sort((a, b) => a?.orderwise_no - b?.orderwise_no);

    useEffect(() => {
        const item = categoryData?.data?.sort((a, b) => a?.orderwise_no - b?.orderwise_no)[0]
        setTabVal(item?.fld_id)
        setActiveLink(item?.icm_mstr_category?.slug)
    }, [categoryData])

    // Function to call the API
    const handleProduct = (data) => {
        const formData = new URLSearchParams();
        formData.append('fld_id', data);
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/product-by-category', headers, formData, '')
    }

    const { data: categoryImg, isLoading } = useQuery({
        queryKey: ['shopProduct', tabVal],
        queryFn: () => handleProduct(tabVal),
        enabled,
        retry: false
    })

    //active tab name
    const handleActiveCls = (item) => {
        setActiveLink(item?.icm_mstr_category?.slug)
        setTabVal(item?.fld_id)
    }

    useEffect(() => {
        if (tabVal) {
            setEnabled(true)
        }
    }, [tabVal])

    const handleNavigate = (productSlug) => {
        router.push(`/product/${productSlug}`)
    }

    // marquee
    const marqueeVariants = {
        animate: {
            x: [0, -1035],
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 5,
                    ease: "linear",
                },
            },
        },
    };

    const sectionRef = useRef(null)

    const isSectionInView = useInView(sectionRef)

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(updateBrownLayer(isSectionInView))
    }, [isSectionInView])

    return (
        <section className='secthree_shopcat_main pt-[7vw]' ref={sectionRef}>

            <div className='main_shopcat px-[4vw] mb-14 flex gap-8 lg:justify-between flex-col lg:flex-row'>
                <motion.h2
                    initial={{
                        x: -150,
                        opacity: 0
                    }}
                    viewport={{
                        once: true
                    }}
                    whileInView={{
                        x: 0,
                        opacity: 1
                    }}
                    transition={{
                        duration: 0.45,
                        delay: 0.2
                    }} className="font-light capitalize">
                    Shop by product category
                </motion.h2>
                <div className='left_sideshopcat flex flex-col gap-4 overflow-auto whitespace-nowrap items-start lg:items-end'>
                    {
                        sortedCategoryData?.map((item, index) => {
                            return (
                                <React.Fragment key={index}>
                                    <motion.p
                                        // initial={{
                                        //     y: -150,
                                        //     opacity: 1
                                        // }}
                                        // viewport={{
                                        //     once: true
                                        // }}
                                        // whileInView={{
                                        //     y: 0,
                                        //     opacity: 1
                                        // }}
                                        // transition={{
                                        //     duration: 0.45,
                                        //     delay: 0.4
                                        // }}
                                        className={`${item?.icm_mstr_category?.slug?.includes(activeLink) ? 'active' : ''} cursor-pointer capitalize text-sm sm:text-xl`}
                                        onClick={() => handleActiveCls(item)}
                                    >
                                        {
                                            item?.icm_mstr_category?.slug?.includes(activeLink) ?
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 sm:size-8">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                                </svg>
                                                :
                                                <>
                                                </>
                                        }
                                        {item?.icm_mstr_category?.name?.replace(/-/g, ' ')?.toLowerCase()}
                                    </motion.p>

                                </React.Fragment>
                            )
                        })
                    }
                </div>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 border-y border-solid border-[#ffffff29]'>

                {
                    isLoading ?
                        (
                            <Spin size='large' />
                        )
                        :
                        (
                            categoryImg?.data?.sort((a, b) => a?.orderwise_no - b?.orderwise_no)?.map((item, index) => {
                                return (
                                    <>
                                        <Link href={activeLink === 'accessories' ? '/category/accessories' : `/product/${item?.icm_main_products[0]?.product_slug}`} className='block border-r border-[#ffffff29] border-solid relative pb-20 group overflow-hidden transition-all hover:bg-[#d2b19c]' key={index}>

                                            <div className="relative">
                                                <div className='p-10 group-hover:p-28 group-hover:pb-10 transition-all relative z-10'>
                                                    <img src={item?.icm_main_products[0]?.special_medias?.transparent_img
                                                        ? categoryImg?.path[0]?.baseurl + categoryImg?.path[0]?.path_for_transperent_img + item?.icm_main_products[0]?.special_medias?.transparent_img
                                                        : categoryImg?.path[0]?.baseurl + categoryImg?.path[0]?.product_url + '/' + item?.icm_main_products[0]?.productsingleimg[0]?.product_img
                                                    } alt="" className="w-full h-[320px] sm:h-[400px] lg:h-[600px] object-contain rounded-lg group-hover:scale-75 transition-all " />

                                                </div>
                                                <motion.div
                                                    className="track"
                                                    variants={marqueeVariants}
                                                    animate="animate"
                                                >
                                                    <h4>{item?.icm_main_products[0]?.product_name}</h4>
                                                </motion.div>
                                            </div>

                                            <div className="action_wrap mt-8 mx-auto max-w-[80%] px-8 py-5 bg-[#9c6644] rounded-lg w-fit border border-solid border-[#d2b19c]">
                                                <h3 className='flex items-center gap-3 text-center text-2xl text-[#fff] font-medium'>
                                                    {item?.icm_main_products[0]?.product_name}
                                                </h3>
                                            </div>
                                        </Link>
                                    </>
                                )
                            })
                        )
                }
            </div >
        </section >
    )
}

export default shopCategory