"use client"
import React, { useEffect, useState } from 'react'
import { Collapse, Steps, Table } from 'antd'
import Image from 'next/image';
import '../../../styles/order.scss'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useApi } from '@/hooks/useApi'
import { authHeader } from '@/utils/authHeader';

const page = () => {

    const description = 'This is a description.';
    const text = (
        <>
            <div className='orderContent flex justify-between items-center flex-col md:flex-row'>
                <div className='orderLeft'>
                    <p className='ordr_para'>#96459761</p>
                    <div className='orderDetaill'>
                        <p>4 PRODUCTS</p>
                        <div className='odrss'>
                            <p>.ORDER PLACED IN 17 JAN, 2021 AT 7:32 PM</p>
                        </div>
                    </div>
                </div>
                <div className='orderRight'>
                    <p>$1199.00</p>
                </div>
            </div>
            <div className='delExpectedTabs'>
                <div className='delExpected_header'>
                    <p>Order expected arrival <span>23 JAN ,2021</span></p>
                </div>
                <div className='tracking_steps'>
                    <Steps
                        progressDot
                        current={1}
                        items={[
                            {
                                description: <Image src="/images/Notebook.png" alt='orderPlaced' width={32} height={32} />,
                                title: 'ORDER PLACED',
                            },
                            {
                                title: 'PACKAGING',
                                description: <Image src="/images/Package.png" alt='packaging' width={32} height={32} />,
                            },
                            {
                                title: 'ON THE ROAD',
                                description: <Image src="/images/Truck.png" alt='packaging' width={32} height={32} />,
                            },
                            {
                                title: 'DELIVERED',
                                description: <Image src="/images/Handshake.png" alt='packaging' width={32} height={32} />,
                            }
                        ]}
                    />
                </div>
            </div>

            <div className='orderActivity_section'>
                <h4>ORDER ACTIVITY</h4>
                <div className='activity_content'>
                    <div className='ordrActive'>
                        <Image src= "/images/icons/Icon.png" alt="" width={48} height={57} />
                        <div className='ordr_txt'>
                            <h4>Your order has been delivered. Thank you for shopping at Clicon!</h4>
                            <p>23 Jan, 2021 at 7:32 PM</p>
                        </div>
                    </div>
                    <div className='ordrActive'>
                        <Image src="/images/icons/Icon1.png" alt="" width={48} height={57} />
                        <div className='ordr_txt'>
                            <h4>Our delivery man (John Wick) Has picked-up your order for delivery.</h4>
                            <p>23 Jan, 2021 at 7:32 PM</p>
                        </div>
                    </div>
                    <div className='ordrActive'>
                        <Image src="/images/icons/Icon2.png" alt="" width={48} height={57} />
                        <div className='ordr_txt'>
                            <h4>Your order has reached the last mile hub.</h4>
                            <p>23 Jan, 2021 at 7:32 PM</p>
                        </div>
                    </div>
                    <div className='ordrActive'>
                        <Image src="/images/icons/Icon3.png" alt="" width={48} height={57} />
                        <div className='ordr_txt'>
                            <h4>Your order is on the way to the (last mile) hub.</h4>
                            <p>23 Jan, 2021 at 7:32 PM</p>
                        </div>
                    </div>
                    <div className='ordrActive'>
                        <Image src="/images/icons/Icon4.png" alt="" width={48} height={57} />
                        <div className='ordr_txt'>
                            <h4>Your order is successfully verified.</h4>
                            <p>23 Jan, 2021 at 7:32 PM</p>
                        </div>
                    </div>
                    <div className='ordrActive'>
                        <Image src="/images/icons/Icon5.png" alt="" width={48} height={57} />
                        <div className='ordr_txt'>
                            <h4>Your order has been confirmed.</h4>
                            <p>23 Jan, 2021 at 7:32 PM</p>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )

    const dataSource = [
        {
            key: '1',
            product: (
              <>
                <div className='product_content flex items-center'>
                  <Image src="/images/products/9.png" alt="product" width={116} height={81} />
                  <h1 className='ml-4'>Ideal La Bella Black</h1>
                </div>
              </>
            ),
            price: "₹ 240000",
            quantity: 'x1',
            subTotal: '₹ 240000'
        },
    ];

    const columns = [
        {
            title: 'PRODUCTS',
            dataIndex: 'product',
            key: 'product',
        },
        {
            title: 'PRICE',
            dataIndex: 'price',
            key: 'price',
        },
        {
            title: 'QUANTITY',
            dataIndex: 'quantity',
            key: 'quantity',
        },
        {
            title: 'SUB-TOTAL',
            dataIndex: 'subTotal',
            key: 'subTotal',
        },
    ];

    const texts = (
      <>
        {/* Scrollable table container */}
        <div className='product_table overflow-x-auto'>
          {/* Ensure table has a minimum width to trigger scrolling */}
          <div className='min-w-full md:min-w-[600px]'>
            <Table dataSource={dataSource} columns={columns} pagination={false} />
          </div>
        </div>

        <div className='product_details grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8'>
          <div className='shipping_details'>
            <p className='detail_header'>BILLING ADDRESS</p>
            <div className='reciever_details'>
              <p className='reciver_name'>KELVIN GILBERT</p>
              <p>East Tejturi Bazar, Word No. 04, Road No. 13/x, House no. 1320/C, Flat No. 5D, Dhaka - 1200, Bangladesh</p>
              <p><span>PHONE NUMBER:</span> +1-202-555-0118</p>
              <p><span>EMAIL:</span> kevin.gilbert@gmail.com</p>
            </div>
          </div>
          <div className='shipping_details'>
            <p className='detail_header'>SHIPPING ADDRESS</p>
            <div className='reciever_details'>
              <p className='reciver_name'>KELVIN GILBERT</p>
              <p>East Tejturi Bazar, Word No. 04, Road No. 13/x, House no. 1320/C, Flat No. 5D, Dhaka - 1200, Bangladesh</p>
              <p><span>PHONE NUMBER:</span> +1-202-555-0118</p>
              <p><span>EMAIL:</span> kevin.gilbert@gmail.com</p>
            </div>
          </div>
          <div className='ordr_notes'>
            <p className='detail_header'>ORDER NOTES</p>
            <p>Donec ac vehicula turpis. Aenean sagittis est eu arcu ornare, eget venenatis purus lobortis.</p>
          </div>
        </div>
      </>
    )

    const items = [
        {
            key: '1',
            label: 'ORDER DETAILS',
            children: <p>{text}</p>
        },
    ];

    const item = [
        {
            key: '1',
            label: 'Product (02)',
            children: <p>{texts}</p>
        }
    ];

    const customExpandIcon = ({ isActive }) => (
        <Image
            src="/images/ArrowLeft.png"
            alt="Expand Icon"
            width={24}
            height={24}
        />
    );

    return (
        <div className='orderDetail_container px-4 md:px-8 lg:px-16'>
            <Collapse
                items={items}
                expandIcon={customExpandIcon}
            />
            <Collapse items={item} />
        </div>
    )
}

export default page
