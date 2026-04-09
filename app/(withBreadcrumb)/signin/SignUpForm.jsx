'use client'
import { Button, Divider, Form, Input } from 'antd';
import React, { useState } from 'react'
import SocialAuth from './socialAuth'
import { useMutation } from '@tanstack/react-query';
import { authHeader } from '../../../utils/authHeader'
import { useApi } from '../../../hooks/useApi'
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon';
import { login } from '@/redux/loginDetails/authSlice';
import { mainCartData } from '@/redux/cartDataDeails/dynamicCartSlice';

const SignUpForm = () => {
    const [form] = Form.useForm();
    const [btnDisabled, setBtnDisabled] = useState(false)
    const router = useRouter()
    const dispatch = useDispatch()
    const { token } = useSelector(state => state.auth)

    // Header initialization
    const header = authHeader({ 'contentType': "application/x-www-form-urlencoded" })

    // Function to call the API
    const postApi = (data) => useApi('post', '/user-register', header, data)


    const fetchCartData = () => {
        const headers = authHeader()
        return useApi('get', '/cart', headers)
    }

    const cartLogData = useMutation({
        mutationFn: () => token && fetchCartData(),
        onSuccess: (data) => {
            dispatch(mainCartData(data?.data))
            router.push('/')
            return
        }
    })

    const handleAddToCart = (data) => {
        const headers = authHeader({ 'contentType': "application/json" })
        return useApi('post', '/add-cart', headers, data)
    }

    const AddCartMutation = useMutation({
        mutationFn: (data) => handleAddToCart(data),
        onSuccess: () => {
            OpenNotificationWithIcon('success', 'Product successfully add to cart', 1)
            cartLogData.mutate()
            if (typeof window !== 'undefined') {
                window.localStorage?.removeItem('items')
            }
            return
        }
    })

    // Mutation using useMutation
    const mutation = useMutation({
        mutationFn: (formData) => postApi(formData),
        onError: (error) => {
            setBtnDisabled(false)
            OpenNotificationWithIcon('error', error?.response?.data?.message, 2)
        },
        onSuccess: (data) => {
            if (typeof window !== 'undefined') {
                window.localStorage.setItem('token', data?.token)
            }
            setBtnDisabled(false)
            OpenNotificationWithIcon('success', data?.message, 2);
            dispatch(login(data))
            form.resetFields();
            // router.push('/');
            // if (typeof window !== 'undefined') {
            //     window.localStorage.setItem('tabKey', '1')
            // }

            const items = typeof window !== undefined ? window.localStorage.getItem('items') : null;
            if (items) {
                const parsedItems = JSON.parse(items);
                const flatternData = parsedItems?.map(item => {
                    const { id, quantity, price, coupon_code } = item
                    return {
                        product_id: id,
                        amount: price,
                        quantity: quantity,
                        coupon_code: coupon_code
                        // product_variant_id: product_variant_id
                    }
                })
                return AddCartMutation.mutate(flatternData);
            }

            cartLogData.mutate()
        },
    })

    // Password Validation
    const validatePassword = (_, value) => {
        const checks = [
            { regex: /[a-z]/, message: 'at least one lowercase letter' },
            { regex: /[A-Z]/, message: 'at least one uppercase letter' },
            { regex: /[0-9]/, message: 'at least one number' },
            { regex: /[@$!%*?#&]/, message: 'at least one special character' }
        ];

        if (!value) return Promise.reject('');
        if (/\s/.test(value)) return Promise.reject('Password cannot contain spaces!');
        for (const { regex, message } of checks) {
            if (!regex.test(value)) return Promise.reject(`Password must include ${message}.`)
        }
        if (value?.length < 8) return Promise.reject('Password length must be greater than 8');


        return Promise.resolve()

    }

    // Form submission handler
    const handleSubmit = (values) => {
        setBtnDisabled(true)
        const formData = new URLSearchParams();
        formData.append('name', values?.name);
        formData.append('email', values?.email);
        formData.append('mobile_number', values?.mobile_number);
        formData.append('password', values?.password)
        formData.append('confirm_password', values?.confirm_password)
        mutation.mutate(formData)
    }

    //handle input space
    const handleKeyDown = (e) => {
        const { selectionStart } = e.target;
        if (e.key === ' ' && selectionStart === 0) {
            e.preventDefault(); // Prevent space at the start of the input
        }
    }


    const handleMobileKeyDown = (e) => {

        if (e.key === 'Tab') {
            return;
        }

        const key = e.key;
        // Allow numeric keys (0-9), backspace, delete, and arrow keys
        if (!/[0-9]/.test(key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight'].includes(key)) {
            e.preventDefault();
        }
    }

    // mobile number validation
    const validatePhoneNumber = (_, value) => {
        const phoneNumberPattern = /^[1-9][0-9]{9}$/; // Ensures 10 digits and does not start with 0
        if (!value) {
            return Promise.reject("");
        } else if (!phoneNumberPattern.test(value)) {
            return Promise.reject("Mobile number must be 10 digits and cannot start with 0!");
        } else {
            return Promise.resolve();
        }
    }
    return (
        <>
            <Form
                form={form}
                name="sign-up"
                onFinish={handleSubmit}
                layout="vertical"
                className="signin-form"
                autoComplete="off"
            >
                <Form.Item
                    name="name"
                    label="Full Name"
                    rules={[
                        { required: true, message: 'Please enter Full Name!' },
                    ]}
                >
                    <Input
                        placeholder='Enter full name here'
                        onKeyDown={handleKeyDown}
                        autoFocus
                        autoComplete="new-name"
                    // className="focus:ring-2 focus:ring-red-500 focus:border-red-500"

                    />
                </Form.Item>
                <Form.Item
                    name="email"
                    label="Email Address"
                    rules={[
                        { required: true, message: 'Please enter email!' },
                        { type: 'email', message: 'Please enter a valid email address!' }
                    ]}
                >
                    <Input placeholder='Enter email here' autoComplete="new-password" onKeyDown={handleKeyDown} />
                </Form.Item>

                <Form.Item
                    inputMode="numeric"
                    name="mobile_number"
                    label="Mobile Number"
                    rules={[
                        {
                            required: true,
                            message: 'Please enter mobile number!',
                        },
                        {
                            validator: validatePhoneNumber
                        }
                    ]}


                >
                    <Input placeholder='Enter mobile number here' autoComplete="new-password" maxLength={10} onKeyDown={handleMobileKeyDown} />
                </Form.Item>
                <Form.Item
                    name="password"
                    label="Password"
                    rules={[
                        { required: true, message: 'Please enter password!' },
                        { validator: validatePassword }
                    ]}
                >
                    <Input.Password placeholder='Enter password here' autoComplete="new-password" onKeyDown={handleKeyDown} />
                </Form.Item>
                <Form.Item
                    name="confirm_password"
                    label="Confirm Password"
                    dependencies={['password']}
                    // hasFeedback
                    rules={[
                        {
                            required: true,
                            message: 'Please enter confirm password!',
                        },
                        ({ getFieldValue }) => ({
                            validator(_, value) {
                                if (!value || getFieldValue('password') === value) return Promise.resolve();
                                if (/\s/.test(value)) return Promise.reject('Password cannot contain spaces!');
                                return Promise.reject(new Error('Oops! Your password don’t match. Please check and try again.'));
                            },
                        }),
                    ]}
                >
                    <Input.Password placeholder='Enter confirm password here' autoComplete="new-password" onKeyDown={handleKeyDown} />
                </Form.Item>
                <Form.Item>
                    <Button block size='large' className='mt-8' type='primary' htmlType='submit' key='submit' disabled={btnDisabled} loading={btnDisabled}>
                        SIGN UP
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mb-0.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>
                    </Button>

                </Form.Item>

            </Form >
            {/* <Divider>or</Divider> */}
            {/* <SocialAuth /> */}
        </>
    )
}

export default SignUpForm