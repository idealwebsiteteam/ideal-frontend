import React from 'react'
import '@/app/styles/login-or-signup.scss'
import { seoMetaData } from '@/utils/seoMetaData'
import dynamic from 'next/dynamic'

// import ResetPasswordForm from './ResetPassword'

const ResetPasswordForm = dynamic(
    () => import('./ResetPassword'),
    { ssr: false } // This is the key line that disables server-side rendering
)
export const metadata = seoMetaData.resetpassword
const page = () => {
    return (
        <div className="signin-container my-14">
            <div className="signin-box  p-6 w-[90%] md:w-[70%] lg:w-[30%] bg-white rounded-xl overflow-hidden mx-auto">
                <div className="forgot-pass">
                    <h2 className='text-4xl mb-4'>Reset Password</h2>
                    <p className='text-base mb-8'>Enter a new password to secure your account. Make sure to use a strong password that includes a mix of letters, numbers, and special characters.</p>
                </div>
                <ResetPasswordForm />
            </div>
        </div>
    )
}

export default page