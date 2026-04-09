"use client"
import React from 'react';
import { Button, Select } from 'antd';
import { Form } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
// import '../../styles/cart.scss'
import '../../../app/styles/cart.scss'


export default function PaymentCard() {
    return (
        <div className="cart col-span-2">
            <div className="cart-details margin-bottomm">
                <h2 className="text-xl font-semibold mb-5">Card Totals</h2>
                <div className="box">
                    <div>
                        <p className='grey_text'>Sub-Total</p>
                        <p>&#8377; 550000</p>
                    </div>
                    <div>
                        <p className='grey_text'>Shipping</p>
                        <p>Free</p>
                    </div>
                    <div>
                        <p className='grey_text'> Discount</p>
                        <p>&#8377;0</p>
                    </div>

                    {/* <div>
                                    <p className='grey_text'>Order Discount</p>
                                    <p>&#8377; {cartTotal?.order_discount}</p>
                                </div>

                                <div>
                                    <p className='grey_text'>First Order Discount</p>
                                    <p>&#8377; {cartTotal?.first_order_discount}</p>
                                </div> */}
                    <div>
                        <p className='grey_text'>Saving Amount</p>
                        <p> &#8377;5</p>
                    </div>
                    {/* <div>
                                    <p className='grey_text'>GST</p>
                                    <p>&#8377; 132456</p>
                                </div> */}
                    <hr className='line my-5' />
                    <div className="">
                        <p className='grey_text'><b>Total</b></p>
                        <p><b>&#8377;
                            ₹54995</b></p>
                    </div>
                </div>
                <div className="cart-btn" onClick={() => { token && router.push('/checkout') }}>
                    <Button className="!rounded">Proceed to Checkout <ArrowRightOutlined style={{ color: '#fff' }} /></Button>
                </div>
            </div>
            <div className="cart-coupon">
                <h2 className="text-xl font-semibold mb-5">Coupon Codes</h2>
                {/* <hr className='hrrrrr_2 my-5' /> */}
                <div className="box">
                    <div className='form'>
                        <Form
                            name="forget-password"
                            layout="vertical"
                            className="signin-form"
                        // style={{ cursor: "pointer" }}
                        >
                            <Form.Item
                                name="coupon"
                                label=""
                            // rules={[
                            //     { type: 'email', message: 'The input is not valid E-mail!' },
                            //     { required: true, message: 'Please input your E-mail!' },
                            // ]}

                            >
                                {/* <Select placeholder='Email Address' /> */}
                                <Select
                                    showSearch
                                    optionFilterProp="children"
                                    allowClear
                                    placeholder="Select Coupon"
                                    suffixIcon={
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#747474" className="size-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                        </svg>}
                                    // options={couponList?.data.map((item, index) => {
                                    //     return {
                                    //         value: item?.coupon_code,
                                    //         label: item?.coupon_code
                                    //     }
                                    // })}
                                    // onChange={(value) => handleSelectChange('client_id', value)}
                                    // value={parseInt(filter?.client_id) || ''}
                                    filterOption={(input, option) =>
                                        option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0
                                    }

                                >
                                </Select>
                            </Form.Item>
                            <Form.Item>
                                <Button htmlType='submit' type='primary' key='submit'>
                                    Apply Coupon
                                </Button>
                            </Form.Item>
                        </Form>
                    </div>
                </div>
            </div>
        </div>
    )
}