'use client'
import React, { Suspense, useState } from 'react'
import { useMutation } from '@tanstack/react-query';
import { Button, Form, Input } from 'antd';
import { useRouter, useSearchParams } from 'next/navigation';
import { authHeader } from '../../../utils/authHeader'
import { useApi } from '../../../hooks/useApi'
import { OpenNotificationWithIcon } from '../../../utils/OpenNotificationWithIcon';

const ResetPasswordFormContent = () => {
    const [btnDisabled, setBtnDisabled] = useState(false)

    const searchParams = useSearchParams()
    const getToken = searchParams.get('token')
    const [form] = Form.useForm();
    const router = useRouter



    // Header initialization
    // const header = authHeader({ 'contentType': "application/x-www-form-urlencoded" })

    // Function to call the API
    const postApi = (data) => useApi('post', '/reset-password', {}, data)

    // Mutation using useMutation
    const resetMutation = useMutation({
        mutationFn: (data) => {
            return postApi(data)
        },
        onSuccess: (data) => {
            // alert("new data")
            if (data?.success) {
                OpenNotificationWithIcon('success', data?.message);
                setBtnDisabled(false)
                router.push('/signin')
                form.resetFields();
                console.log("data", data, data?.message)
            } else {
                OpenNotificationWithIcon('info', data?.message);
                setBtnDisabled(false)
                form.resetFields();
            }

        },
        onError: (error) => {
            setBtnDisabled(false)
            if (error?.response?.data?.message) {
                OpenNotificationWithIcon('error', error?.response?.data?.message)
            }
        },

    })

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

    const handleKeyDown = (e) => {
        const { selectionStart } = e.target;
        if (e.key === ' ' && selectionStart === 0) {
            e.preventDefault(); // Prevent space at the start of the input
        }
    }

    // Form submission handler
    const onFinish = (values) => {
        setBtnDisabled(true)
        const formData = new URLSearchParams()
        formData.append('token', getToken)
        formData.append('new_password', values?.new_password)
        formData.append('confirm_password', values?.confirm_password)
        resetMutation.mutate(formData)

    };

    //handle input space
    // const handleKeyDown = (e) => {
    //     const { selectionStart } = e.target;
    //     if (e.key === ' ' && selectionStart === 0) {
    //         e.preventDefault(); // Prevent space at the start of the input
    //     }
    // }
    return (
        <Form
            form={form}
            name="forget-password"
            onFinish={onFinish}
            layout="vertical"
            className="signin-form"
        >
            <Form.Item
                name="new_password"
                label="New Password"
                rules={[
                    { required: true, message: 'Please Enter New Password!' },
                    { validator: validatePassword }
                ]}
            >
                <Input.Password placeholder='Please Enter New Password' autoComplete="new-mobile" onKeyDown={handleKeyDown} />
            </Form.Item>
            <Form.Item
                name="confirm_password"
                label="Confirm Password"
                // hasFeedback
                dependencies={['new_password']}
                // hasFeedback
                rules={[
                    {
                        required: true,
                        message: 'Please Enter Confirm password!',
                    },
                    ({ getFieldValue }) => ({
                        validator(_, value) {
                            if (!value || getFieldValue('new_password') === value) return Promise.resolve();
                            if (/\s/.test(value)) return Promise.reject('Password cannot contain spaces!');
                            return Promise.reject(new Error('Oops! Your password don’t match. Please check and try again.'));
                        },
                    }),
                ]}
            >
                <Input.Password placeholder='Please Enter Confirm password' autoComplete="new-password" onKeyDown={handleKeyDown} />
            </Form.Item>
            <Form.Item>
                <Button type='primary' size='large' block key='submit' htmlType="submit" disabled={btnDisabled} loading={btnDisabled} >
                    Reset Password
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                </Button>
            </Form.Item>
        </Form>
    )
}

export default function ResetPasswordForm() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResetPasswordFormContent />
        </Suspense>
    )
}