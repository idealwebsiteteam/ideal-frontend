"use client"
import React, { Suspense, useState } from 'react';
import { Button, Table } from 'antd';
import axios from 'axios';
import { Card } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import '../../../styles/cart.scss'
import { useMutation, useQuery } from '@tanstack/react-query';
import { useApi } from '@/hooks/useApi'
import { authHeader } from '@/utils/authHeader';
import { useRouter, useSearchParams } from 'next/navigation';
import Addressbar from '../address/Addressbar'
import { useSelector } from 'react-redux';
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon';
import PhoneVerification from '@/components/verificationPopUp/phoneVerification';
const { Meta } = Card;

export default function CheckoutContent({ mainUrl, baseURL }) {
    const [btnDisable, setBtnDisable] = useState(false)
    const [verifyModalOpen, setIsVerifyModalOpen] = useState(false);
    const [verificationError, setVerificationError] = useState(false)
    const [otpSlug, setOtpSlug] = useState()
    const router = useRouter()
    const searchParams = useSearchParams()
    const { token } = useSelector((state) => state.auth)
    const { cartData, radioValue } = useSelector((state) => state?.dynamicCart)
    const { phoneVerify, emailVerify, loginData } = useSelector(state => state.auth)

    const search = searchParams.get('buy')

    console.log(loginData, "loginData============")

    // Function to call the API
    const fetchCartTotal = () => {
        const headers = authHeader()
        return useApi('get', '/get-cart-amount-detail', headers, null, '')
    }

    const getMobileOtp = () => {
        const headers = authHeader()
        return useApi('get', '/send-mobile-otp', headers, null)
    }

    const getMobileOtpFun = useMutation({
        mutationFn: () => {
            return getMobileOtp()
        },
    })

    const getEmailOtp = async (formData) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", Authorization: localStorage.getItem('token') });

        try {
            const emailResponse = await axios.post(mainUrl, formData, headers);
            return emailResponse.data;
        } catch (error) {
            console.error("Error sending OTP:", error);
            throw error;
        }
    };

    const getEmailOtpFun = useMutation({
        mutationFn: (formData) => {
            return getEmailOtp(formData)
        },
    })

    const showModal = (key) => {
        setOtpSlug(key)
        setIsVerifyModalOpen(true);
        const formData = new URLSearchParams();
        formData.append('email', loginData?.email);
        key == "phone" ? getMobileOtpFun.mutate() : getEmailOtpFun.mutate(formData)
    }

    const fetchBuyNowTotal = () => {
        const headers = authHeader()
        return useApi('get', '/get-all-cart-amount-detail', headers, null, '')
    }

    // fetch cart list data
    const { data: cartTotal } = useQuery({
        queryKey: ['cartTotal'],
        queryFn: () => token && (search == 'buy_now' ? fetchBuyNowTotal() : fetchCartTotal()),
        retry: false
    })

    const initiatePaymentApi = async (formData) => {
        const headers = authHeader()
        try {
            const response = await axios({
                method: 'POST',
                url: baseURL + '/payment/initiate-payment',
                data: formData,
                headers: headers,
            })
            return response?.data
        } catch (error) {
            throw error;
        }
    }
    // const router = useRouter

    const paymentMutation = useMutation({
        mutationFn: (data) => initiatePaymentApi(data),
        onSuccess: (data) => {
            const paymentUrl = data?.paymentUrl
            if (paymentUrl) {
                // router.replace(paymentUrl, )
                window.open(paymentUrl, '_blank', 'noopener,noreferrer');
            }
        },
        onError: (error) => {
            console.log("error", error?.response?.data?.error)
            OpenNotificationWithIcon('error', error?.response?.data?.message || error.message, "api error")
        }
    })

    const handleMakePayment = () => {
        console.log("radioValue", radioValue)
        if (radioValue) {
            const search = searchParams.get('buy')
            setBtnDisable(false)
            const formData = new URLSearchParams();
            formData.append('address_id', radioValue)
            search == "buy_now" && formData.append('buy_now', search)
            paymentMutation.mutate(formData)
            setVerificationError(false)
        } else {
            OpenNotificationWithIcon('error', 'Please add address to make payment', 2)
            // setBtnDisable(true)
            // setTimeout(() => {
            //     setBtnDisable(false)
            // }, 2000)
        }

        // old verification 
        // if (phoneVerify && emailVerify) {
        //     setVerificationError(false)
        //     const formData = new URLSearchParams();
        //     formData.append('address_id', radioValue)
        //     search == "buy_now" && formData.append('buy_now', search)
        //     paymentMutation.mutate(formData)
        //     if (radioValue) {
        //         const search = searchParams.get('buy')
        //         setBtnDisable(false)
        //         const formData = new URLSearchParams();
        //         formData.append('address_id', radioValue)
        //         search == "buy_now" && formData.append('buy_now', search)
        //         paymentMutation.mutate(formData)
        //         setVerificationError(false)
        //     } else {
        //         OpenNotificationWithIcon('error', 'Please Add Address', 2)
        //         setBtnDisable(true)
        //         setTimeout(() => {
        //             setBtnDisable(false)
        //         }, 2000)
        //     }
        // } else {
        //     setVerificationError(true)
        // }

    }

    const { bag_mrp = '', shipping_amt = '', reward_discount = '', order_discount = '', first_order_discount = '', idel_coffee_machine_saving = '', total_amt = '', subtotal_amount = '', } = cartTotal || {}

    const columns = [
        {
            title: "Product",
            dataIndex: "product",
            key: "product",
            render: (product) => (
                <div className="flex items-center gap-4">
                    <img
                        src={cartTotal?.path + product.productsingleimg?.[0]?.file_200_x_200}
                        alt={product.product_name}
                        className="w-16 h-16 object-cover rounded"
                    />
                    <span className="font-medium">{product.product_name}</span>
                </div>
            ),
        },
        {
            title: "Quantity",
            dataIndex: "quantity",
            key: "quantity",
            render: (quantity) => <p>{quantity}</p>,
        },
        {
            title: "Actual Price",
            dataIndex: "product",
            key: "Price",
            render: (product) => (
                <span className="line-through text-gray-500">₹ {product.compare_price}</span>
            ),
        },
        {
            title: "Offered Price",
            dataIndex: "amount",
            key: "offeredPrice",
            render: (amount) => <span className="text-green-600">₹ {amount}</span>,
        },
        {
            title: "Subtotal",
            dataIndex: "subtotal_amount",
            key: "subtotal",
            render: (subtotal) => <span className="font-semibold">₹ {subtotal}</span>,
        },
    ];
    return (
        <>
            <div className="px-4 lg:px-8 flex flex-col-reverse lg:grid lg:grid-cols-2 gap-8 my-10">
                <div>
                    <div className='overflow-auto'>
                        <div className='w-max min-w-full'>
                            <Table
                                columns={columns}
                                dataSource={(search == 'buy_now' ? cartTotal?.cart_list : cartTotal?.carts)?.map((item) => ({ ...item, key: item.id }))}
                                pagination={false}
                            />
                        </div>
                    </div>
                    <Addressbar />
                </div>
                {
                    (cartData?.length > 0 || search == 'buy_now') &&

                    <div className="">
                        <div className="cart !m-0 col-span-2">
                            <div className="cart-details margin-bottomm">
                                <h2 className="text-xl font-semibold mb-5">Cart Total</h2>
                                <div className="box">
                                    <div>
                                        <p className='grey_text'>Bag MRP</p>
                                        <p>&#8377; {bag_mrp}</p>
                                    </div>
                                    <div>
                                        <p className='grey_text'>Saving Amount</p>
                                        <p> &#8377; {idel_coffee_machine_saving}</p>
                                    </div>
                                    <div>
                                        <p className='grey_text'>Sub-Total</p>
                                        <p>&#8377; {search == 'buy_now' ? cartTotal?.cart_list[0]?.subtotal_amount : subtotal_amount}</p>
                                    </div>
                                    {/* <div>
                                        <p className='grey_text'>Shipping</p>
                                        <p>{shipping_amt !== 0 ? shipping_amt : 'Free (with purchase of ₹1000 or more)'}</p>
                                    </div> */}
                                    {/* <div>
                                        <p className='grey_text'> Discount</p>
                                        <p>&#8377; {reward_discount + order_discount + first_order_discount}</p>
                                    </div> */}




                                    <hr className='line my-5' />
                                    <div className="">
                                        <p className='grey_text'><b>Total</b></p>
                                        <p><b>&#8377;
                                            {total_amt}</b></p>
                                    </div>
                                </div>
                                {/* {
                                    verificationError &&
                                    <p className='text-[#ac1311]'>
                                        First Verify {!phoneVerify && "Phone number"}{!phoneVerify && !emailVerify && '&'}{!emailVerify && "Email"}
                                    </p>
                                } */}
                                <div className="cart-btn" >

                                    <Button className="!rounded"
                                        onClick={handleMakePayment}
                                        disabled={btnDisable}

                                    >Make payment  <ArrowRightOutlined style={{ color: '#fff' }} /></Button>
                                </div>
                            </div>
                            {/* <div className='flex justify-end gap-6'>
                                {!phoneVerify &&
                                    <Button className='bg-[#9C6644] text-white hover:!bg-gray-500 hover:!text-white' disabled={verifyModalOpen ? true : false} onClick={() => showModal("phone")} >Verify Mobile</Button>
                                }
                                {
                                    !emailVerify &&
                                    <Button className='bg-[#9C6644] text-white hover:!bg-gray-500 hover:!text-white ' onClick={() => showModal("email")} >Verify Email</Button>
                                }
                            </div> */}
                        </div>
                    </div>

                }
            </div>
            <PhoneVerification verifyModalOpen={verifyModalOpen} setIsVerifyModalOpen={setIsVerifyModalOpen} otpSlug={otpSlug} mainUrl={mainUrl} />

        </>
    )
}
