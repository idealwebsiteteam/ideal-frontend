import React, { useState, useRef, useEffect } from "react";
import { Form, Input, Button, Modal } from "antd";
import { useMutation } from '@tanstack/react-query';
import { authHeader } from '@/utils/authHeader';
import { useApi } from '@/hooks/useApi';
import { useDispatch, useSelector } from 'react-redux';
import { OpenNotificationWithIcon } from "@/utils/OpenNotificationWithIcon";
import { login } from "@/redux/loginDetails/authSlice"
import { extractErrorMessage } from '@/utils/errorHandler'
import axios from "axios";
const PhoneVerification = ({ verifyModalOpen, setIsVerifyModalOpen, otpSlug, email = "", phone = "", mainUrl }) => {

    const [otpValue, setOtpValue] = useState('')
    const [timer, setTimer] = useState(60);
    const dispatch = useDispatch()
    const otpInputRef = useRef(null);
    const { loginData } = useSelector(state => state.auth);


    useEffect(() => {
        let interval;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer(prev => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [timer]);


    const handlePutOtp = (val) => {
        setOtpValue(val)
    }

    const handleRevert = () => {
        setOtpValue('')
        setIsVerifyModalOpen(false);
        setTimer(60);
    }

    // emaiil verification api

    const getVerifyEmailOtp = (formData) => {
        const headers = authHeader()
        return useApi('post', '/verify-email', headers, formData)
    }

    // emaiil verification function

    const getVerifyEmailOtpFun = useMutation({
        mutationFn: (formData) => {
            return getVerifyEmailOtp(formData)
        },
        onSuccess: (data) => {
            OpenNotificationWithIcon("success", data?.message, 2, "emailOtp");
            setIsVerifyModalOpen(false);
            dispatch(
                login({
                    data: {
                        is_verified_email: 1,
                    },
                    token: localStorage?.getItem('token'),
                })
            );
            setOtpValue('')
        },
        onError: (error) => {
            console.log(error, "error");
            setOtpValue('')

            OpenNotificationWithIcon("error", extractErrorMessage(error), 2, "phoneOtp");
        },
    })

    // mobile verification api

    const getVerifyMobileOtp = (formData) => {
        const headers = authHeader()
        return useApi('post', '/verify-mobile', headers, formData)
    }

    // mobile verification function

    const mobileVerifyFun = useMutation({
        mutationFn: (formData) => {
            return getVerifyMobileOtp(formData);
        },
        onSuccess: (data) => {
            OpenNotificationWithIcon("success", data?.message, 2, "phoneOtp");
            setIsVerifyModalOpen(false);
            dispatch(
                login({
                    data: {
                        is_verified_mobile: 1,
                    },
                    token: localStorage.getItem('token'),
                })
            );
            setOtpValue('')
        },
        onError: (error) => {
            console.log(error, "error");
            setOtpValue('')
            OpenNotificationWithIcon("error", extractErrorMessage(error), 2, "phoneOtp");
        },
    });


    const handleDone = () => {
        const formData = new URLSearchParams();
        formData.append('otp', otpValue);
        if (otpSlug === "phone") {
            mobileVerifyFun.mutate(formData)
        }
        if (otpSlug === "email") {
            getVerifyEmailOtpFun.mutate(formData)
        }
    }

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


    const handleResendOpt = () => {
        const formData = new URLSearchParams();
        formData.append('email', email);
        otpSlug == "phone" ? getMobileOtpFun.mutate() : getEmailOtpFun.mutate(formData)
        setTimer(60);
    }

    useEffect(() => {
        if (verifyModalOpen && otpInputRef.current) {
            otpInputRef.current.focus();
        }
    }, [verifyModalOpen]);

    return (
        <>
            <Modal title={otpSlug === "phone" ? "OTP has been sent to " + loginData?.contactnumber + ". Please enter the OTP below to complete verification." : "OTP has been sent to " + loginData?.email + ". Please enter the OTP below to complete verification."} open={verifyModalOpen} onOk={() => handleDone()} onCancel={handleRevert} footer={<div className='flex gap-3 justify-end'>
                <Button onClick={handleRevert}>Cancel</Button>
                <Button disabled={otpValue ? false : true} onClick={() => handleDone()}>Ok</Button>
            </div>} >
                <Input.OTP
                    type='password'
                    length={6}
                    ref={otpInputRef}
                    value={otpValue}
                    onChange={(e) => handlePutOtp(e)}
                    onKeyPress={(e) => {
                        if (!/[0-9]/.test(e.key)) {
                            e.preventDefault(); // Prevent non-numeric input
                        }
                    }}
                />

                {/* <p className="text-brand-primary text-xl underline cursor-pointer mt-5" onClick={handleResendOpt}>Resend Otp</p> */}
                <p className="text-brand-primary text-xl underline cursor-pointer mt-5"
                    onClick={handleResendOpt}
                    style={{ color: timer > 0 ? "gray" : "blue", cursor: timer > 0 ? "not-allowed" : "pointer" }}>
                    {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
                </p>
            </Modal>
        </>
    )
}

export default PhoneVerification;