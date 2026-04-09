import React from 'react'
import '@/app/styles/login-or-signup.scss'
import { seoMetaData } from '@/utils/seoMetaData'
import dynamic from 'next/dynamic'
import Link from 'next/link'

const ForgotPasswordForm = dynamic(
    () => import('./ForgotPasswordForm'),
    { ssr: false } // This is the key line that disables server-side rendering
)

export const metadata = seoMetaData.forgotpassword
const page = () => {

    return (
        <div className="signin-container my-14">
            <div className="signin-box p-6  p-6 w-[90%] md:w-[70%] lg:w-[30%] bg-white rounded-xl overflow-hidden mx-auto">
                <div className="forgot-pass">
                    <h2 className='text-4xl mb-4'>Forgot Password</h2>
                    <p className='text-base mb-8'>Enter the email address associated with your account.</p>
                </div>
                <ForgotPasswordForm />

                <div className="line"></div>
                <div className="text ">
                    <p className='text-center'>You may <Link href='/contact'> Contact us </Link> for help restoring access to your account.</p>
                </div>
            </div>
        </div>
    )
}

export default page