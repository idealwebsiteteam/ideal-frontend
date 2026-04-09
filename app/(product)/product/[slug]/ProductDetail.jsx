"use client"
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import { useRouter } from 'next/navigation';
import { authHeader } from '@/utils/authHeader';
import { useApi } from '@/hooks/useApi';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import SwiperNavButtons from '@/components/layout/SwiperNavButtons'
import { Button, Tooltip } from 'antd';
import { OpenNotificationWithIcon } from "@/utils/OpenNotificationWithIcon"
import Image from 'next/image';
import { useAddToCart } from '../../../../hooks/useAddToCart';
import { useBuyNow } from '../../../../hooks/useBuyNow'
import { useUpdateCart } from '../../../../hooks/useUpdateCart'
import QueryModal from '../../../../components/query/QueryModal'
import { PlusOutlined, MinusOutlined } from '@ant-design/icons';
import ImageWithLoader from '@/components/ImageWithLoader';
import { motion } from 'framer-motion'
import aniData from '@/public/coffee-loading.json'
import Lottie from 'react-lottie'
import Link from 'next/link';
import cleanHtml from '@/utils/cleanHtml';


function ProductJsonLd({
    product,
}) {
    const jsonLd = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": product.name,
        "image": product.img,
        "description": product.description,
        "brand": {
            "@type": "Brand",
            "name": "Ideal Coffee Machines"
        },
        "sku": "aaaa",
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "9.5",
            "ratingCount": "10"
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd)
            }
            }
        />
    );
}


export default function ProductDetail({ params }) {
    const { loginData } = useSelector(state => state.auth);
    const { cartData } = useSelector(state => state.dynamicCart);
    const router = useRouter()
    const { AddToCart } = useAddToCart();
    const { AddBuyNow } = useBuyNow();
    const { updateCartItems } = useUpdateCart()
    const queryClient = useQueryClient()
    const token = localStorage?.getItem('token')


    // Notification Function
    const [wishlistStatus, setWishlistStatus] = useState({})
    const [bulkOrder, setBulkOrder] = useState('')
    const [isModalOpen, setIsModalOpen] = useState(false);
    // const [filteredLocalData, setFilteredLocalData] = useState();

    // const [btnStatus, setBtnStatus] = useState()
    const [productQuantity, setProductQuantity] = useState(0)
    const showModal = (key) => {
        setBulkOrder(key)
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
        setBulkOrder('')
    };

    //function to call the product detail api 

    const productDetailApi = (slug) => {
        const formData = new URLSearchParams();
        if (loginData?.id) {
            formData.append('user_id', loginData?.id)
        }
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/get-product-detail', headers, formData, slug)
    }

    const { data: productDetailData, status: productStatus, isPending: productIsLoading } = useQuery({
        queryKey: ['productDetailData', params?.slug],
        queryFn: () => productDetailApi(params?.slug),
        retry: false,
        enabled: !!params?.slug
    })
    const [isProductDataLoading, setIsProductDataLoading] = useState(true)

    useEffect(() => {
        // console.log("productDetailData", productDetailData)
        const tm = setTimeout(() => {
            setIsProductDataLoading(productIsLoading)
        }, 800);

        return () => clearTimeout(tm)
    }, [productIsLoading])

    const description = productDetailData?.data?.description || '';

    const Images = Array.isArray(productDetailData?.data?.productsingleimg) ? productDetailData.data.productsingleimg : [];
    const swiperImages = Images;
    const [specs, setSpecs] = useState(null)

    useEffect(() => {
        queryClient.invalidateQueries(['cartData'])
    }, [])

    useEffect(() => {
        if (productDetailData?.data?.specifications?.specifications) {
            setSpecs(JSON.parse(productDetailData?.data?.specifications?.specifications || '{}'))
        }
    }, [productDetailData])

    // Function to call the wishlist Api

    const addWishlistApi = (formData) => {
        const headers = authHeader()
        return useApi('post', '/add-wishlist', headers, formData)
    }

    // product wishlist api

    const wishList = useMutation({
        mutationFn: (formData) => {
            return addWishlistApi(formData)
        },
        onSuccess: (data) => {
            setWishlistStatus(data?.is_wishlist == 1 ? true : false)
            OpenNotificationWithIcon('success', data?.message, 3, "add_wish")
        },
        onError: () => {
            OpenNotificationWithIcon('error', 'Failed to update wishlist', 3, "add_wish")
        },
    })

    const handleWishlist = (product_id) => {
        if (!loginData?.id) {
            OpenNotificationWithIcon('error', 'Please log in to use the wishlist feature.', 3, "no_token");
            return;
        } else {
            const formData = new URLSearchParams();
            formData.append('product_id', product_id);
            wishList.mutate(formData)
        }

    }

    useEffect(() => {
        setWishlistStatus(productDetailData?.is_wishlist == 1 ? true : false);
    }, [productStatus, productDetailData])

    useEffect(() => {
        const tm = setTimeout(() => {
            if (productQuantity > 0) {
                AddToCart(productDetailData?.data, productDetailData?.path, productQuantity)
            }
        }, 1000)
        return () => clearTimeout(tm)
    }, [productQuantity])

    const handleGoToCart = () => {
        router.push('/cart')
    }

    const handleBuyNowFun = (item) => {
        AddBuyNow(item)
    }


    const [specialMedia, setSpecialMedia] = useState({
        transparent_img: "",
        video_url: "",
        banner_img: "",
        specialImages: ""
    })

    useEffect(() => {
        if (productDetailData?.data?.special_medias) {
            setSpecialMedia({
                banner_img: productDetailData?.data?.special_medias?.banner_image,
                transparent_img: productDetailData?.data?.special_medias?.transparent_img,
                video_url: productDetailData?.data?.special_medias?.product_3d_video,
                specialImages: productDetailData?.data?.special_medias?.speciality_image
            })
        }
    }, [productDetailData])

    const videoRef = useRef(null)
    const bannerVideoRef = useRef(null)

    useEffect(() => {
        if (videoRef.current || bannerVideoRef.current) {
            videoRef.current?.play()
            bannerVideoRef.current?.play()
        }
    }, [videoRef, bannerVideoRef])

    function checkFileType(filename) {
        // Define arrays of image and video file extensions
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.webp'];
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

    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: aniData,
        rendererSettings: {
            preserveAspectRatio: 'xMidYMid slice'
        }
    };


    return (
        isProductDataLoading
            ? <div
                className='w-full h-screen bg-[#f8f3e6] flex items-center justify-center'
            >
                <Lottie options={defaultOptions}
                    height={200}
                    width={200}
                />
            </div>
            : productDetailData.success
                ? <div class="pt-[101px]  bg-[#f8f3e6]">
                    <main class="flex gap-16 flex-col-reverse items-center md:flex-row lg:gap-5 md:gap-0 ">
                        <motion.div
                            initial={{
                                opacity: 0,
                                x: -220
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            transition={{
                                duration: 0.8,
                            }}
                            class="justify-center w-[90%] max-w-[380px] rounded-xl overflow-hidden md:rounded-none mb-8 md:mb-0 lg:max-w-[450px]">
                            {!specialMedia.banner_img
                                ? <video
                                    src="/images/product_detail/bv1.mov"
                                    muted={true}
                                    ref={bannerVideoRef}
                                    autoPlay={true}
                                    controls={false}
                                    loop={true}
                                    className='w-full md:h-full md:min-h-screen object-cover'
                                />
                                : checkFileType(specialMedia.banner_img) === 'Video'
                                    ? <video
                                        src={productDetailData?.path[0].baseurl + productDetailData?.path[0].path_for_img_video + specialMedia.banner_img}
                                        muted={true}
                                        ref={bannerVideoRef}
                                        autoPlay={true}
                                        controls={false}
                                        loop={true}
                                        className='w-full md:h-full md:min-h-screen object-cover'
                                    />
                                    : <img src={specialMedia.banner_img ? productDetailData?.path[0].baseurl + productDetailData?.path[0].path_for_img_video + specialMedia.banner_img : '/images/product_detail/b1.webp'} alt="Coffee Machine" class="object-cover rounded w-full md:h-full md:min-h-screen" />
                            }
                        </motion.div>
                        <div class="flex-1 relative flex flex-col bg-[#f8f3e6] text-center justify-center gap-4 md:gap-8 mt-8 lg:mt-0 py-0 lg:py-8">
                            <div className="max-w-lg mx-auto flex flex-col items-center ">
                                <motion.img
                                    initial={{
                                        opacity: 0,
                                        y: -120,
                                        scale: 0.8
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        y: 0,
                                        scale: 1
                                    }}
                                    viewport={{
                                        once: true
                                    }}
                                    transition={{
                                        duration: 0.5,
                                    }}
                                    src={
                                        specialMedia.transparent_img
                                            ? `${productDetailData?.path[0]?.baseurl + productDetailData?.path[0]?.path_for_transperent_img}${productDetailData?.data?.special_medias?.transparent_img}`
                                            : `${productDetailData?.path[0]?.baseurl + productDetailData?.path[0]?.product_url}/${productDetailData?.data?.productsingleimg[0]?.product_img}`
                                    } alt="Product" class="mb-6 w-[80%] object-contain object-center aspect-square rounded-lg" />
                                <h1 class="main-heading mid text-[#222] mb-4 ">{productDetailData?.data?.product_name}</h1>
                                {!(productDetailData?.data?.payment_quote === 1) &&
                                    <p class="text-xl sm:text-2xl lg:text-4xl mb-0 font-heading text-brand-primary font-extrabold">
                                        Amount: {
                                            new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(
                                                productDetailData?.data?.price
                                            )
                                        }</p>
                                }
                            </div>
                            <div className='flex gap-7 justify-center'>
                                {
                                    productDetailData?.data?.payment_quote === 1 ?
                                        <button className="bg-[#b87333] text-white py-2 px-8 text-sm rounded-md hover:bg-[#a8672f] transition duration-300"
                                            onClick={() => showModal("query")}
                                        >
                                            Get Quotes
                                        </button>
                                        :
                                        <>
                                            {/* {
                    btnStatus ?
                      <> */}
                                            {
                                                (token ? productDetailData?.data?.cart.length > 0 : cartData?.find((item) => item?.id === productDetailData?.data?.id)?.quantity > 0) ?
                                                    <>
                                                        <div className="action-buttons">
                                                            <Tooltip title="Quantity">
                                                                <Button size='large'> <MinusOutlined onClick={() => updateCartItems(productDetailData?.data, 'minus')} />{token ? productDetailData?.data?.cart[0]?.quantity : cartData?.find((item) => item?.id === productDetailData?.data?.id)?.quantity}<PlusOutlined onClick={() => updateCartItems(productDetailData?.data, 'plus')} /></Button>
                                                            </Tooltip>
                                                        </div>

                                                        <button onClick={() => handleGoToCart(productDetailData?.data)} className="bg-[#b87333] text-white py-2 px-8 text-sm rounded-md hover:bg-[#a8672f] transition duration-300">
                                                            Go to Cart
                                                        </button>

                                                    </>
                                                    :
                                                    <button onClick={() => AddToCart(productDetailData?.data, productDetailData?.path[0]?.baseurl, 1)} className="bg-[#b87333] text-white py-2 px-8 text-sm rounded-md hover:bg-[#a8672f] transition duration-300">
                                                        Add to Cart
                                                    </button>
                                            }

                                            {/* </> */}



                                            <button className="bg-[#b87333] text-white py-2 px-8 text-sm rounded-md hover:bg-[#a8672f] transition duration-300"
                                                onClick={() => { handleBuyNowFun(productDetailData?.data); sessionStorage.setItem('buyNow', 1) }}
                                            >
                                                Buy Now
                                            </button>
                                        </>
                                }
                            </div >
                            {/* <p className='text-sm lg:text-lg text-gray-500 '>
                                Want to buy this in bulk? <button className='underline' onClick={() => showModal("bulk_order")}>Click here</button>
                            </p> */}
                            <div className='absolute top-6 right-6'>
                                <Tooltip title={wishlistStatus == true ? "Remove from wishlist" : "Add to Wishlist"}>
                                    <span>
                                        <svg xmlns="http://www.w3.org/2000/svg" onClick={() => handleWishlist(productDetailData?.data?.id)} fill={wishlistStatus == true ? "red" : "none"} viewBox="0 0 24 24" strokeWidth={wishlistStatus == true ? "0" : "1.5"} stroke="currentColor" class="size-6">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                        </svg>
                                    </span>
                                </Tooltip>
                            </div>
                        </div >
                    </main >
                    <section class="bg-white flex flex-col items-center gap-10 py-16 md:py-24 lg:py-36">
                        <motion.p
                            initial={{
                                opacity: 0
                            }}
                            whileInView={{
                                opacity: 1
                            }}
                            viewport={{
                                once: true
                            }}
                            transition={{
                                duration: 1
                            }}
                            class="text-[#000000] text-justify mb-4 w-[90%] sm:w-[80%] md:w-[70%] lg:w-[60%] !text-xl !lufga-font [&_span]:!text-xl [&_span]:!lufga-font" dangerouslySetInnerHTML={{ __html: description }}>
                        </motion.p>
                    </section>

                    <div class="bg-[#f8f3e6] flex flex-col overflow-hidden">
                        {productDetailData?.data?.specialities.length !== 0 &&
                            <main class="grid grid-cols-1 md:grid-cols-2 w-full  md:gap-10">

                                <div className="col-span-1 p-6 h-full flex items-center justify-center">
                                    <div className='max-w-[650px]'>
                                        {productDetailData?.data?.specialities.length === 0 ? (
                                            <p className="text-center text-lg lg:text-xl">No Data Available</p>
                                        ) : (
                                            productDetailData?.data?.specialities.map((item, index) => (
                                                item ? (
                                                    <motion.div key={index}
                                                        initial={{
                                                            opacity: 0,
                                                            x: -120
                                                        }}
                                                        whileInView={{
                                                            opacity: 1,
                                                            x: 0
                                                        }}
                                                        viewport={{
                                                            once: true
                                                        }}
                                                        transition={{
                                                            duration: 0.8,
                                                            delay: 0.2 * index
                                                        }}
                                                    >
                                                        <h2 className="text-2xl lg:text-4xl text-[#9C6644] mb-4 lg:mb-6">{item?.speciality}</h2>
                                                        <p className="text-base lg:text-lg text-[#000000] mb-6 lg:mb-10" dangerouslySetInnerHTML={{ __html: item?.description }}></p>
                                                    </motion.div>
                                                ) : null
                                            ))
                                        )}
                                    </div>
                                </div>

                                <div class="col-span-1 p-6 md:p-0 flex items-center justify-center md:justify-end">
                                    <motion.img
                                        initial={{
                                            opacity: 0,
                                            x: 220
                                        }}
                                        whileInView={{
                                            opacity: 1,
                                            x: 0
                                        }}
                                        viewport={{
                                            once: true
                                        }}
                                        transition={{
                                            duration: 0.8,
                                        }}
                                        src={specialMedia.specialImages ? productDetailData?.path[0].baseurl + productDetailData?.path[0].path_for_img_video + specialMedia.specialImages : '/images/product_detail/b2.jpg'}
                                        alt="Coffee Machine"
                                        class="w-full max-w-[650px] rounded-lg md:max-w-[450px] h-full max-h-[400px] md:max-h-auto md:min-h-screen object-cover object-bottom"
                                    />
                                </div>
                            </main>
                        }
                        <div className='pt-16 lg:pt-32 px-4 lg:px-28'>
                            <h2 className='main-heading mid mb-10'>Product Gallery</h2>
                            {swiperImages.length > 4 ? (
                                <Swiper
                                    className='py-10 lg:py-14 w-full'
                                    modules={[Navigation]}
                                    slidesPerView={1}
                                    breakpoints={{
                                        640: { slidesPerView: 2, spaceBetween: 20 },
                                        768: { slidesPerView: 3, spaceBetween: 30 },
                                        1024: { slidesPerView: 4, spaceBetween: 30 },
                                    }}
                                    spaceBetween={20}
                                >
                                    {swiperImages.map((item, index) => (
                                        <SwiperSlide key={index}>
                                            <div className='relative aspect-square rounded-lg overflow-hidden'>
                                                <ImageWithLoader
                                                    fill={true}
                                                    // src={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].product_url}/${item?.product_img}`}
                                                    // alt={`Product ${index + 1}`}
                                                    // sizes='100%'
                                                    className='aspect-square object-cover object-center'
                                                    // priority={true}

                                                    src={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].product_url}/${item?.file_1024_x_1024}`}
                                                    smSrc={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].product_url}/${item?.file_200_x_200}`}
                                                    alt={`Product Image ${index + 1}`}
                                                // className='aspect-square object-cover object-center w-full'
                                                />
                                                {/* <Image

                                        /> */}
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                    <div className='pt-8 lg:pt-12 pb-16 lg:pb-20 flex justify-center items-center'>
                                        <SwiperNavButtons />
                                    </div>
                                </Swiper>
                            ) : (
                                <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-14 w-full pb-16 lg:pb-32 relative'>
                                    {swiperImages.map((item, index) => (
                                        <div key={index} className='relative aspect-square rounded-lg overflow-hidden'>
                                            <ImageWithLoader
                                                fill={true}
                                                // src={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].product_url}/${item?.product_img}`}
                                                src={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].product_url}/${item?.file_1024_x_1024}`}
                                                smSrc={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].product_url}/${item?.file_200_x_200}`}
                                                alt={`Product ${index + 1}`}
                                                // sizes='100%'
                                                className='aspect-square object-cover object-center'
                                            // priority={true}
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                            {Array.isArray(productDetailData?.data?.three_sixty_images) && productDetailData?.data?.three_sixty_images.length !== 0 &&
                                <>
                                    <h2 className="main-heading mid mb-10">
                                        Product 360 images
                                    </h2>
                                    {
                                        productDetailData?.data?.three_sixty_images.length > 4
                                            ? <Swiper
                                                className='py-10 lg:py-14 w-full'
                                                modules={[Navigation]}
                                                slidesPerView={1}
                                                breakpoints={{
                                                    640: { slidesPerView: 2, spaceBetween: 20 },
                                                    768: { slidesPerView: 3, spaceBetween: 30 },
                                                    1024: { slidesPerView: 4, spaceBetween: 30 },
                                                }}
                                                spaceBetween={20}
                                            >
                                                {productDetailData?.data?.three_sixty_images?.map((item, index) => (
                                                    <SwiperSlide key={index}>
                                                        <div className='relative aspect-square rounded-lg overflow-hidden'>
                                                            <ImageWithLoader
                                                                fill={true}
                                                                // src={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].path_for_img_video}${item?.three_sixty_images}`}
                                                                src={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].path_for_img_video}${item?.three_sixty_images}`}
                                                                smSrc={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].path_for_img_video}${item?.three_sixty_images}`}
                                                                alt={`Product 360 image ${index + 1}`}
                                                                className='aspect-square object-cover object-center'
                                                                priority={false}
                                                            />
                                                        </div>
                                                    </SwiperSlide>
                                                ))}
                                                <div className='pt-8 lg:pt-12 pb-16 lg:pb-20 flex justify-center items-center'>
                                                    <SwiperNavButtons />
                                                </div>
                                            </Swiper>
                                            : <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-14 w-full pb-16 lg:pb-32 relative'>
                                                {productDetailData?.data?.three_sixty_images?.map((item, index) => (
                                                    <div key={index} className='relative aspect-square rounded-lg overflow-hidden'>
                                                        <ImageWithLoader
                                                            fill={true}
                                                            src={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].path_for_img_video}${item?.three_sixty_images}`}
                                                            smSrc={`${productDetailData?.path[0].baseurl + productDetailData?.path[0].path_for_img_video}${item?.three_sixty_images}`}
                                                            alt={`Product 360 image ${index + 1}`}
                                                            // sizes='100%'
                                                            className='aspect-square object-cover object-center'
                                                            priority={false}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                    }
                                </>
                            }
                        </div>

                    </div>
                    {
                        productDetailData?.data?.features.map?.length !== 0 &&
                        <div class="p-8 sm:p-16 lg:p-32 bg-white overflow-hidden">
                            <h2 class="main-heading mid font-serif text-[#8b5a2b] mb-8">Essential Features</h2>
                            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-x-10 md:gap-y-14">
                                {productDetailData?.data?.features.map((item, index) => (
                                    item ? (
                                        <motion.div key={index}
                                            initial={{
                                                opacity: 0,
                                                x: -220
                                            }}
                                            whileInView={{
                                                opacity: 1,
                                                x: 0
                                            }}
                                            viewport={{
                                                once: true
                                            }}
                                            transition={{
                                                duration: 0.6,
                                                delay: 0.15 * index
                                            }}
                                            className='flex flex-col gap-3'
                                        >
                                            <h3 class="text-lg sm:text-2xl lg:text-3xl font-semibold text-black">{item?.feature}</h3>
                                            <p class="text-gray-600 text-sm sm:text-lg" dangerouslySetInnerHTML={{ __html: item?.description }}>

                                            </p>
                                        </motion.div>
                                    ) : null
                                ))}
                            </div>
                        </div>
                    }
                    {specialMedia.video_url &&
                        <div className='w-full py-16 bg-brand-primary overflow-hidden'>
                            <div className='container flex flex-col gap-8 items-center justify-between'>
                                <h3 className='main-heading mid text-white capitalize'>
                                    product Video
                                </h3>
                                <motion.video
                                    initial={{
                                        opacity: 0,
                                        y: 120
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        y: 0
                                    }}
                                    viewport={{
                                        once: true
                                    }}
                                    transition={{
                                        duration: 0.6,
                                    }}
                                    src={'https://api.growthgrids.com/idealcoffeemachine_staging/uploads/image_video/' + specialMedia.video_url}
                                    className="w-[80%] max-w-[680px] object-cover rounded-lg"
                                    controls={true}
                                    // ref={videoRef}
                                    muted
                                    loop
                                />
                            </div>
                        </div>
                    }
                    {
                        specs &&
                        <div class="bg-[#f8f3e6]">
                            <div class=" py-24 container mx-auto">
                                <h1 class="main-heading mid font-serif text-[#9C6644] mb-8">Technical Specifications</h1>
                                <div class="flex items-center justify-start ">
                                    <ul class="text-lg w-full">
                                        {Object.entries(specs).map(([key, value], index) => (
                                            <li key={index} className="my-4 py-2 border-b border-black w-full flex flex-col sm:flex-row justify-between sm:items-center">
                                                <h5 className='text-base sm:text-lg lg:text-xl text-black'>{key.charAt(0).toUpperCase() + key.slice(1)}:</h5>
                                                <p className='text-base sm:text-lg lg:text-xl text-black' dangerouslySetInnerHTML={{
                                                    __html: value
                                                }}></p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    }
                    {/* <div className='w-full bg-brand-primary text-white py-8'>
                        <div className="container opacity-70">
                            <h4 className='text-sm sm:text-base lg:text-lg mb-2'>Terms and Conditions:</h4>
                            <p className='text-xs sm:text-sm text-opacity-60 text-white'>Images shown are for reference purposes only. For details on what is included with your machine, please contact the sales representative or local dealer you are in contact with.</p>
                        </div>
                    </div> */}

                    <QueryModal bulkOrder={bulkOrder} productId={productDetailData?.data?.id} handleCancel={handleCancel} isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} productName={productDetailData?.data?.product_name} />

                    <ProductJsonLd product={{
                        name: productDetailData?.data?.product_name,
                        img: `${productDetailData?.path[0]?.baseurl + productDetailData?.path[0]?.product_url}/${productDetailData?.data?.productsingleimg[0]?.product_img}`,
                        description: cleanHtml(productDetailData?.data?.description)
                    }} />

                </div >
                : <>
                    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
                        <div className="text-center max-w-md">
                            {/* <AlertCircle
                                className="mx-auto mb-6 text-red-500"
                                size={100}
                                strokeWidth={1.5}
                            /> */}
                            <div className='flex justify-center mb-8'>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-24 text-brand-primary">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                                </svg>

                            </div>

                            <h1 className="text-3xl font-bold text-gray-800 mb-4">
                                Product Not Found
                            </h1>
                            <p className="text-gray-600 mb-6">
                                We're sorry, but the product you are looking for seems to have disappeared.
                                It may have been removed, sold out, or the link might be incorrect.
                            </p>
                            <div className="flex justify-center space-x-4">
                                <Button>
                                    <Link href="/">
                                        Go to Home
                                    </Link>
                                </Button>
                                {/* <Button >
                                    <Link href="/products">
                                        Browse Products
                                    </Link>
                                </Button> */}
                            </div>
                        </div>
                    </div>
                </>
    )
}