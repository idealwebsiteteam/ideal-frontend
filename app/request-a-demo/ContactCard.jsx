'use client'
import React, { useState } from 'react'
import { Form, Input, Button, Collapse, notification } from 'antd'
import TextArea from 'antd/es/input/TextArea'
import { motion } from 'framer-motion'
import { useMutation } from '@tanstack/react-query';
import { authHeader } from '@/utils/authHeader';
import { useApi } from '@/hooks/useApi';
import { useFetchData } from '@/hooks/useFetchData'
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon'
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import FaqsDemo from '@/components/sections/home/faqsDemo';
import ContactForm from '@/components/ContactFormTwo'

const { Panel } = Collapse;
export const ContactCard = () => {
    const [form] = Form.useForm();
    const [btnDisabled, setBtnDisabled] = useState(false)

    const { queryData: faqData, isLoading } = useFetchData('get', '/get-faq-list', 'contactfaq')

    // simplify Faq Data
    const newFaqData = faqData?.data?.map((item) => {
        return {
            key: String(item?.id),
            label: item?.question,
            children: item?.answer
        }
    })

    // Function to call the API
    const handleContact = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" })
        return useApi('post', '/contact-us', headers, data)
    }


    // Mutation using useMutation
    const mutation = useMutation({
        mutationFn: (formData) => handleContact(formData),
        onError: (error) => {
            OpenNotificationWithIcon('error', error?.response?.data?.message, 2)
            setBtnDisabled(false)
        },
        onSuccess: (data) => {
            form.resetFields();
            OpenNotificationWithIcon('success', 'Contact information added successfully', 2);
            setBtnDisabled(false)
        },
    })

    // Form submission handler
    const onFinish = (values) => {
        console.log('contact')
        setBtnDisabled(true)
        const formData = new URLSearchParams();
        formData.append('first_name', values?.first_name);
        formData.append('last_name', values?.last_name);
        formData.append('email', values?.email)
        formData.append('contact_number', values?.contact_number)
        formData.append('message', values?.message)
        mutation.mutate(formData)
    }


    //handle input space
    const handleKeyDown = (e) => {
        const { selectionStart } = e.target;
        if (e.key === ' ' && selectionStart === 0) e.preventDefault(); // Prevent space at the start of the input
    }

    const handleMobileKeyDown = (e) => {
        const key = e.key;
        // Allow numeric keys (0-9), backspace, delete, and arrow keys
        if (!/[0-9]/.test(key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight'].includes(key)) {
            e.preventDefault();
        }
    }

    const validatePhoneNumber = (_, value) => {
        const phoneNumberPattern = /^[1-9][0-9]{9}$/; // Ensures 10 digits and does not start with 0
        if (!value) {
            return Promise.reject("");
        } else if (!phoneNumberPattern.test(value)) {
            return Promise.reject("Phone number must be 10 digits and cannot start with 0!");
        } else {
            return Promise.resolve();
        }
    }
    const faqs = [
        "Who should use the app?",
        "What features does the app offer?",
        "Is the app free to use?",
        "How do I create an account?",
    ];

    const customExpandIcon = ({ isActive }) =>
        isActive ? (
            <MinusOutlined className="text-2xl text-[#000]" />
        ) : (
            <PlusOutlined className="text-2xl text-[#000]" />
        );

    return (
        <>
            <section className='w-full h-[40vh] sm:h-[55vh] lg:h-[60vh] lg:min-h-[300px] relative flex items-center justify-center bg-no-repeat bg-cover bg-bottom ' style={{ backgroundImage: `url(/images/contact_us/bannerImage.webp)` }}>
                <div className="banner_content">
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
                            delay: 0.2
                        }}
                        className='main-heading text-white'
                    >Request A Demo</motion.h2>
                </div>
            </section>
            <div className='contact-section relative py-24'>
                <div className="container mx-auto grid md:grid-cols-2 grid-cols-1 gap-5 relative z-10">

                    <div className=''>
                        <motion.div className='max-w-[450px]'
                            initial={{
                                x: -250,
                                opacity: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            whileInView={{
                                x: 0,
                                opacity: 1
                            }}
                            transition={{
                                duration: 0.45,
                                delay: 0.3
                            }}
                        >
                            <h1 className='main-heading mid mb-3 lg:mb-5'>Book a Demo</h1>
                            <p>Experience Ideal Coffee Machines live with a personalised demo. Book a demo and find the right coffee machine for your business.</p>

                            <div className='contact_detail'>
                                {/* <div className='contact_cntent'>
                                    <svg width="42" height="52" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M13.8138 42.516C13.417 42.516 13.0564 42.3357 12.8039 42.0471C11.5055 40.5684 0 27.476 0 20.2625C0 12.6523 6.20357 6.44873 13.8138 6.44873C21.424 6.44873 27.6275 12.6523 27.6275 20.2625C27.6275 27.4399 16.1221 40.5684 14.8237 42.0471C14.5712 42.3357 14.2105 42.516 13.8138 42.516ZM13.8138 9.18984C7.7184 9.18984 2.74111 14.1671 2.74111 20.2625C2.74111 25.0234 9.99064 34.5091 13.8138 39.0536C17.6369 34.5452 24.8864 25.0234 24.8864 20.2625C24.8864 14.1671 19.9091 9.18984 13.8138 9.18984Z" fill="#9C6644" />
                                        <path d="M13.8136 27.3677C9.99046 27.3677 6.88867 24.2659 6.88867 20.4427C6.88867 16.6196 9.99046 13.5178 13.8136 13.5178C17.6367 13.5178 20.7385 16.6196 20.7385 20.4427C20.7385 24.2659 17.6367 27.3677 13.8136 27.3677ZM13.8136 16.2589C11.5053 16.2589 9.62979 18.1344 9.62979 20.4427C9.62979 22.751 11.5053 24.6265 13.8136 24.6265C16.1219 24.6265 17.9974 22.751 17.9974 20.4427C17.9974 18.1344 16.1219 16.2589 13.8136 16.2589Z" fill="#9C6644" />
                                    </svg>

                                    <p className='capitalize'>
                                        Anand bhawan, D 193, Kanti Chandra Rd, <br />
                                        opp. pareek college, Kanti Nagar, <br />
                                        Sindhi Camp, Jaipur, Rajasthan <br />
                                        302016
                                    </p>
                                </div> */}
                                <div className='contact_cntent'>
                                    <svg width="42" height="52" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M13.8138 42.516C13.417 42.516 13.0564 42.3357 12.8039 42.0471C11.5055 40.5684 0 27.476 0 20.2625C0 12.6523 6.20357 6.44873 13.8138 6.44873C21.424 6.44873 27.6275 12.6523 27.6275 20.2625C27.6275 27.4399 16.1221 40.5684 14.8237 42.0471C14.5712 42.3357 14.2105 42.516 13.8138 42.516ZM13.8138 9.18984C7.7184 9.18984 2.74111 14.1671 2.74111 20.2625C2.74111 25.0234 9.99064 34.5091 13.8138 39.0536C17.6369 34.5452 24.8864 25.0234 24.8864 20.2625C24.8864 14.1671 19.9091 9.18984 13.8138 9.18984Z" fill="#9C6644" />
                                        <path d="M13.8136 27.3677C9.99046 27.3677 6.88867 24.2659 6.88867 20.4427C6.88867 16.6196 9.99046 13.5178 13.8136 13.5178C17.6367 13.5178 20.7385 16.6196 20.7385 20.4427C20.7385 24.2659 17.6367 27.3677 13.8136 27.3677ZM13.8136 16.2589C11.5053 16.2589 9.62979 18.1344 9.62979 20.4427C9.62979 22.751 11.5053 24.6265 13.8136 24.6265C16.1219 24.6265 17.9974 22.751 17.9974 20.4427C17.9974 18.1344 16.1219 16.2589 13.8136 16.2589Z" fill="#9C6644" />
                                    </svg>

                                    <p className='capitalize w-1/2 flex-grow lufga-font !font-light !text-sm lg:!text-lg '>
                                        Via Meravigli, 2, <br />
                                        20123 Milano I, Italy
                                    </p>
                                </div>
                                <div className='contact_cntent'>
                                    <svg width="42" height="52" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M13.8138 42.516C13.417 42.516 13.0564 42.3357 12.8039 42.0471C11.5055 40.5684 0 27.476 0 20.2625C0 12.6523 6.20357 6.44873 13.8138 6.44873C21.424 6.44873 27.6275 12.6523 27.6275 20.2625C27.6275 27.4399 16.1221 40.5684 14.8237 42.0471C14.5712 42.3357 14.2105 42.516 13.8138 42.516ZM13.8138 9.18984C7.7184 9.18984 2.74111 14.1671 2.74111 20.2625C2.74111 25.0234 9.99064 34.5091 13.8138 39.0536C17.6369 34.5452 24.8864 25.0234 24.8864 20.2625C24.8864 14.1671 19.9091 9.18984 13.8138 9.18984Z" fill="#9C6644" />
                                        <path d="M13.8136 27.3677C9.99046 27.3677 6.88867 24.2659 6.88867 20.4427C6.88867 16.6196 9.99046 13.5178 13.8136 13.5178C17.6367 13.5178 20.7385 16.6196 20.7385 20.4427C20.7385 24.2659 17.6367 27.3677 13.8136 27.3677ZM13.8136 16.2589C11.5053 16.2589 9.62979 18.1344 9.62979 20.4427C9.62979 22.751 11.5053 24.6265 13.8136 24.6265C16.1219 24.6265 17.9974 22.751 17.9974 20.4427C17.9974 18.1344 16.1219 16.2589 13.8136 16.2589Z" fill="#9C6644" />
                                    </svg>

                                    <p className='capitalize w-1/2 flex-grow lufga-font !font-light !text-sm lg:!text-lg '>
                                        Shop 1, 2 DLF Shivaji marg , <br />
                                        moti nagar, najafgarh road <br />
                                        New Delhi 110015
                                    </p>
                                </div>
                                <div className='contact_cntent'>
                                    <svg width="42" height="52" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M13.8138 42.516C13.417 42.516 13.0564 42.3357 12.8039 42.0471C11.5055 40.5684 0 27.476 0 20.2625C0 12.6523 6.20357 6.44873 13.8138 6.44873C21.424 6.44873 27.6275 12.6523 27.6275 20.2625C27.6275 27.4399 16.1221 40.5684 14.8237 42.0471C14.5712 42.3357 14.2105 42.516 13.8138 42.516ZM13.8138 9.18984C7.7184 9.18984 2.74111 14.1671 2.74111 20.2625C2.74111 25.0234 9.99064 34.5091 13.8138 39.0536C17.6369 34.5452 24.8864 25.0234 24.8864 20.2625C24.8864 14.1671 19.9091 9.18984 13.8138 9.18984Z" fill="#9C6644" />
                                        <path d="M13.8136 27.3677C9.99046 27.3677 6.88867 24.2659 6.88867 20.4427C6.88867 16.6196 9.99046 13.5178 13.8136 13.5178C17.6367 13.5178 20.7385 16.6196 20.7385 20.4427C20.7385 24.2659 17.6367 27.3677 13.8136 27.3677ZM13.8136 16.2589C11.5053 16.2589 9.62979 18.1344 9.62979 20.4427C9.62979 22.751 11.5053 24.6265 13.8136 24.6265C16.1219 24.6265 17.9974 22.751 17.9974 20.4427C17.9974 18.1344 16.1219 16.2589 13.8136 16.2589Z" fill="#9C6644" />
                                    </svg>

                                    <p className='capitalize w-1/2 flex-grow lufga-font !font-light !text-sm lg:!text-lg '>
                                        Anand bhawan, D 193, <br />
                                        Kanti Chandra Rd, opp. pareek college, Kanti Nagar, <br />
                                        Sindhi Camp, Jaipur, Rajasthan 302016
                                    </p>
                                </div>
                                <div className='contact_cntent'>
                                    <svg width="42" height="52" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M13.8138 42.516C13.417 42.516 13.0564 42.3357 12.8039 42.0471C11.5055 40.5684 0 27.476 0 20.2625C0 12.6523 6.20357 6.44873 13.8138 6.44873C21.424 6.44873 27.6275 12.6523 27.6275 20.2625C27.6275 27.4399 16.1221 40.5684 14.8237 42.0471C14.5712 42.3357 14.2105 42.516 13.8138 42.516ZM13.8138 9.18984C7.7184 9.18984 2.74111 14.1671 2.74111 20.2625C2.74111 25.0234 9.99064 34.5091 13.8138 39.0536C17.6369 34.5452 24.8864 25.0234 24.8864 20.2625C24.8864 14.1671 19.9091 9.18984 13.8138 9.18984Z" fill="#9C6644" />
                                        <path d="M13.8136 27.3677C9.99046 27.3677 6.88867 24.2659 6.88867 20.4427C6.88867 16.6196 9.99046 13.5178 13.8136 13.5178C17.6367 13.5178 20.7385 16.6196 20.7385 20.4427C20.7385 24.2659 17.6367 27.3677 13.8136 27.3677ZM13.8136 16.2589C11.5053 16.2589 9.62979 18.1344 9.62979 20.4427C9.62979 22.751 11.5053 24.6265 13.8136 24.6265C16.1219 24.6265 17.9974 22.751 17.9974 20.4427C17.9974 18.1344 16.1219 16.2589 13.8136 16.2589Z" fill="#9C6644" />
                                    </svg>

                                    <p className='capitalize w-1/2 flex-grow lufga-font !font-light !text-sm lg:!text-lg '>
                                        Plot no 17  <br />
                                        laxmi path ashok marg <br />
                                        c scheme jaipur 302001
                                    </p>
                                </div>
                                <div className='contact_cntent'>
                                    <svg width="37" height="37" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_38_433)">
                                            <path d="M19.3156 10.3844C21.0802 10.6873 22.6934 11.522 23.979 12.8041C25.2575 14.0827 26.0958 15.6959 26.3987 17.464C26.5149 18.1614 27.1137 18.6651 27.8217 18.6651C27.9132 18.6651 27.9943 18.6545 28.0506 18.6439C28.0541 18.6439 28.0577 18.6439 28.0612 18.6404C28.4451 18.577 28.7797 18.3692 29.0016 18.0487C29.2235 17.7317 29.308 17.3513 29.2411 16.9744C28.8396 14.6145 27.7266 12.466 26.0183 10.7577C24.303 9.04947 22.1509 7.93646 19.7946 7.53845H19.7911C19.0056 7.40813 18.2624 7.93998 18.1321 8.7219C18.0088 9.51088 18.5372 10.2541 19.3156 10.3844Z" fill="#9C6644" />
                                            <path d="M28.1944 22.4756C27.4055 21.6549 26.451 21.2217 25.433 21.2217C24.4257 21.2217 23.4641 21.6478 22.6575 22.4579L20.6534 24.4621C20.6041 24.4374 20.5548 24.4128 20.509 24.3881L20.4069 24.3388C20.192 24.2296 19.9455 24.1063 19.7412 23.9795C17.6842 22.6728 15.8069 20.961 13.9965 18.742C13.2216 17.7664 12.6792 16.9387 12.2812 16.1145C12.7848 15.639 13.2533 15.1635 13.6936 14.7126C13.7922 14.614 13.8908 14.5119 13.9929 14.4097C14.0916 14.3076 14.1937 14.2054 14.2959 14.1033C15.1341 13.265 15.5779 12.2929 15.5744 11.2926C15.5744 10.2958 15.1306 9.3272 14.2959 8.49596L12.3481 6.54818C12.2354 6.43547 12.1227 6.32276 12.0135 6.21005C11.9043 6.09734 11.7916 5.98463 11.6824 5.87544L11.5274 5.71694C11.1435 5.32598 10.7455 4.92093 10.3439 4.5511C9.56202 3.77269 8.61455 3.3606 7.61072 3.3606C6.61042 3.3606 5.65591 3.77269 4.84228 4.5511C4.83876 4.55462 4.83523 4.55462 4.83523 4.55814L2.39435 6.9955C1.39757 7.99228 0.830496 9.20744 0.707219 10.6058V10.6093C0.576898 12.2647 0.876285 14.0117 1.65117 16.1074C2.82406 19.2774 4.58516 22.2149 7.18806 25.3497C10.3651 29.136 14.1796 32.1229 18.5225 34.2256H18.526C20.1991 35.0251 22.4462 35.962 24.9822 36.1276C24.9857 36.1276 24.9892 36.1276 24.9928 36.1276H25.0104C25.1548 36.1346 25.3062 36.1417 25.4647 36.1417C27.2434 36.1417 28.7439 35.4971 29.9203 34.2256L29.9379 34.208C29.952 34.1939 29.9626 34.1833 29.9732 34.1692C30.3254 33.7466 30.7304 33.3556 31.1848 32.9189C31.4983 32.6195 31.8188 32.313 32.1287 31.982C32.9283 31.1472 33.3509 30.1751 33.3474 29.1713C33.3439 28.1639 32.9142 27.2023 32.1041 26.3922L28.1944 22.4756ZM27.807 32.2919C27.18 32.9611 26.4615 33.2605 25.4823 33.2605C25.3908 33.2605 25.2886 33.2535 25.183 33.2464C23.1542 33.1161 21.2346 32.313 19.7905 31.6262C15.8034 29.7066 12.3093 26.9734 9.40352 23.5005C7.02604 20.637 5.42344 17.9671 4.36326 15.1071C3.72926 13.4059 3.48975 12.0886 3.58838 10.8453C3.65178 10.1197 3.92298 9.54205 4.44075 9.03133L6.86402 6.60806C7.11762 6.36503 7.37826 6.23471 7.62129 6.23471C7.85023 6.23471 8.09327 6.36151 8.35039 6.61158C8.35391 6.61511 8.35743 6.61863 8.36095 6.62215C8.78009 7.01664 9.18867 7.43225 9.6219 7.86901L9.63599 7.8831C9.8438 8.09795 10.0833 8.3445 10.3263 8.58049L12.2706 10.5247C12.8377 11.0918 12.8377 11.4898 12.2706 12.0569C12.0663 12.2612 11.8585 12.469 11.6542 12.6803L11.5098 12.8283C10.9639 13.3812 10.4496 13.9025 9.88959 14.3992C9.88254 14.4062 9.87197 14.4132 9.86493 14.4238L9.82971 14.459C9.23446 15.0543 9.07244 15.7658 9.35069 16.5688C9.35773 16.59 9.36478 16.6076 9.37182 16.6252C9.37535 16.6358 9.37887 16.6463 9.38591 16.6569C9.9072 17.9143 10.6398 19.1083 11.7669 20.5348C11.7669 20.5383 11.7704 20.5383 11.7704 20.5419C13.771 23.0039 15.8808 24.927 18.2231 26.4134C18.5295 26.6071 18.8465 26.7691 19.1424 26.917C19.3608 27.0262 19.6073 27.153 19.8116 27.2763C19.8257 27.2869 19.8398 27.2939 19.8539 27.301L19.8644 27.308C19.8856 27.3186 19.9067 27.3327 19.9314 27.3432C20.2378 27.4982 20.5407 27.5722 20.8542 27.5722C21.3896 27.5722 21.8827 27.3503 22.2807 26.9311L24.718 24.4938C24.8941 24.3177 25.1689 24.1063 25.4577 24.1063C25.7254 24.1063 25.986 24.3141 26.1551 24.4903C26.1586 24.4938 26.1586 24.4938 26.1621 24.4973L30.0964 28.4316C30.4839 28.819 30.748 29.2769 30.0647 29.9954L30.0612 29.999C29.8463 30.2314 29.6174 30.4533 29.3744 30.6893C29.3215 30.7386 29.2687 30.7915 29.2159 30.8443C28.7228 31.3057 28.2508 31.7636 27.807 32.2919Z" fill="#9C6644" />
                                            <path d="M35.3659 16.6924C34.7178 12.8778 32.9145 9.39792 30.1496 6.63299C27.3741 3.86455 23.8941 2.06118 20.0761 1.41662C19.2906 1.2863 18.5474 1.81815 18.4171 2.60008C18.2868 3.38553 18.8186 4.12871 19.597 4.25903C22.8269 4.8085 25.7679 6.33713 28.1067 8.67235C30.4454 11.0111 31.9705 13.9521 32.52 17.1784C32.6362 17.8758 33.235 18.3795 33.943 18.3795C33.9465 18.3795 33.95 18.3795 33.9535 18.3795C34.0416 18.3795 34.1155 18.369 34.1719 18.3584C34.1754 18.3584 34.1789 18.3584 34.1825 18.3549C34.5664 18.2915 34.901 18.0837 35.1229 17.7631C35.3483 17.4497 35.4328 17.0693 35.3659 16.6924Z" fill="#9C6644" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_38_433">
                                                <rect width="36.0673" height="36.0673" fill="white" transform="translate(0 0.736572)" />
                                            </clipPath>
                                        </defs>
                                    </svg>

                                    <a href="tel:+919694066660" className='lufga-font !font-light !text-sm lg:!text-lg  capitalize w-1/2 flex-grow'> +91-96940 66660</a>
                                </div>
                                <div className='contact_cntent'>
                                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M3.94597 9.70879L4.14669 9.48299C4.88232 8.71373 5.97824 8.32886 7.43345 8.32886H32.3727C33.7441 8.32886 34.7978 8.66355 35.534 9.33245L35.5591 9.35754C35.7096 9.49152 35.8606 9.65008 36.0107 9.83424C36.0107 9.8513 36.0192 9.86786 36.0358 9.88442L36.0608 9.90951C36.6133 10.5955 36.8888 11.5654 36.8888 12.8199V27.0207C36.8722 30.0315 35.3669 31.5369 32.3727 31.5369H7.43345C4.43924 31.5203 2.94238 30.0149 2.94238 27.0207V12.8199C2.94238 11.4651 3.27708 10.4279 3.94597 9.70879ZM33.2006 10.7877C32.9497 10.7209 32.6737 10.6953 32.3732 10.7124H7.43345C7.24929 10.6958 7.07366 10.7039 6.90656 10.7375L19.8278 23.8343L33.2006 10.7877ZM5.32591 12.5439C5.30935 12.6277 5.30935 12.7196 5.32591 12.8199V27.0207C5.32591 28.4428 6.02842 29.1534 7.43345 29.1534H32.3727C33.7942 29.1534 34.5053 28.4428 34.5053 27.0207V12.845L20.6557 26.3684C20.4048 26.6027 20.1208 26.7196 19.8032 26.7196C19.4685 26.7031 19.184 26.5857 18.9501 26.3684L5.32591 12.5439Z" fill="#9C6644" />
                                        <path fillRule="evenodd" clipRule="evenodd" d="M3.94629 9.70847C3.97991 9.65829 4.02156 9.60811 4.07174 9.55793C4.0888 9.52431 4.11338 9.49923 4.147 9.48267L3.94629 9.70847Z" fill="#9C6644" />
                                    </svg>

                                    <a href="mailto:Hello@idealcoffeemachines.com" className='lufga-font !font-light !text-sm lg:!text-lg w-1/2 flex-grow'>Hello@idealcoffeemachines.com</a>
                                </div>
                            </div>
                        </motion.div>

                    </div>
                    <div className='right_slide lg:p-6'>
                        <ContactForm isFocus={true} />
                    </div>
                </div>
                <img src="/images/demo/bg_coffee.png" alt="" className='absolute h-[40vh] bottom-0 z-0  ' />
            </div>
            {/* <div className='container'>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                        <h2 className='text-4xl mb-12 text-black'>Our Office in Italy</h2>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2798.1870830959992!2d9.182155975947147!3d45.466035133316694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786c6ad2e8a4655%3A0xd677ae5e38ee6530!2sVia%20Meravigli%2C%202%2C%2020121%20Milano%20MI%2C%20Italy!5e0!3m2!1sen!2sin!4v1725810399679!5m2!1sen!2sin" width="100%" height="450" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                    <div>
                        <h2 className='text-4xl mb-12 text-black'>Our Office in India</h2>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.250006749446!2d75.79837987513353!3d26.927287659464575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db3f0b62bcde5%3A0x7f4b591f8bad6d5b!2sIDEAL%20INTERNATIONAL%20INDUSTRIES!5e0!3m2!1sen!2sin!4v1725810786030!5m2!1sen!2sin" width="100%" height="450" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                </div>
            </div> */}
            {/* <div className='faq_section'>
                <div className=''>
                    <h1 className='main-heading text-center px-3'>Frequently Asked Questions</h1>
                </div>

                <div className='p-[6%]'>
                    <Collapse items={newFaqData}
                    />
                </div>

            </div> */}

            <FaqsDemo />
        </>
    )
}