'use client'

import { useMutation } from '@tanstack/react-query';
import { Button, Form, Input } from 'antd';
import React, { useState, useEffect } from 'react'
import { authHeader } from '../../../utils/authHeader'
import { useApi } from '../../../hooks/useApi'
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon';
import { useRouter } from 'next/navigation';

const ForgotPasswordForm = () => {
  const [form] = Form.useForm();
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  // Wait for component to mount before accessing browser APIs
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleNavigate = (type) => {
    if (isMounted) {
      localStorage.setItem('tabKey', type);
      if(type === "2"){
        router.push('/signin?tab=signup');
      }else{
        router.push('/signin');

      }
    }
  };

  // Header initialization
  const header = authHeader({ 'contentType': "application/x-www-form-urlencoded" });

  // Function to call the API
  const postApi = (data) => useApi('post', '/forgot-password', header, data);

  // Mutation using useMutation
  const mutation = useMutation({
    mutationFn: (data) => postApi(data),
    onError: (error) => {
      setBtnDisabled(false);
      OpenNotificationWithIcon('error', error?.response?.data?.message, 2);
    },
    onSuccess: (data) => {
      setBtnDisabled(false);
      OpenNotificationWithIcon('success', data?.message, 2);
      form.resetFields();
    },
  });

  // Form submission handler
  const onFinish = (values) => {
    setBtnDisabled(true);
    const formData = new URLSearchParams();
    formData.append('email', values?.email);
    mutation.mutate(formData);
  };

  //handle input space
  const handleKeyDown = (e) => {
    const { selectionStart } = e.target;
    if (e.key === ' ' && selectionStart === 0) {
      e.preventDefault(); // Prevent space at the start of the input
    }
  };

  // Don't render anything until the component is mounted
  if (!isMounted) {
    return null;
  }

  return (
    <>
      <Form
        form={form}
        name="forget-password"
        onFinish={onFinish}
        layout="vertical"
        className="signin-form"
      >
        <Form.Item
          name="email"
          label="Email Address"
          rules={[
            { required: true, message: 'Please enter email id!' },
            { type: 'email', message: 'Please enter a valid email address!' }
          ]}
        >
          <Input placeholder="Enter your registered email address" onKeyDown={handleKeyDown} />
        </Form.Item>
        <Form.Item>
          <Button
            type='primary'
            key='submit'
            htmlType="submit"
            size='large'
            disabled={btnDisabled}
            loading={btnDisabled}
            block
          >
            Submit
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </Button>
        </Form.Item>
      </Form>

      <div className='text'>
        <p>Already have an account? <button onClick={() => handleNavigate('1')}>Sign In</button></p>
        <p>Don't have an account? <button onClick={() => handleNavigate('2')}>Sign Up</button></p>
      </div>
    </>
  );
};

export default ForgotPasswordForm;