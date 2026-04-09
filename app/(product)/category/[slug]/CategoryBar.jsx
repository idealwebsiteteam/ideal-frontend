'use client'
import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { useMutation, useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { authHeader } from '@/utils/authHeader';
import { useApi } from '@/hooks/useApi';
import { Button, Modal, Spin, Tooltip } from 'antd';
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon';
import { useAddToCart } from '../../../../hooks/useAddToCart'
import { useBuyNow } from '../../../../hooks/useBuyNow';
import QueryModal from '@/components/query/QueryModal';
import { useUpdateCart } from '../../../../hooks/useUpdateCart'


import Link from 'next/link';
import dynamic from 'next/dynamic';
import ProductGrid from './ProductGrid';

const CategoryBanner = dynamic(() => import('../../../../components/banners/CategoryBanner'), {
    ssr: false,
    loading: () => <div className="flex animate-pulse items-center justify-center w-full h-[40vh] sm:h-[55vh] lg:h-[60vh] lg:min-h-[300px] bg-black bg-opacity-25 rounded">
        <svg className="w-10 h-10 text-gray-200 dark:text-gray-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 18">
            <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z" />
        </svg>
    </div>
})
const GalleryModal = dynamic(() => import('../../../../components/GalleryModal'), {
    ssr: false,
    loading: () => <></>
})




export default function CategoryBar({ params }) {
    // const params = useParams()
    const { loginData, token } = useSelector(state => state.auth)
    // console.log("loginData", loginData)
    const { cartData } = useSelector(state => state.dynamicCart);

    const [wishlistStatus, setWishlistStatus] = useState({})
    const [productId, setProductId] = useState()
    const [queryId, setQueryId] = useState()
    const [bulkOrder, setBulkOrder] = useState('')
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [productName, setProductName] = useState('')
    const [openGallery, setOpenGallery] = useState({ gallery: [], status: false })

    const { AddToCart } = useAddToCart();
    const { AddBuyNow } = useBuyNow();
    const { updateCartItems } = useUpdateCart()

    const router = useRouter()
    // const getLocalProduct = JSON.parse(localStorage.getItem('items'))
    // const token = localStorage?.getItem('token')

    const handleCancel = () => {
        setIsModalOpen(false);
        setBulkOrder('')
    };

    const handleCloseGallery = () => {
        // console.log("enter cancle fun")
        setOpenGallery({ gallery: null, status: false })
    }

    // console.log("open galley", openGallery)
    // const { data: productsVal, isLoading, status: productStatus, mutate: productMutate } = useMutation({
    //     mutationFn: productCategoryApi
    // })

    // useEffect(() => {
    //     const token = localStorage.getItem('token')
    //     if(token){
    //         productMutate()
    //     }
    // }, [])

    // useEffect(() => {
    //     if (productStatus === 'success') {
    //         let obj = {};
    //         productsVal?.data?.forEach((item) => {
    //             item.quantity = 0
    //             obj[item?.id] = item?.is_wishlist;
    //         });
    //         setWishlistStatus(obj);
    //     }
    // }, [productStatus, productsVal])

    // Function to call the addWishlist Api 


    // add wishlist item api



    const handleBuyNowFun = (item, quantity) => {
        if (item?.stock_quantity <= 0) {
            OpenNotificationWithIcon('error', 'Stock is not available', 3, "stock error")
        } else {
            AddBuyNow(item, quantity)
        }
    }


    const handleProductClick = (product_slug, id) => {
        if (params?.slug !== "accessories") {
            router.push(`/product/${product_slug}`)
        }
        localStorage.setItem('productId', id)
    }

    const handleCartBtn = (item) => {
        setProductIdCart(item?.id)
        if (item?.stock_quantity <= 0) {
            OpenNotificationWithIcon('error', `${item?.product_name} is out of stock`)
        }
        else {
            setBtnStatus((pre) => {
                const btnState = pre[item?.id]?.status || false
                return {
                    ...pre,
                    [item.id]: {
                        status: !btnState
                    }

                }
            })
            setProductQuantity((prevQuantities) => {
                const newQuantity = {
                    ...prevQuantities,
                    [item.id]: {
                        ...item,
                        quantity: 1
                    }
                };

                AddToCart(item, productsVal?.product_path, newQuantity[item?.id]?.quantity)
                return newQuantity
            });
        }
    }





    // new Methods and new performance 


    const [fetchKey, setFetchKey] = useState('init')
    const productCategoryApi = () => {
        const formData = new URLSearchParams();
        const authState = localStorage.getItem('authState') ? JSON.parse(localStorage.getItem('authState')) : null;
        if (authState?.token) {
            formData.append('user_id', authState?.loginData?.id)
        }
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/get-category-detail', headers, formData, params?.slug)
    }
    const [productsVal, setProductsVal] = useState([])
    const { data: productsData, isLoading } = useQuery({
        queryKey: [fetchKey],
        queryFn: productCategoryApi,
    })

    useEffect(() => {
        if (productsData) {
            setProductsVal(productsData)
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
            OpenNotificationWithIcon('error', 'Please log in to use the wishlist feature.', 3, "not_login");
            return;
        } else {
            setProductId(id)
            const formData = new URLSearchParams();
            formData.append('product_id', id);
            wishList.mutate(formData)
        }
    }

    const handleGalleryOpen = (item, index) => {

        const filterArr = item.slice(index)
        const newArr = [...new Set([...filterArr, ...item])]
        setOpenGallery({ gallery: newArr, status: true })
    }

    const showModal = (key, item) => {
        setProductName(item?.product_name)
        setQueryId(item?.id)
        setBulkOrder(key)
        setIsModalOpen(true);
    };

    return (
        <>
            <CategoryBanner
                slug={params?.slug}
                pageSlider={productsVal?.page_slider}
                categoryData={productsVal?.category?.categories?.assign_slider?.page_slider}
            />

            <div className='product_detail relative w-full overflow-hidden'>
                <img src="/images/coffee-svg.png" className='w-[165px] absolute top-0 left-0 z-0' />
                <img src="/images/coffee-svg-2.png" className='w-[165px] absolute top-1/2 right-0 -translate-y-1/2 z-0' />
                <img src="/images/coffee-leaf-svg.png" className='w-[165px] absolute bottom-0 left-0 z-0' />
                <img src="/images/coffee-machine-svg.png" className='w-[400px] absolute bottom-[-160px] right-[-150px] z-0' />
                <div className="container mx-auto z-10 relative ">
                    <div className='main-heading text-brand-primary mb-8 sm:mb-12 lg:mb-20 text-center'>
                        <h1>Our {params?.slug
                            .split('-')
                            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                            .join(' ')
                        }</h1>
                    </div>
                    

                    <ProductGrid
                        params={params}
                        productsVal={productsVal}
                        handleAddToWishList={(id) => handleAddToWishList(id)}
                        handleGalleryOpen={(item, index) => handleGalleryOpen(item, index)}
                        showModal={(key, item) => showModal(key, item)}
                        AddToCart={(item, baseUrl, quantity) => AddToCart(item, baseUrl, quantity)}
                        updateCartItems={(item, val) => updateCartItems(item, val)}
                        handleBuyNowFun={(item, quantity) => handleBuyNowFun(item, quantity)}
                    />
                </div>
            </div>
            <QueryModal
                bulkOrder={bulkOrder}
                productId={queryId}
                handleCancel={handleCancel}
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                productName={productName}
            />
            <GalleryModal
                handleCloseGallery={handleCloseGallery}
                openGallery={openGallery}
                productBaseUrl={productsVal?.product_path}
            />
        </>
    )
}
