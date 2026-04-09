"use client"
import React, { useEffect, useState } from 'react';
import { Table, Button, Tooltip, Select } from 'antd';
import { PlusOutlined, MinusOutlined } from '@ant-design/icons';
import { Card } from 'antd';
import { Form, Input } from 'antd';
import { ArrowRightOutlined, CloseCircleOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import '../../styles/cart.scss'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useApi } from '@/hooks/useApi'
import { authHeader } from '@/utils/authHeader';
import { useRouter } from 'next/navigation';
import { GrandTotal } from '@/common/cartCalculation'
import { useDispatch, useSelector } from 'react-redux';
const { Meta } = Card;
import { mainCartData } from '@/redux/cartDataDeails/dynamicCartSlice';
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon'
import { useUpdateCart } from '@/hooks/useUpdateCart';

export default function CartComp() {
    const [flattenProject, setFlattenProject] = useState([])
    const [totalCalVal, setTotalCalVal] = useState({})
    const [couponData, setCouponData] = useState()
    const { cartData } = useSelector(state => state.dynamicCart);


    const [form] = Form.useForm();
    const router = useRouter()
    const queryClient = useQueryClient()
    const dispatch = useDispatch()
    const { updateCartItems } = useUpdateCart()

    // const [token, setToken] = useState('')

    // console.log("token", token)

    // useEffect(() => {
    //     setToken(localStorage?.getItem('token'))
    // }, [])

    const token = localStorage?.getItem('token')


    // Function to call the API
    const fetchCartData = () => {
        const headers = authHeader()
        return useApi('get', '/cart', headers)
    }

    // fetch cart list data
    const { data: cartApiData, isLoading, status: cartStatus } = useQuery({
        queryKey: ['cartData'],
        queryFn: token && fetchCartData,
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

    // Function to call the API
    const removeCartCall = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", })
        return useApi('delete', '/delete-cart', headers, data)
    }

    // Mutation using useMutation
    const removeCartMutation = useMutation({
        mutationFn: (data) => removeCartCall(data),
        onError: (error) => OpenNotificationWithIcon('error', error?.response?.data?.message, 2, "add_cart"),
        onSuccess: () => {
            OpenNotificationWithIcon('success', 'Product removed from cart', 2, "add_cart"),
                queryClient.invalidateQueries(['cartData'])
        }
    })

    // remove cart item function
    const removeCartItem = (id) => {
        const token = localStorage?.getItem('token')
        if (!token) {
            const itemsString = localStorage.getItem('items');
            const itemsArray = itemsString ? JSON.parse(itemsString) : [];
            const filteredItems = itemsArray.filter((item) => item.id !== id);
            localStorage.setItem('items', JSON.stringify(filteredItems));
            setFlattenProject(filteredItems);
            dispatch(mainCartData(filteredItems));
            if (filteredItems.length === 0) {
                // router.push('/');
            }
        } else {
            const formData = new URLSearchParams()
            formData.append('id', id)
            removeCartMutation.mutate(formData, {
                onSuccess: () => {
                    const removeValue = cartData?.filter((item) => item?.id != id)
                    setFlattenProject(removeValue)
                    dispatch(mainCartData(removeValue));
                    if (removeValue?.length == 0) {
                        // router.push('/');
                    }
                }
            });
        }
    }

    // Function to call the API
    const AddCouponApi = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", })
        return useApi('post', '/apply-coupon', headers, data)
    }

    // add coupon api call
    const addCouponMutation = useMutation({
        mutationFn: (data) => AddCouponApi(data),
        onError: (error) => OpenNotificationWithIcon('error', error?.response?.data?.message, 2, "coupon_appied"),
        onSuccess: (data, variables, context) => {
            form?.resetFields()
            setCouponData(Date.now().toString())
            OpenNotificationWithIcon('success', 'Coupon Applied', 2, "coupon_appied")
        }
    })

    const handleSubmit = (values) => {
        const formData = new URLSearchParams();
        formData.append('coupon_code', values.coupon);
        addCouponMutation?.mutate(formData)
    };

    //Function to call the api

    const deleteCouponApi = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", })
        return useApi('post', '/remove-coupon', headers, data)
    }

    // delte coupon api call
    const deleteCouponMutation = useMutation({
        mutationFn: (data) => deleteCouponApi(data),
        onError: (error) => OpenNotificationWithIcon('error', error?.response?.data?.message, 2, "remove_coupon"),
        onSuccess: (data, variables, context) => {
            OpenNotificationWithIcon('success', 'Coupon Removed', 2, "remove_coupon")
            queryClient.invalidateQueries(['cartTotal'])
        }
    })

    const handleRemoveCoupon = (id) => {
        const formData = new URLSearchParams();
        formData.append('coupon_id', id);
        deleteCouponMutation.mutate(formData)
    }

    // Function to update cart Api

    const handleUpdateCartApi = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/update-cart', headers, data)
    }

    // update cart

    const updateCartMutation = useMutation({
        mutationFn: (data) => handleUpdateCartApi(data),
        onError: (error) => console.log(error, 'errro'),
        onSuccess: (data) => {
            if (data?.status === '1') {
                OpenNotificationWithIcon('success', data?.message, 2, "update_cart")
                queryClient.invalidateQueries(['cartData'])
                return
            } else {
                OpenNotificationWithIcon('error', data?.message, 2, "update_cart")
                queryClient.invalidateQueries(['cartData'])
                return
            }
        }
    })

    const handleUpdateQuantity = (item, val) => {
        let items = JSON.parse(localStorage.getItem('items')) || [];
        const existingItemIndex = items.findIndex((itm) => itm?.id === item?.id);

        if (!token) {
            if (existingItemIndex !== -1) {
                val === 'plus' ? items[existingItemIndex].quantity += 1 : (items[existingItemIndex].quantity !== 1) && (items[existingItemIndex].quantity -= 1);
                localStorage.setItem('items', JSON.stringify(items));
                setFlattenProject([...items]);
                dispatch(mainCartData([...items]));
            }
        } else {
            const formData = new URLSearchParams();
            formData.append('product_id', item?.id);
            formData.append('quantity', val === 'plus' ? (item?.quantity + 1) : (item?.quantity - 1));
            if (item?.quantity !== 1 || val !== 'minus') {
                updateCartMutation.mutate(formData);
            }
        }
    };

    const handleUpdateQuan = (item, val) => {
        const newItem = {
            id: item?.id,
            stock_quantity: item?.stock_quantity,
            cart: [
                {
                    product_id: item?.id,
                    quantity: item?.quantity
                }
            ]
        }
        updateCartItems(newItem, val)
    }

    useEffect(() => {
        const itemsString = localStorage.getItem('items');
        const itemsArray = itemsString ? JSON.parse(itemsString) : [];

        if (!token) {
            setFlattenProject(itemsArray);
            dispatch(mainCartData(itemsArray));
        } else {
            console.log("flatternData", cartApiData?.data)
            const flatternData = cartApiData?.data?.map(item => {
                const { id, product_name, product_slug, price, compare_price } = item?.product;
                return { id, product_name, product_slug, price, quantity: item?.quantity, stock_quantity: item?.product?.stock_quantity, file_name: item?.product?.productsingleimg[0]?.product_img, compare_price };
            });
            const combinedData = [...(flatternData || []), ...itemsArray];
            setFlattenProject(combinedData);
            dispatch(mainCartData(combinedData));
        }
    }, [cartApiData, token]);


    // Function to call the API
    const fetchCouponData = () => {
        const headers = authHeader()
        return useApi('get', '/get-coupon', headers, null, '')
    }

    // fetch cart list data
    // const { data: couponList } = useQuery({
    //     queryKey: ['couponData'],
    //     queryFn: () => token && fetchCouponData(),
    //     onSuccess: (data, variables, context) => {
    //         if (!data?.data) {
    //             router.push(`/`);
    //         }
    //     }
    // })

    // Function to call the API
    const fetchCartTotal = () => {
        const headers = authHeader()
        return useApi('get', '/get-cart-amount-detail', headers, null, '')
    }

    // fetch cart list data
    const { data: cartTotal } = useQuery({
        queryKey: ['cartTotal', couponData],
        queryFn: () => token && fetchCartTotal(),
        retry: false
    })

    useEffect(() => {
        const cartItems = localStorage?.getItem('items')
        const cartItemsArray = JSON.parse(cartItems);
        if (cartItems?.length != 0) {
            const totalVal = GrandTotal(cartItemsArray)
            setTotalCalVal(totalVal);
        }
    }, [token, cartData])

    const columns = [
        {
            title: 'Products',
            dataIndex: 'product_name',
            key: 'Products',
            render: (text, item) => (
                <div className="product-cell flex gap-3 min-w-[300px]">
                    <CloseCircleOutlined onClick={() => removeCartItem(item?.id)} />
                    <img src={token ? `${cartApiData?.path}${item?.file_name}` : item?.file_name} alt="img1wish" width={70} height={70} />
                    <Link href={`/product/${item?.product_slug}`}><p className='text-base lg:text-2xl mt-2'>{item?.product_name}</p></Link>
                </div>
            ),
        },
        {
            title: 'Quantity',
            dataIndex: 'quantity',
            key: 'Quantity',
            render: (text, item) => (
                <div className="action-buttons">
                    <Tooltip title="Quantity">
                        <Button> <MinusOutlined onClick={() => handleUpdateQuan(item, 'minus')} />{item?.quantity}<PlusOutlined onClick={() => handleUpdateQuan(item, 'plus')} /></Button>
                    </Tooltip>
                </div>
            ),
        },
        {
            title: 'Actual Price',
            dataIndex: 'compare_price',
            key: 'ActualPrice',
            render: (item) => <p>₹ {item}</p>
        },
        {
            title: 'Offered Price',
            dataIndex: 'price',
            key: 'OfferedPrice',
            render: (item) => <p>₹ {item}</p>
        },
        {
            title: 'Subtotal',
            dataIndex: 'subtotal',
            key: 'Subtotal',
            render: (text, item) => <p>₹ {eval(item?.price * item?.quantity)}</p>
        },
    ];

    console.log("totalCalVal", totalCalVal)

    return (
        <>
            <div className="cart_main">
                <div className="px-4 lg:px-20 grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-12">
                    <div className="col-span-1 lg:col-span-3">
                        <h2 className="text-2xl lg:text-4xl mb-4 font-semibold lg:mb-10">Shopping Cart</h2>
                        <div className="overflow-x-auto">
                            <Table dataSource={cartData} columns={columns} pagination={false} />
                        </div>
                        {/* <hr className="my-4 lg:my-6" />
                        <button className="return_btn" onClick={() => router.back()}>
                            <ArrowLeftOutlined /> RETURN TO SHOP
                        </button> */}
                    </div>
                    {cartData?.length !== 0 && (
                        <div className="col-span-1 lg:col-span-2 mt-8 lg:mt-0">
                            <div className="cart-details mb-6">
                                <h2 className="text-xl lg:text-2xl font-semibold mb-4 lg:mb-5">Cart Total</h2>
                                <div className="box p-4 bg-gray-50">
                                    <div className="flex justify-between mb-2">
                                        <p className="text-gray-600">Bag MRP</p>
                                        <p>&#8377; {token ? cartTotal?.bag_mrp || 0 : totalCalVal?.sub_total || 0}</p>
                                    </div>
                                    <div className="flex justify-between mb-4">
                                        <p className="text-gray-600">Saving Amount</p>
                                        <p>&#8377; {token ? cartTotal?.idel_coffee_machine_saving : totalCalVal?.discount_amt_val}</p>
                                    </div>
                                    <div className="flex justify-between mb-2">
                                        <p className="text-gray-600">Sub-Total</p>
                                        <p>&#8377; {token ? cartTotal?.subtotal_amount || 0 : totalCalVal?.total || 0}</p>
                                    </div>
                                    {/* <div className="flex justify-between mb-2">
                                        <p className="text-gray-600">Shipping</p>
                                        <p>{token ? cartTotal?.shipping_amt !== 0 ? cartTotal?.shipping_amt : 'Free' : totalCalVal?.shipping_charge_val !== 0 ? totalCalVal?.shipping_charge_val : 'Free'}</p>
                                    </div> */}
                                    {/* <div className="flex justify-between mb-2">
                                        <p className="text-gray-600">Discount</p>
                                        <p>&#8377; {token ? cartTotal?.reward_discount + cartTotal?.order_discount + cartTotal?.first_order_discount : totalCalVal?.discount_amt_val}</p>
                                    </div> */}

                                    <hr className="my-4" />
                                    {cartTotal?.applied_Coupon && (
                                        <>
                                            <div className="flex justify-between">
                                                <h3>{cartTotal?.applied_Coupon}</h3>
                                                <Button onClick={() => handleRemoveCoupon(cartTotal?.coupon_id)}>Remove</Button>
                                            </div>
                                            <hr className="my-4" />
                                        </>
                                    )}
                                    <div className="flex justify-between">
                                        <p className="text-gray-600"><b>Total</b></p>
                                        <p><b>&#8377; {token ? cartTotal?.total_amt : totalCalVal?.total}</b></p>
                                    </div>
                                </div>
                                <div className="cart-btn mt-6" onClick={() => { token ? router.push('/checkout') : router.push('/signin') }}>
                                    <Button className="w-full rounded">Proceed to Checkout <ArrowRightOutlined /></Button>
                                </div>
                            </div>
                            {/* <div className="cart-coupon mt-6">
                                <h2 className="text-xl lg:text-2xl font-semibold mb-4 lg:mb-5">Coupon Codes</h2>
                                <div className="box p-4 bg-gray-50">
                                    <Form form={form} name="coupon" onFinish={handleSubmit} layout="vertical">
                                        <Form.Item name="coupon" label="">
                                            <Select
                                                showSearch
                                                optionFilterProp="children"
                                                allowClear
                                                placeholder="Select Coupon"
                                                suffixIcon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#747474" className="size-5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                                </svg>}
                                                options={couponList?.data?.map(item => ({
                                                    value: item?.coupon_code,
                                                    label: item?.coupon_code
                                                }))}
                                                filterOption={(input, option) =>
                                                    option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0
                                                }
                                            />
                                        </Form.Item>
                                        <Form.Item>
                                            <Button htmlType="submit" type="primary" className="w-full">Apply Coupon</Button>
                                        </Form.Item>
                                    </Form>
                                </div>
                            </div> */}
                        </div>
                    )}
                </div>
            </div>

        </>
    )
}