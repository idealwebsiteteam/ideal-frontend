'use client'
import React, { useState } from "react";
import { Table, Button, Tag, Space, Modal, Steps } from "antd";
import { AimOutlined, DeleteOutlined, RollbackOutlined } from '@ant-design/icons';
import { useApi } from '@/hooks/useApi'
import { authHeader } from '@/utils/authHeader';
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { OpenNotificationWithIcon } from "../../../../utils/OpenNotificationWithIcon";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, ChevronUp, Package } from 'lucide-react';

export default function TrackOrderCard() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [trackOrder, setTrackOrder] = useState({})
    const [cancelOrderItem, setCancelOrderItem] = useState('')
    const [error, setError] = useState('')
    const queryClient = useQueryClient()



    const showModal = (id) => {
        setIsModalOpen(true);
        const filterData = orderdetail?.data?.order_item?.filter(item => item?.id === id)
        const [expandOrder] = filterData
        const [expadedImage] = expandOrder?.products?.productimages
        const newOrderData = { ...orderdetail?.data, order_item: '', price: expandOrder?.price, products: expandOrder?.products, image: expadedImage?.file_name, quantity: expandOrder?.quantity, path: orderdetail?.path }
        setTrackOrder(newOrderData)
    }
    const [isdeleteOpen, setIsdeleteOpen] = useState({ status: false, id: null });

    const handleOk = () => {
        setIsModalOpen(false);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const description = "kdajhfskidfhshfisuhfdbsahfusih ";

    const handleOrderDetail = (id) => {
        const formData = new URLSearchParams()
        formData.append('id', id)
        const headers = authHeader()
        return useApi('post', '/get-order-details', headers, formData, '')
    }
    const { data: orderdetail } = useQuery({
        queryKey: ['orderDetails'],
        queryFn: () => handleOrderDetail(JSON.parse(localStorage.getItem('orderId')))
    })

    // console.log(orderdetail, "orderdetail")
    // const data = orderdetail?.data?.map((item, index) => {
    //     const { product_name, product_slug, id } = item?.products
    //     const [fileName] = item?.products?.productimages
    //     const imagePath = `${orderdetail?.path}/${fileName?.file_name}`
    //     return {
    //         key: index + 1,
    //         id: item?.id,
    //         status: item?.status,
    //         order: {
    //             image: imagePath,
    //             name: product_name,
    //             slug: product_slug,
    //             order_id: item?.order_id,
    //             product_id: id

    //         },
    //         quantity: item?.quantity,

    //     }
    // })
    const handleCancelApi = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/cancel-order-item', headers, data, '')
    }

    const cancelOrder = useMutation({
        mutationFn: (data) => handleCancelApi(data),
        onSuccess: (data) => {
            OpenNotificationWithIcon('success', data?.message, 2)
            queryClient.invalidateQueries(['orderDetails'])
            setIsdeleteOpen({ status: false, id: null });
        }
    })

    const displayCancle = () => {

        if (cancelOrderItem === '') return setError('Cancel reason is required')
        const formData = new URLSearchParams()
        formData.append('id', isdeleteOpen?.id)
        formData.append('status', '5')
        formData.append('cancel_reason', cancelOrderItem)
        cancelOrder.mutate(formData)

    }

    const handleCancleOrder = (id) => {
        setIsdeleteOpen({ status: true, id });
    }

    //handle input space
    const handleKeyDown = (e) => {
        const { selectionStart } = e?.target;
        if (e.key === ' ' && selectionStart === 0) {
            e.preventDefault(); // Prevent space at the start of the input
        }
    }

    const columns = [
        {
            title: "S.No.",
            dataIndex: "key",
            key: "key",
            align: "center",
        },
        {
            title: "My Orders",
            dataIndex: "order",
            key: "order",
            render: (order) => {
                return (
                    <>
                        <div className="flex items-center" >
                            <Link href={`/product/${order?.slug}`}>

                                <img
                                    src={order.image}
                                    alt={order.name}
                                    className="w-12 h-12 rounded object-cover mr-4"
                                />
                            </Link>
                            <div>{order.name}</div>


                        </div>
                    </>
                )
            },
        },
        {
            title: "Quantity",
            dataIndex: "quantity",
            key: "quantity",
            align: "center",
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            align: "center",
            render: (status) => (
                <Tag className="rounded-full px-4 py-1 text-blue-500 bg-blue-100 border border-blue-400">
                    {status !== 5 ? 'Order Confirmed' : 'Cancelled Order'}
                </Tag>
            ),
        },
        {
            title: "Action",
            key: "action",
            align: "center",
            render: (item, record) => {
                return (
                    <>
                        <Space size="middle">
                            <Button icon={<AimOutlined />} className="border px-4 py-2" onClick={() => showModal(item?.id)}>Track Order</Button>
                            {
                                item?.status !== 5 &&
                                <Button icon={<DeleteOutlined />} className="border px-4 py-2" onClick={() => handleCancleOrder(record?.id)}>Cancel Order</Button>

                            }
                            {
                                item?.status === 4 &&
                                <>
                                    <Button icon={<RollbackOutlined />} className="border px-4 py-2">Return Product</Button>
                                    <Button icon={<RollbackOutlined />} className="border px-4 py-2">Returned</Button>
                                </>
                            }

                        </Space>
                    </>
                )
            },
        },
    ];


    const [expandedOrders, setExpandedOrders] = React.useState({});

    const toggleOrder = (orderId) => {
        setExpandedOrders(prev => ({
            ...prev,
            [orderId]: !prev[orderId]
        }));
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(amount);
    };

    const getStatusBadge = (status) => {
        const statusMap = {
            0: { text: 'Order Failed', color: 'bg-red-100 text-red-800' },
            1: { text: 'Order Confirmed', color: 'bg-blue-100 text-blue-800' },
            2: { text: 'In Transit', color: 'bg-purple-100 text-purple-800' },
            3: { text: 'Out for Delivery', color: 'bg-indigo-100 text-indigo-800' },
            4: { text: 'Delivered', color: 'bg-green-100 text-green-800' },
            5: { text: 'Return Requested', color: 'bg-orange-100 text-orange-800' },
            6: { text: 'Return Accepted', color: 'bg-cyan-100 text-cyan-800' },
            7: { text: 'Returned', color: 'bg-slate-100 text-slate-800' },
            8: { text: 'Cancelled', color: 'bg-red-100 text-red-800' },
            9: { text: 'Payment Failed', color: 'bg-rose-100 text-rose-800' }
        };

        const defaultStatus = { text: 'Unknown', color: 'bg-gray-100 text-gray-800' };
        return statusMap[status] || defaultStatus;
    };

    return (
        <>
            {/* <div className="p-[100px]">
                <Table
                    columns={columns}
                    dataSource={data}
                    pagination={false}
                    className="rounded-lg shadow-lg"
                />
            </div> */}
            <div className="max-w-4xl mx-auto p-4 space-y-4">
                <h1 className="text-2xl font-bold mb-6">Order History</h1>
                {orderdetail?.data?.map((order) => (
                    <div key={order.id} className="border rounded-lg shadow-sm bg-white">
                        <div
                            className="p-4 cursor-pointer flex items-center justify-between"
                            onClick={() => toggleOrder(order.id)}
                        >
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Package className="w-5 h-5 text-gray-500" />
                                    <span className="font-medium">Order #{order.order_id}</span>
                                </div>
                                <div className="text-sm text-gray-500">
                                    Ordered At {formatDate(order.created_at)}
                                </div>
                                <div className="mt-3 sm:hidden">
                                    <div className="font-medium">{formatCurrency(order.total_amount)}</div>
                                    <div className="text-sm text-gray-500">{order.order_item.length} items</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right hidden sm:block">
                                    <div className="font-medium">{formatCurrency(order.total_amount)}</div>
                                    <div className="text-sm text-gray-500">{order.order_item.length} {order.order_item.length > 1 ? "items" : "item"}</div>
                                </div>
                                {expandedOrders[order.id] ?
                                    <ChevronUp className="w-5 h-5 text-gray-500" /> :
                                    <ChevronDown className="w-5 h-5 text-gray-500" />
                                }
                            </div>
                        </div>

                        {expandedOrders[order.id] && (
                            <div className="border-t p-4">
                                <div className="space-y-4">
                                    {order.order_item.map((item) => (
                                        <div key={item.id} className="flex items-center justify-between">
                                            <div className="flex items-start gap-4">
                                                <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center">
                                                    {/* <Package className="w-8 h-8 text-gray-400" /> */}
                                                    <img
                                                        src={orderdetail?.path + item?.products?.productsingleimg[0]?.file_620_x_620}
                                                        alt={item.products.product_name}
                                                    />
                                                </div>
                                                <div>
                                                    <div className="font-medium">{item.products.product_name}</div>
                                                    <div className="text-sm text-gray-500">Quantity: {item.quantity}</div>
                                                    <div className="text-sm text-gray-500">Per unit price: {item.price}</div>
                                                    <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${getStatusBadge(item.status).color}`}>
                                                        {getStatusBadge(item.status).text}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-medium">{formatCurrency((typeof item?.price === "string" ? Number(item.price) : item.price) * item.quantity)}</div>
                                                <div className="text-sm text-gray-500">Total</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* 
            <Modal
                title="Track your Order"
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                footer={
                    <div className='mt-4'>
                        <Button onClick={handleCancel} className="bg-brand-primary text-white hover:text-black">Go Back</Button>
                    </div>
                }
                className="order_detailsDrawer"
                width={850}
            >
                <div className="  ">
                    <h2 className="py-8 font-bold text-2xl">{trackOrder?.order_id} </h2>
                    <Steps
                        current={1}
                        items={[
                            {
                                title: 'Finished',
                                description,
                            },
                            {
                                title: 'In Progress',
                                description,
                                subTitle: 'Left 00:00:08',
                            },
                            {
                                title: 'Waiting',
                                description,
                            },
                        ]}
                    />
                    <div className="mt-6">
                        <h2 className="text-2xl font-bold">Your Order</h2>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center">
                                <Link href={`/product/${trackOrder?.products?.product_slug}`}>
                                    <img src={`${trackOrder?.path}/${trackOrder?.image}`} alt="coffeeMachine" className="w-52 h-52" />

                                </Link><span className="text-xl font-semibold">{trackOrder?.products?.product_name}</span>
                            </div>
                            <div className="flex flex-col">
                                <h3> &#8377; {trackOrder?.price}</h3>
                                <p className="text-gray-400">Oty: {trackOrder?.quantity}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6">
                        <h2 className="text-xl font-semibold">Delivery at</h2>
                        <p>{trackOrder?.first_name} {trackOrder?.last_name}</p>
                        <p>{trackOrder?.address} , {trackOrder?.country} , {trackOrder?.state}, {trackOrder?.city} , {trackOrder?.zip_code}</p>
                        <p>{trackOrder?.mobile_number}</p>
                    </div>

                </div>
            </Modal> */}

            {/* <Modal title="Basic Modal" open={isdeleteOpen?.status} onOk={() => { setIsdeleteOpen({ status: false, id: null }); setError(''); setCancelOrderItem('') }} onCancel={() => { setIsdeleteOpen({ status: false, id: null }); setError(''); setCancelOrderItem('') }}
                footer={
                    <div>
                        <input type="text" value={cancelOrderItem} placeholder="Enter reason" style={{ border: '1px solid #000' }} onChange={(e) => setCancelOrderItem(e?.target?.value)} onKeyDown={handleKeyDown} />
                        {error && <p style={{ color: 'red' }}>{error}</p>}
                        <Button onClick={displayCancle} className="bg-brand-primary text-white hover:text-black">Cancel Order</Button>
                    </div>
                }
            >
                <div className='flex  flex-col justify-center items-center'>
                    <h2 className='text-2xl font-bold'>Are you sure to cancel this order?</h2>
                    <img src="/images/icons/trash-bin.png" alt="" className='w-[200px] h-[200px] mt-10 ' />
                </div>
            </Modal > */}
        </>
    )
}
