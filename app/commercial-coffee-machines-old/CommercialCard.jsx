'use client'
import React, { useRef } from 'react'
import { authHeader } from '@/utils/authHeader'
import { useApi } from '@/hooks/useApi'
import { useMutation } from '@tanstack/react-query'
import Marquee from 'react-fast-marquee'
import TextScrollAnimation from '@/components/animatedComp/TextScrollAnimation'
import { useSelector } from 'react-redux'
import { Button, Form, Input } from 'antd'
import { motion, useInView } from 'framer-motion'
import Faq from './faq'
import SuccessStories from '@/components/sections/SuccessStories';

export const CommercialCard = () => {
    const [form] = Form.useForm();
    const openNotificationWithIcon = (type, message, duration) => {
        notification[type]({
            message: message,
            placement: 'top'
        })
    }
    const handleKeyDown = (e) => {
        const { selectionStart } = e.target;
        if (e.key === ' ' && selectionStart === 0) {
            e.preventDefault(); // Prevent space at the start of the input
        }
    }

    const contactApi = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/contact-us', headers, data)

    }

    const handleContact = useMutation({
        mutationFn: (formData) => contactApi(formData),
        onError: (error) => {
            openNotificationWithIcon("Something went wrong", error)
        },
        onSuccess: (data) => {
            form.resetFields();
            openNotificationWithIcon(data?.message)
        }

    })

    const handleSubmit = (values) => {
        const formData = new URLSearchParams();
        formData.append('first_name', values.first_name)
        formData.append('last_name', values.last_name)
        formData.append('email', values.email)
        formData.append('contact_number', values.contact_number)
        handleContact.mutate(formData)
    }

    const currentWidth = useSelector((state) => state.ui.screenSize)

    const ourbrandsref = useRef(null)

    const isourbrandsVisible = useInView(ourbrandsref, { amount: 1 })
    return (
        <>
            <div className='mt-20'>
                <div className="mb-8 sm:mb-16 lg:mb-24" >
                    <h2 className="main-heading mid text-center mb-6 sm:mb-10 lg:mb-14">Our Clients</h2>
                    <div ref={ourbrandsref}>
                        <Marquee play={isourbrandsVisible} gradient gradientColor="white" pauseOnHover gradientWidth={currentWidth > 1000 ? 100 : currentWidth / 10}>
                            {Array(22).fill(0).map((_, i) => {
                                return (
                                    <div>
                                        <img className='h-24 md:h-36 mr-5 md:mr-8' src={'/images/corporate/brand-logos/b' + (i + 1) + ".png"} />
                                    </div>
                                )
                            })}
                        </Marquee>
                    </div>
                </div>
                <SuccessStories />
            </div>
            <Faq />
            <section className="py-12 sm:py-20 lg:py-28 bg-[#fcf7f2]">
                <div className="container">
                    <div className="grid items-center grid-cols-1 md:grid-cols-2 gap-14 md:gap-28">
                        <motion.h2
                            className="text-[#9c6644] main-heading mid leading-[110%]"
                            initial={{ y: 150, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.45, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            Contact us for <br /> Any query
                        </motion.h2>

                        <Form
                            form={form}
                            name="basic"
                            className='w-full p-10 bg-white rounded-xl border border-[#9c6644]'
                            autoComplete="off"
                            onFinish={handleSubmit}
                            layout='vertical'
                        >
                            <Form.Item
                                name="first_name"
                                className='form-item'
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please enter First Name!',
                                    },
                                ]}
                            >
                                <Input size='large' className="!h-16 !rounded !text-lg !px-4 !border-2 placeholder-gray-500" placeholder='First Name*' onKeyDown={handleKeyDown} />
                            </Form.Item>
                            <Form.Item
                                name="last_name"
                                className='form-item'
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please enter Last Name!',
                                    },
                                ]}
                            >
                                <Input size='large' className='!h-16 !rounded !text-lg !px-4 !border-2 placeholder-gray-500' placeholder='Last Name*' onKeyDown={handleKeyDown} />
                            </Form.Item>
                            <Form.Item
                                name="email"
                                className='email'
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please enter Email Id!',
                                    },

                                    {
                                        type: 'email',
                                        message: 'Please enter a valid email address!'
                                    }
                                ]}
                            >
                                <Input size='large' className='!h-16 !rounded !text-lg !px-4 !border-2 placeholder-gray-500' placeholder='Email*' onKeyDown={handleKeyDown} />
                            </Form.Item>

                            <Form.Item
                                name="contact_number"
                                className='phone-item'
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please enter phone number!',
                                    }
                                ]}
                            >
                                <Input size='large' className='!h-16 !rounded !text-lg !px-4 !border-2 placeholder-gray-500' placeholder='Phone Number*' maxLength={10} onKeyDown={handleKeyDown} />
                            </Form.Item>

                            <Form.Item className='mt-10'>
                                <Button htmlType="submit" size='large' className='btn_one !text-xl !transition-all !px-7 !py-4 !h-auto !border-none ' type='primary' key='submit'>
                                    Send
                                </Button>
                            </Form.Item>
                        </Form>
                    </div>

                </div>
            </section>
        </>
    )
}