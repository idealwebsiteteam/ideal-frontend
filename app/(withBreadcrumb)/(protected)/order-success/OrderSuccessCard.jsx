'use client'
import React, { Suspense, useEffect } from 'react'
import '../../../styles/order.scss'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation'
import { useDispatch } from 'react-redux'
import { authHeader } from "@/utils/authHeader"
import { mainCartData } from '@/redux/cartDataDeails/dynamicCartSlice';
import { useApi } from '@/hooks/useApi'

function OrderSuccessContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const getId = searchParams.get('order_id')
    const dispatch = useDispatch();


    const handleOrder = () => {
        localStorage.setItem('orderId', JSON.stringify(getId))
        router.push('/trackorder')
    }

    const fetchCartData = () => {
        const headers = authHeader()
        return useApi('get', '/cart', headers)
    }


    // fetch cart list data
    const { data: cartApiData, isLoading, status: cartStatus } = useQuery({
        queryKey: ['cartData'],
        queryFn: fetchCartData,
        onSuccess: (data, variables, context) => {
            // if (!data?.data) {
            //     router.push(`/`);
            // }
        },
    })

    useEffect(() => {
        if (cartStatus == "success") {
            dispatch(mainCartData(cartApiData?.data))
        }
    }, [cartStatus, cartApiData])


    // useEffect(() => {
    //     window.history.pushState(null, "", window.location.href);
    //     window.onpopstate = () => {
    //         window.history.pushState(null, "", window.location.href);
    //     };
    // }, []);


    // useEffect(() => {
    //     router.replace('/order-success?status=success')
    // }, []);

    return (
        <>
            <div className='order_btns'>
                <Link href='/'>
                    <button><svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_1003_1700)">
                            <path d="M4.47852 21.457L15.843 28.0863L27.2075 21.457" stroke="#9C6644" strokeWidth="2.2729" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M4.47852 15.7744L15.843 22.4037L27.2075 15.7744" stroke="#9C6644" strokeWidth="2.2729" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M4.47852 10.0922L15.843 16.7215L27.2075 10.0922L15.843 3.46289L4.47852 10.0922Z" stroke="#9C6644" strokeWidth="2.2729" strokeLinecap="round" strokeLinejoin="round" />
                        </g>
                        <defs>
                            <clipPath id="clip0_1003_1700">
                                <rect width="30.3053" height="30.3053" fill="white" transform="translate(0.69043 0.62207)" />
                            </clipPath>
                        </defs>
                    </svg>
                        <p>Go To Home</p>
                    </button>
                </Link>

                <button className='custom_btn' onClick={handleOrder}> <p>View Order</p> <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.8916 15.7744H25.7265" stroke="white" strokeWidth="3.03053" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M17.2031 7.25146L25.7265 15.7748L17.2031 24.2982" stroke="white" strokeWidth="3.03053" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                </button>
            </div>
        </>
    )
}


// Main component with Suspense boundary
export default function OrderSuccessCard() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <OrderSuccessContent />
        </Suspense>
    )
}