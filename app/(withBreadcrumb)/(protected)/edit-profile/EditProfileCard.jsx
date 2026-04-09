"use client";
import React, { useEffect, useState, useRef } from 'react';
import { Form, Input, Button, DatePicker, Select, Modal } from "antd";
import { useMutation, useQuery } from '@tanstack/react-query';
import { authHeader } from '@/utils/authHeader';
import { useApi } from '@/hooks/useApi';
import { useSelector, useDispatch } from 'react-redux';
import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon';
import dayjs from 'dayjs';
import PhoneVerification from '../../../../components/verificationPopUp/phoneVerification'
import axios from 'axios';
import { login } from '@/redux/loginDetails/authSlice';

export default function Profile({ mainUrl }) {


    // const mainUrl = process.env.MAIL_URL;

    const [form] = Form.useForm();
    const [enable, setEnable] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [verifyModalOpen, setIsVerifyModalOpen] = useState(false);
    const [modalValue, setModalvalue] = useState();
    const [mobileOtp, setMobileOtp] = useState(Array(4).fill(''));
    const [resendDisabled, setResendDisabled] = useState(false);
    const [emailValue, setEmailValue] = useState("")
    const [phoneValue, setPhoneValue] = useState(0)
    const [timer, setTimer] = useState(0);
    const [otpSlug, setOtpSlug] = useState()
    const dispatch = useDispatch()
    const otpInputs = useRef([]);
    const { phoneVerify, emailVerify, loginData } = useSelector(state => state.auth)

    // product wishlist api

    const getMobileOtp = () => {
        const headers = authHeader()
        return useApi('get', '/send-mobile-otp', headers, null)
    }

    const getMobileOtpFun = useMutation({
        mutationFn: () => {
            return getMobileOtp()
        },
    })

    const getEmailOtp = async (formData) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", Authorization: localStorage.getItem('token') });

        console.log("mainUrl", mainUrl)
        try {
            const emailResponse = await axios.post(mainUrl, formData, headers);
            return emailResponse.data;
        } catch (error) {
            console.error("Error sending OTP:", error);
            throw error;
        }
    };

    const getEmailOtpFun = useMutation({
        mutationFn: (formData) => {
            return getEmailOtp(formData)
        },
    })

    const showModal = (key) => {
        setOtpSlug(key)
        setIsVerifyModalOpen(true);
        const formData = new URLSearchParams();
        formData.append('email', loginData?.email);
        key == "phone" ? getMobileOtpFun.mutate() : getEmailOtpFun.mutate(formData)
    }

    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;

    const handleEnable = () => {
        setEnable(!enable);
    };

    const disabledDate = (current) => {
        return current && current > dayjs().endOf('day');
    }

    // Edit user profile
    const editUserDetails = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" });
        return useApi('post', '/edit-user-profile', headers, data);
    };

    const mutation = useMutation({
        mutationFn: (formData) => editUserDetails(formData),
        onError: (error) => OpenNotificationWithIcon('error', error?.response?.data?.message, 2),
        onSuccess: (data) => {
            if (data?.status !== '0') {
                dispatch(login({
                    data: {
                        firstname: data?.data?.firstname,
                        lastname: data?.data?.lastname,
                        email: data?.data?.email,
                        contactnumber: data?.data?.contactnumber,
                        is_verified_email: data?.data?.is_verified_email,
                        is_verified_mobile: data?.data?.is_verified_mobile,
                    },
                    token: localStorage?.getItem('token'),
                }))
                OpenNotificationWithIcon("success", data?.message, 2);
                // setIsModalOpen(true);
                setTimer(120);
            } else {
                OpenNotificationWithIcon("error", data?.message, 2);
            }
        }
    });

    const handleSubmitbtn = (values) => {
        console.log("values===========", values)
        const { firstname = '', lastname = '', contactnumber = '', email = '', date_of_birth, gender = '' } = values;
        setModalvalue(values);
        const formData = new URLSearchParams();
        formData.append('firstname', firstname);
        formData.append('lastname', lastname == "null" ? "" : lastname);
        formData.append('contactnumber', contactnumber);
        formData.append('email', email);
        formData.append('date_of_birth', date_of_birth || null);
        formData.append('gender', gender);
        mutation.mutate(formData);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
        setTimer(0);
        setMobileOtp(Array(4).fill(''));
    };

    const verifyOtp = (data) => {
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded" });
        return useApi('post', '/verify-mobile-otp', headers, data);
    };

    const otpverify = useMutation({
        mutationFn: (formData) => verifyOtp(formData),
        onError: (error) => OpenNotificationWithIcon('error', error?.response?.data?.message || 'Otp is required', 2),
        onSuccess: (data) => {
            if (data?.status === '1') {
                setMobileOtp(Array(4).fill(''));
                OpenNotificationWithIcon("success", data?.message, 2);
                setIsModalOpen(false);
                setTimer(0);
            } else {
                OpenNotificationWithIcon('error', 'Please enter correct otp', 2);
            }
        }
    });

    const handleOk = () => {
        const { firstname, lastname, contactnumber, email, date_of_birth, gender } = modalValue;
        const formData = new URLSearchParams();
        formData.append("otp", mobileOtp.join(''));
        formData.append("firstname", firstname);
        formData.append("lastname", lastname == "null" ? "" : lastname);
        formData.append("contactnumber", contactnumber);
        formData.append("email", email);
        formData.append("date_of_birth", date_of_birth);
        formData.append("gender", gender);
        otpverify.mutate(formData);
    };
    const handleInputChange = (e, index) => {
        const value = e.target.value.slice(0, 1);
        const newOtp = [...mobileOtp];
        newOtp[index] = value;
        if (value && index < otpInputs.current.length - 1) {
            otpInputs.current[index + 1].focus();
        }

        setMobileOtp(newOtp);
    };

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

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace') {
            if (mobileOtp[index] === '') {
                if (index > 0) {
                    otpInputs.current[index - 1].focus();
                }
            }
        } else if (e.key === 'ArrowRight' && index < otpInputs.current.length - 1) {
            otpInputs.current[index + 1].focus();
        } else if (e.key === 'ArrowLeft' && index > 0) {
            otpInputs.current[index - 1].focus();
        }
    };

    const handleMobileKeyDown = (e) => {
        const key = e.key;
        const inputValue = e.target.value;

        // Allow numeric keys (1-9 for first digit), backspace, delete, and arrow keys
        if (!/^[0-9]$/.test(key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight'].includes(key)) {
            e.preventDefault();
        }

        // Prevent first digit from being 0
        if (inputValue.length === 0 && key === '0') {
            e.preventDefault();
        }
    };


    // Get user details
    const userData = () => {
        const header = authHeader();
        return useApi('get', '/user-profile', header);
    };

    const { data: userDetails } = useQuery({
        queryKey: ['UserProfile'],
        queryFn: userData
    });

    useEffect(() => {
        if (userDetails?.hasOwnProperty('data')) {
            const { firstname = '', lastname = '', email = '', contactnumber = '', date_of_birth, gender = '' } = userDetails?.data;
            form.setFieldsValue({
                firstname, lastname, email, contactnumber, gender,
                date_of_birth: date_of_birth ? dayjs(date_of_birth) : '',
            });
        }
    }, [userDetails, form]);

    useEffect(() => {
        let interval;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);
        }
        if (timer <= 0) {
            setTimer(0);
            setResendDisabled(false);
        } else {
            setResendDisabled(true);
        }

        return () => clearInterval(interval);
    }, [timer]);
    return (
        <section className='p-8 bg-gray-100 min-h-screen'>
            <div className='max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-6 border border-gray-300'>
                {/* <div className='flex justify-end mb-6'>
                    <button
                        className={`p-2 px-4 rounded-lg text-white ${enable ? 'bg-gray-600' : 'bg-[#9C6644]'} transition-colors`}
                        onClick={handleEnable}
                        disabled={enable}
                    >
                        {'Edit'}
                    </button>
                </div> */}

                <Form
                    form={form}
                    className='space-y-2'
                    autoComplete="off"
                    layout='vertical'
                    onFinish={handleSubmitbtn}
                >
                    <div className='form-row'>
                        <Form.Item
                            name="firstname"
                            label='First Name'
                            rules={[
                                {
                                    required: true,
                                    message: 'Please enter your first name!',
                                },
                            ]}
                        >
                            <Input
                                type="text"
                                placeholder="Please enter your first name!"
                                // disabled={!enable}
                                className='border-gray-300 rounded-lg'
                                onKeyDown={handleKeyDown}
                            />
                        </Form.Item>
                        <Form.Item
                            name="lastname"
                            label='Last Name'
                        >
                            <Input
                                type="text"
                                placeholder="Please enter your last name!"
                                // disabled={!enable}
                                className='border-gray-300 rounded-lg'
                                onKeyDown={handleKeyDown}
                            />
                        </Form.Item>
                    </div>

                    <Form.Item
                        name="email"
                        label='Email'
                        rules={[
                            {
                                required: true,
                                message: 'Please enter Email!',
                            },
                            {
                                type: 'email',
                                message: 'Please enter a valid email address'
                            }
                        ]}
                    >
                        <Input
                            placeholder="Enter your email"
                            // disabled={!enable}
                            className='border-gray-300 rounded-lg'
                            onKeyDown={handleKeyDown}
                        />
                    </Form.Item>
                    {/* <div className='flex justify-end'>
                        {
                            emailVerify ?
                                <p className='text-[#126412]'>Verified</p>
                                :
                                <Button className='bg-[#9C6644] text-white hover:!bg-gray-500 hover:!text-white ' onClick={() => showModal("email")} >Verify Email</Button>
                        }
                    </div> */}
                    <Form.Item
                        name="contactnumber"
                        label='Mobile Number'
                        rules={[
                            {
                                required: true,
                            },
                            {
                                validator: validatePhoneNumber
                            }
                        ]}
                    >
                        <Input
                            type="phone"
                            placeholder="Enter your Mobile Number"
                            // disabled={!enable}
                            className='border-gray-300 rounded-lg'
                            maxLength={10}
                            onKeyDown={handleMobileKeyDown}
                        />
                    </Form.Item>
                    {/* <div className='flex justify-end'>
                        {phoneVerify ?
                            <p className='text-[#126412]'>Verified</p> :
                            <Button className='bg-[#9C6644] text-white hover:!bg-gray-500 hover:!text-white' disabled={verifyModalOpen ? true : false} onClick={() => showModal("phone")} >Verify Mobile</Button>
                        }
                    </div> */}
                    <Form.Item
                        name="date_of_birth"
                        label='Date of Birth'
                        rules={[
                            {
                                required: false,
                                message: 'Please Enter your DOB!',
                            },
                        ]}
                    >
                        <DatePicker placeholder='Enter your DOB' className='w-full' disabledDate={disabledDate} />
                    </Form.Item>
                    <Form.Item
                        name="gender"
                        label='Gender'
                        rules={[
                            {
                                required: false,
                                message: 'Please select your Gender!',
                            },
                        ]}
                    >
                        <Select
                            showSearch
                            allowClear
                            style={{
                                width: "100%",
                            }}
                            // disabled={!enable}
                            placeholder='Select your gender'
                            options={[
                                {
                                    value: 'male',
                                    label: 'Male',
                                },
                                {
                                    value: 'female',
                                    label: 'Female',
                                },
                                {
                                    value: 'other',
                                    label: 'Other',
                                },
                            ]}
                            onKeyDown={handleKeyDown}
                        />
                    </Form.Item>
                    <Form.Item className='text-right'>
                        <Button
                            htmlType="submit"
                            size='large'
                            // disabled={!enable && true}
                            type='primary'
                            className='text-white transition-colors'
                        >
                            profile update
                        </Button>
                    </Form.Item>
                </Form>
            </div>

            <Modal
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                width={400}
                className='otpopUp_model'
                footer={
                    <div className='mt-4'>
                        <Button disabled={resendDisabled} onClick={() => handleSubmitbtn(modalValue)} className='cancel_Button'>Resend OTP</Button>
                        <Button key="verify" className='deleteButton' onClick={handleOk}>
                            Verify
                        </Button>
                    </div>
                }
            >
                <div className='flex flex-col gap-5 justify-center items-center'>
                    <div className=''>
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M12 20.962q-3.013-.895-5.007-3.651Q5 14.554 5 11.1V5.692l7-2.615l7 2.615V11.1q0 3.454-1.993 6.21q-1.994 2.757-5.007 3.652Zm0-1.062q2.425-.75 4.05-2.962T17.95 12H12V4.144L6 6.375v5.156q0 .194.05.469H12v7.9Z" />
                        </svg>
                    </div>
                    <span className='text-xl'>Verify with otp</span>
                    <h6 className='text-2xl'>OTP sent on +91 xxxxxx {modalValue?.contactnumber?.slice(-4)}</h6>

                    <div className='flex justify-center items-center'>
                        {mobileOtp.map((value, index) => (
                            <Input
                                key={index}
                                ref={el => otpInputs.current[index] = el}
                                type="password"
                                maxLength={1}
                                value={value}
                                onChange={(e) => handleInputChange(e, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                style={{
                                    width: '3rem',
                                    height: '3rem',
                                    margin: '0 0.5rem',
                                    fontSize: '2rem',
                                    textAlign: 'center',
                                    borderRadius: '4px',
                                    border: '1px solid #ccc',
                                }}
                            />
                        ))}
                    </div>

                    <div className='flex items-center justify-center mt-10'>
                        <span>Resend in {minutes}:{seconds < 10 ? `0${seconds}` : seconds}</span>
                    </div>
                </div>
            </Modal>
            <PhoneVerification verifyModalOpen={verifyModalOpen} setIsVerifyModalOpen={setIsVerifyModalOpen} otpSlug={otpSlug} mainUrl={mainUrl} />
        </section>
    );
}