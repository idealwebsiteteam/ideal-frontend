'use client'
import { seoMetaData } from '@/utils/seoMetaData'
// import TabContainer from './TabContainer'
import '@/app/styles/login-or-signup.scss'
import dynamic from 'next/dynamic'
// export const metadata = seoMetaData.login

const TabContainer = dynamic(
    () => import('./TabContainer'),
    { ssr: false } // This is the key line that disables server-side rendering
  )
const page = () => {
    return (
        <div className="signin-container py-28 bg-[#fcf7f2]">
            <div className="signin-box w-[90%] md:w-[70%] lg:w-[30%] bg-white rounded-xl overflow-hidden mx-auto">
                <TabContainer />
            </div>
        </div>
    )
}

export default page