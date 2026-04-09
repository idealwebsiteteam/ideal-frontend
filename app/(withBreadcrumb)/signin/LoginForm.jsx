'use client'
import { Button, Divider, Form, Input } from 'antd';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import SocialAuth from './socialAuth';
import { useMutation } from '@tanstack/react-query';
import { login, routeUrl } from '@/redux/loginDetails/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { authHeader } from '../../../utils/authHeader'
import { useApi } from '../../../hooks/useApi'
import { OpenNotificationWithIcon } from '../../../utils/OpenNotificationWithIcon';

import { useQuery } from '@tanstack/react-query';
import { mainCartData } from '@/redux/cartDataDeails/dynamicCartSlice';

const LoginForm = () => {
    const [btnDisabled, setBtnDisabled] = useState(false)
    const { routeData } = useSelector(state => state.auth)
    const dispatch = useDispatch()
    const { token } = useSelector(state => state.auth)
    const [form] = Form.useForm();
    const router = useRouter()
    const [data, setData] = useState()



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

    // Add to cart mutation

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

    // Header initialization
    const header = authHeader({ 'contentType': "application/x-www-form-urlencoded" })

    // Function to call the API
    const postApi = (data) => useApi('post', '/user-login', header, data)

    // Mutation using useMutation
    const mutation = useMutation({
        mutationFn: (data) => postApi(data),
        onError: (error) => {
            setBtnDisabled(false)
            OpenNotificationWithIcon('error', error?.response?.data?.message, 2)
        },
        onSuccess: (data) => {
            if (typeof window !== 'undefined') {
                window.localStorage.setItem('token', data?.token)
            }
            dispatch(mainCartData([]))
            setBtnDisabled(false)
            dispatch(login(data));
            OpenNotificationWithIcon('success', data?.message, 2)
            form.resetFields();
            // if (routeData !== '') {
            //     router.push(routeData)
            //     dispatch(routeUrl(''))
            // } else {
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
            } else {
                router.push('/')
            }

            cartLogData.mutate()
        },
    })

    const onFinish = (values) => {
        setBtnDisabled(true)
        const formData = new URLSearchParams();
        formData.append('email', values?.email);
        formData.append('password', values?.password)
        mutation.mutate(formData)
    }

    //handle input space
    const handleKeyDown = (e) => {
        const { selectionStart } = e.target;
        if (e.key === ' ' && selectionStart === 0) e.preventDefault();
    }

    useEffect(() => {
        window.history.pushState(null, "", window.location.href);
        window.addEventListener("popstate", () => {
            router.replace("/");  // Redirect to Home when back button is clicked
        });

        return () => {
            window.removeEventListener("popstate", () => {
                router.replace("/");
            });
        };
    }, []);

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
        if (value?.length < 8) return Promise.reject('Password length must be greater then 8');


        return Promise.resolve()

    }

    useEffect(() => {
        setTimeout(() => {
            const email = document.querySelector("input[name='email']")?.value;
            const password = document.querySelector("input[name='password']")?.value;
            if (email && password) {
                form.setFieldsValue({ email, password });
            }
        }, 100); // Small delay to allow autofill detection
    }, []);

    return (
        <>
            <Form
                form={form}
                name="login"
                onFinish={onFinish}
                layout="vertical"
                className="signin-form"
                autoComplete="on"
            >
                <Form.Item
                    name="email"
                    label="Email Address"
                    rules={[
                        { type: 'email', message: 'Please enter a valid email address!' },
                        { required: true, message: 'Please enter email id!' },
                    ]}
                >
                    <Input placeholder='Enter email here' autoComplete="email" onKeyDown={handleKeyDown} autoFocus />
                </Form.Item>
                <Form.Item
                    name="password"
                    label="Password"
                    rules={[{ required: true, message: 'Please enter password!' }, { validator: validatePassword }]}
                >
                    <Input.Password placeholder='Enter password here' autoComplete="password" onKeyDown={handleKeyDown} />
                </Form.Item>
                <Link href='/forgot-password' className='forgot-password'>Forgot Password?</Link>
                <Form.Item>
                    <Button block size='large' className='mt-8' htmlType='submit' type='primary' key='submit' disabled={btnDisabled} loading={btnDisabled}>
                        SIGN IN
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mb-0.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>
                    </Button>

                </Form.Item>
            </Form>
            {/* <Divider>or</Divider> */}
            {/* <SocialAuth /> */}
        </>
    )
}

export default LoginForm