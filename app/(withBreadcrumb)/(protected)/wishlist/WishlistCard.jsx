"use client"
import { Table, Button, Tooltip, Spin, notification } from 'antd';
import { ShoppingCartOutlined, CloseCircleOutlined, } from '@ant-design/icons';
import Image from 'next/image';
import '../../../styles/wishlist.scss'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApi } from '@/hooks/useApi';
import { authHeader } from '@/utils/authHeader';
import { useSelector } from 'react-redux';
import { OpenNotificationWithIcon } from '../../../../utils/OpenNotificationWithIcon'
import React from 'react'
import QueryModal from '@/components/query/QueryModal';
import { render } from '@react-three/fiber';
import { useUpdateCart } from '@/hooks/useUpdateCart';

export default function WishlistCard() {
    const [flattenProject, setFlattenProject] = useState([])
    // console.log("flattenProject", flattenProject)
    const { token } = useSelector(state => state?.auth)
    const router = useRouter()
    const queryClient = useQueryClient()
    const { updateCartItems } = useUpdateCart()

    // Function to call the API
    const retrieveWishlistData = () => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", })
        return useApi('get', '/wishlist', headers)
    }

    // fetch wishlist data
    const { data: wishlistData, isLoading, isError } = useQuery({
        queryKey: ['wishlist'],
        queryFn: retrieveWishlistData,
        retry: false,
        onError: (error) => console.log(error, 'error')
    });



    // Function to call the API
    const deleteWishlisthook = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", })
        return useApi('post', '/add-wishlist', headers, data)
    }

    const [showRemoveMessage, setShowRemoveMessage] = useState(true)

    // mutation code
    const wishlistMutation = useMutation({
        mutationFn: (data) => deleteWishlisthook(data),
        onError: () => OpenNotificationWithIcon('error', 'Product not removed from wishlist', 2),
        onSuccess: () => {
            queryClient.invalidateQueries(['wishlist'])
            if (showRemoveMessage) {
                OpenNotificationWithIcon('success', 'Product removed from wishlist', 2)
            }
            setShowRemoveMessage(true)
        }
    })

    // remove wishlist
    const removeWishlist = (id) => {
        const formData = new URLSearchParams()
        formData.append('product_id', id !== null ? id : '')
        wishlistMutation.mutate(formData)
    }
    // Function to call the API
    const handleAddToCart = (data) => {
        const headers = authHeader({ 'contentType': "application/json" })
        return useApi('post', '/add-cart', headers, data)
    }

    // Add to cart mutation
    const AddCartMutation = useMutation({
        mutationFn: (data) => handleAddToCart(data),
        onError: (error) => OpenNotificationWithIcon('error', error?.response?.data?.message || 'catch error', 2),
        onSuccess: (data) => {
            console.log(data, "data")
            OpenNotificationWithIcon('success', 'Product successfully added to cart', 1)
            localStorage?.removeItem('items')
            setShowRemoveMessage(false)
            removeWishlist(data?.data[0]?.product_id)
            // router.push(`/cart`)
            return
        }
    })

    // Add to cart
    const AddToCart = (item) => {

        const cartFormData = {
            "product_id": item?.id,
            "quantity": 1,
            "coupon_code": ''
        }

        if (!token) {
            let items = JSON.parse(localStorage.getItem('items')) || [];
            const existingItemIndex = items.findIndex((itm) => itm?.id === item?.id);
            if (existingItemIndex !== -1) {
                items[existingItemIndex].quantity += 1;
            } else {
                const newItem = {
                    "id": item?.id,
                    "product_name": item?.product_name,
                    "product_slug": item?.product_slug,
                    "quantity": 1,
                    "price": item?.price,
                    "coupon_code": ''
                };
                items.push(newItem);
            }
            localStorage.setItem('items', JSON.stringify(items));
            // router.push('/cart')
            return
        } else {
            console.log("else case")
            AddCartMutation.mutate([cartFormData]);
        }
    }

    useEffect(() => {
        const flattenData = wishlistData?.data?.map(item => {
            const { id, product_name, product_slug, price, stock_quantity, is_wishlist, payment_quote } = item?.product
            return {
                id, product_name, product_slug, price, stock_quantity, is_wishlist, payment_quote,
                productImg: item?.product?.productsingleimg[0]?.product_img,
            }
        })

        if (flattenData?.length > 0) {
            setFlattenProject(flattenData)
        }

    }, [wishlistData])

    useEffect(() => {
        if (isError) {
            setFlattenProject([])
        }
    }, [isError])

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [productName, setProductName] = useState("")
    const [productId, setProductId] = useState("")

    const columns = [
        {
            title: 'Products',
            dataIndex: 'product_name',
            key: 'Products',
            render: (text, item) => (
                <div className="product-cell">
                    <img src={`${wishlistData?.product_path}${item?.productImg}`} alt="img1wish" width={100} height={100} />
                    <Link href={`/product/${item?.product_slug}`} className="text-xl hover:text-[#9C6644]">{item?.product_name}</Link>
                </div>
            ),

        },
        {
            title: 'Price',
            dataIndex: 'price',
            key: 'Price',
            render: (text, item) => (
                <>
                    <span>{item?.payment_quote == 1 ? "" : "₹ " + item?.price}</span>
                </>
            )
        },
        {
            title: 'Stock Status',
            dataIndex: 'stock_quantity',
            key: 'Stock_Status',
            render: (text, item) => {
                return (
                    <>
                        {item?.payment_quote == 1
                            ? <></>
                            : <span className="stock-status">{item?.stock_quantity > 0 ? 'In Stock' : 'Out Of Stock'}</span>
                        }
                    </>
                )
            },
        },
        {
            title: 'Actions',
            dataIndex: 'Actions',
            key: 'Actions',
            width: '250px',
            render: (text, item) => (
                item?.payment_quote == 1
                    ? <div className='action-buttons items-center'>
                        <Button size='large' type='primary' onClick={() => {
                            setProductId(item?.id)
                            setProductName(item?.product_name)
                            setIsModalOpen(true)
                        }}>Get Quote</Button>
                        <Tooltip title="Removed from wishlist">
                            <Button type="danger" icon={<CloseCircleOutlined />} onClick={() => removeWishlist(item?.id)} />
                        </Tooltip>
                    </div>
                    : <div className="action-buttons items-center">
                        {console.log(item, "inner item")}
                        <Tooltip title={item?.stock_quantity <= 0 ? '' : "Move to cart"}>
                            <Button className='add-to-cart-btn' disabled={item?.stock_quantity <= 0 ? true : false} onClick={() => AddToCart(item, "", 1)}> Move to Cart <ShoppingCartOutlined /></Button>
                        </Tooltip>
                        <Tooltip title="Removed from wishlist">
                            <Button type="danger" icon={<CloseCircleOutlined />} onClick={() => removeWishlist(item?.id)} />
                        </Tooltip>
                    </div>

            ),
        },
    ];



    const handleCancel = () => {
        setIsModalOpen(false);
    };

    return (
        <>
            {
                isLoading ?
                    <Spin size="large" />
                    :
                    <div className='overflow-auto'>
                        <div className='w-max md:w-full'>
                            <Table className='w-full' dataSource={flattenProject} columns={columns} pagination={false} />
                        </div>
                        <QueryModal bulkOrder={"query"} productId={productId} handleCancel={handleCancel} isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} productName={productName} />
                    </div>

            }
        </>
    )
}
