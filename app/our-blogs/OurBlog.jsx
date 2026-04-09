"use client"
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link';
import Image from 'next/image';
import '@/app/styles/articles.scss'
import { useMutation, useQuery } from '@tanstack/react-query';
import { useApi } from '@/hooks/useApi';
import { Button, Flex, Form, Input, notification, Spin } from 'antd';
import BlogCarousel from '@/components/sections/home/blogCarousel'

function OurBlog() {
    const [btnDisabled, setBtnDisabled] = useState(false)
    const [form] = Form.useForm()

    // Notification Popup
    const openNotificationWithIcon = (type, message, duration) => {
        notification[type]({
            message: message,
            placement: 'top',
            duration
        })
    }
    // Function to call the API
    const postApi = () => useApi('get', '/get-all-blog')

    // fetch Data
    const { data: articles, isLoading } = useQuery({
        queryKey: ['allblogs'],
        queryFn: postApi
    })

    // Function to call the API
    const addInformation = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/contact-us', headers, data)
    }

    const submitMail = useMutation({
        mutationFn: (data) => addInformation(data),
        onError: (error) => {
            openNotificationWithIcon('error', error?.response?.data?.message, 2)
            setBtnDisabled(false)
        },
        onSuccess: (data) => {
            form.resetFields();
            openNotificationWithIcon('success', 'Subscribe newsletter successfully', 2);
            setBtnDisabled(false)
        },
    })

    const handleSubscribe = (values) => {
        setBtnDisabled(true)
        const formData = new URLSearchParams();
        formData.append('email', values.email);
        submitMail.mutate(formData)
    }

    const handleKeyDown = (e) => {
        const { selectionStart } = e.target;
        if (e.key === ' ' && selectionStart === 0) {
            e.preventDefault(); // Prevent space at the start of the input
        }
    }

    return (
        <>
            <div className="relative">
                <Image src="/images/coffee-svg.png" className=' absolute top-0 left-0' width={165} height={165} />
                <Image src="/images/coffee-svg-2.png" className='absolute top-8 right-0' width={165} height={165} />
                {/* <div className="our-blogs">
                    <motion.h2
                        initial={{
                            y: -250,
                            opacity: 0
                        }}
                        viewport={{
                            once: true
                        }}
                        whileInView={{
                            y: 0,
                            opacity: 1
                        }}
                        transition={{
                            duration: 0.45,
                            delay: 0.4
                        }}
                    >Articles & News</motion.h2>
                    <motion.p
                        initial={{
                            y: -250,
                            opacity: 0
                        }}
                        viewport={{
                            once: true
                        }}
                        whileInView={{
                            y: 0,
                            opacity: 1
                        }}
                        transition={{
                            duration: 0.45,
                            delay: 0.2
                        }}
                    >Stay informed with the latest updates from Ideal Coffee Machines. Our Articles and News section is your go-to source for in-depth insights, expert tips, and the newest trends in the coffee industry. Discover how cutting-edge technology and innovative design are transforming the way we brew and enjoy coffee. From product launches and company announcements to brewing techniques and coffee culture stories, we cover it all. Join us to explore the vibrant world of coffee and stay ahead with expert advice and industry news.</motion.p>
                </div> */}
            </div>
            <BlogCarousel />
            {/* <div className="galary">

                <div className="last-section ">

                    <div className='child-flex last_section'>

                        {
                            isLoading ? (
                                <Flex align="center" gap="middle">

                                    <Spin size='large' />
                                </Flex>
                            )
                                :
                                (
                                    articles?.data?.map((item, index) => {
                                        return (
                                            <motion.div key={index}
                                                initial={{
                                                    y: 150,
                                                    opacity: 0
                                                }}
                                                viewport={{
                                                    once: true
                                                }}
                                                whileInView={{
                                                    y: 0,
                                                    opacity: 1
                                                }}
                                                transition={{
                                                    duration: 0.45,
                                                    delay: 0.2 * index
                                                }}
                                                className='reletive-position rounded-xl overflow-hidden'
                                            >
                                                <Link href={`/articles/${item?.slug}`} onClick={() => localStorage.setItem('blogId', item?.id)} >
                                                    <Image src={`${articles?.path}${item?.image}`} alt="" width={700} height={700} className="w-full h-[600px] object-cover" />
                                                    <p>{item.title}</p>
                                                </Link>
                                            </motion.div>
                                        );
                                    })
                                )
                        }



                    </div>
                </div>
            </div> */}
{/* 
            <section className="newsletter-section relative">
                <Image src="/images/coffee-leaf-svg.png" className='absolute -bottom-4 left-0 grayscale invert brightness-0' width={245} height={373} />
                <div className="newsletter-content container grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
                    <h2 className="leading-none text-5xl text-white w-full md:w-[80%]">Subscribe to our Newsletter</h2>

                    <Form
                        form={form}
                        onFinish={handleSubscribe}
                    >
                         <Form.Item
                                name='email'
                                className='form-item'
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please enter email id!'
                                    },
                                    {
                                        type: 'email',
                                        message: 'Please enter a valid email address!'
                                    }
                                ]}
                            >
                                <Input size='large' placeholder='Enter your email' onKeyDown={handleKeyDown} />

                            </Form.Item>
                            
                            <Form.Item className='submit-btn '>
                                <Button htmlType="submit" size='large' className='brand-solid-btn' type='primary' key='submit' disabled={btnDisabled} loading={btnDisabled}>
                                    Subscribe
                                </Button>
                            </Form.Item>
                    </Form>

                    <div className="newsletter-form">
                        <input type="email" placeholder='Enter your Mail' />
                        <button>Subscribe</button>

                    </div>

                </div>
                <Image src="/images/coffee-svg-2.png" className='absolute top-3 right-0 grayscale invert brightness-0' width={245} height={373} />
            </section> */}
        </>

    )
}

export default OurBlog