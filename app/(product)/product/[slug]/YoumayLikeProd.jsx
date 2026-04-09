"use client"
import React, { useState } from 'react';
import { TextAnimate } from '@/components/animatedComp/textAnimations';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Tooltip } from 'antd';
import { useMutation, useQuery } from '@tanstack/react-query';

const products = [
    { id: 1, image: "/images/cofeethree.png", name: "Ideal D24 Pro" },
    { id: 2, image: "/images/cofeeone.png", name: "Ideal E61" },
    { id: 3, image: "/images/cofeeone.png", name: "Ideal E61 Elegante" },
];

function YoumayLikeProd() {
    const [wishlistStatus, setWishlistStatus] = useState({})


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

    return (
        <div className='px-5 py-5 md:px-10 md:py-10 xl:px-20 xl:py-[50px] mt-12 lg:mt-20'>
            <TextAnimate once={true} animation="blurInUp" by="character" as="h2" className='main-heading mid mb-8 text-left'>
                You May also like
            </TextAnimate>

            <div className="w-full px-4">
                <Swiper
                    spaceBetween={20}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    pagination={{ clickable: true }}
                    className="product-slider"
                >
                    {products.map((product) => (
                        <SwiperSlide key={product.id}>
                            <div className="bg-white rounded-lg overflow-hidden">
                                <div className="relative">
                                    <img src={product.image} alt={product.name} className="w-full object-cover rounded-lg aspect-square" />
                                    <button className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-md">
                                        <Tooltip title={wishlistStatus == true ? "Remove from wishlist" : ""}>
                                            <span>
                                                <svg xmlns="http://www.w3.org/2000/svg" onClick={() => handleWishlist(productDetailData?.data?.id)} fill={wishlistStatus == true ? "red" : "none"} viewBox="0 0 24 24" strokeWidth={wishlistStatus == true ? "0" : "1.5"} stroke="currentColor" class="size-6">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                                </svg>
                                            </span>
                                        </Tooltip>
                                    </button>
                                </div>
                                <p className="text-left mt-4 font-normal text-xl">{product.name}</p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

        </div>
    )
}

export default YoumayLikeProd