'use client'
import React, { useEffect, useState } from 'react'
import ImageWithLoader from '@/components/ImageWithLoader';
import { motion } from 'framer-motion'
import { useSelector } from 'react-redux';
import { Button, Tooltip } from 'antd';
import { PlusOutlined, MinusOutlined } from '@ant-design/icons';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
// import BuyAndCartBtn from '@/components/sections/BuyAndCartBtn';

const BuyAndCartBtn = dynamic(() => import('../../../../components/sections/BuyAndCartBtn'), {
    ssr: false,
    loading: () => <></>
})


function cleanHtml(htmlString) {
    // First, replace special HTML entities
    const decodedString = htmlString
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&mdash;/g, '—');

    // Remove all HTML tags
    const cleanText = decodedString.replace(/<[^>]*>/g, '');

    // Remove extra whitespace
    return cleanText.trim().replace(/\s+/g, ' ');
}


const ProductGrid = ({
    params,
    productsVal,
    handleAddToWishList,
    handleGalleryOpen,
    showModal,
    AddToCart,
    updateCartItems,
    handleBuyNowFun
}) => {
    const { token } = useSelector(state => state.auth)
    const { cartData } = useSelector(state => state.dynamicCart);

    const [getLocalProduct, setGetLocalProduct] = useState()

    const router = useRouter()

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('items'))
        setGetLocalProduct(data)
    }, [cartData])

    const getLocalQuantity = (id) => {
        const item = cartData.find((item) => item?.id == id)
        if (item) {
            const quantity = item?.quantity
            return quantity
        } else {
            return 0
        }
    }

    return (
        <div className={'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-20'}>
            {productsVal?.data?.sort((a, b) => a?.serial_number - b?.serial_number)?.map((item, i) => {
                return (
                    <motion.div key={item.id}
                        initial={{
                            y: 150,
                            opacity: 0
                        }}
                        viewport={{
                            once: true
                        }}
                        whileInView={{
                            y: 0,
                            opacity: 1
                        }}
                        transition={{
                            duration: 0.45,
                            delay: 0.2
                        }}
                    >
                        <div className='flex flex-col gap-8 w-full text-left h-full'>
                            <div className={'flex-col flex gap-8 w-full'}>
                                <div className={`relative aspect-square flex items-center justify-center rounded-xl w-full`}>
                                    <div className='bg-white absolute top-4 left-4 z-50 cursor-pointer w-[50px] h-[50px] rounded-full border border-[#d4d4d4] flex items-center justify-center' onClick={() => handleAddToWishList(item?.id)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill={item?.is_wishlist === 1 ? "red" : 'none'} viewBox="0 0 24 24" strokeWidth="1.5" stroke={item?.is_wishlist === 1 ? "red" : 'black'} className="size-6">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                        </svg>
                                    </div>
                                    <Link href={`/product/${item?.product_slug}`} className='w-full aspect-square relative' >
                                        <ImageWithLoader
                                            src={`${productsVal?.product_path}${item?.productsingleimg[0]?.file_1024_x_1024}`}
                                            smSrc={`${productsVal?.product_path}${item?.productsingleimg[0]?.file_200_x_200}`}
                                            alt={item?.product_name}
                                            className='aspect-square object-cover object-center w-full'
                                        />
                                    </Link>
                                </div>
                                <div className='overflow-x-auto hidden sm:block'>
                                    <div className='flex gap-4 w-max'>
                                        {item?.productsingleimg?.map((val, index) => (
                                            <div
                                                onClick={() => handleGalleryOpen(item?.productsingleimg, index)}
                                                key={index}
                                            >
                                                <img
                                                    src={`${productsVal?.product_path}${val?.file_200_x_200}`}
                                                    alt={item?.product_name}
                                                    className='border border-gray-200 rounded-sm object-cover object-center w-[100px] h-[100px]'
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className={`flex flex-col gap-6 w-full `}>
                                    <Link href={`/product/${item?.product_slug}`}>
                                        <h5 className='text-4xl'>{item.product_name}</h5>
                                    </Link>
                                    {item?.description &&
                                        <p className='text-lg [&_span]:!text-lg lufga-font hidden sm:block'>
                                            {cleanHtml(item?.description).slice(0, 100)}...
                                        </p>
                                    }
                                    {item?.stock_quantity <= 0 &&
                                        <p className='text-sm md:text-base lg:text-lg text-red-500'>Product is out of stock</p>
                                    }

                                    {/* {!(params?.slug == "accessories") &&
                                        <Link href={`/product/${item?.product_slug}`}>
                                            <button className='w-fit px-7 py-4 rounded-md text-[19px] bg-[#9C6644] text-white hover:bg-[#764423]'>
                                                Find Out More!
                                            </button>
                                        </Link>
                                    } */}
                                </div>
                            </div>
                            
                        </div>
                    </motion.div>
                )
            })}
        </div>
    )
}

export default ProductGrid