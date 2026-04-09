'use client'
import React from 'react';
import '@/app/styles/homeDemo.scss';
import InstaComp from '@/components/sections/home/InstaComp';
import GalleryDemo from '../../components/sections/home/galleryDemo';
import BlogCarousel from '@/components/sections/home/blogCarousel';
import OurBrands from '@/components/sections//home/ourBrands';
import SuccessStories from '@/components/sections/SuccessStories';
import FaqsDemo from '@/components/sections/home/faqsDemo';
import ServiceDemo from '@/components/sections/home/serviceDemo';
import AboutDemo from '@/components/sections/home/aboutDemo';
import NewLayoutDemo from '@/components/sections/home/newLayoutDemo';
import ProductDemo from '@/components/sections/home/productDemo';
import BannerDemo from '@/components/sections/home/bannerDemo';

function HomeDemo() {
    return (
        <>
            <BannerDemo />
            <ProductDemo />
            <NewLayoutDemo />
            <AboutDemo />
            <ServiceDemo />
            <OurBrands />
            <SuccessStories />
            <BlogCarousel />
            <InstaComp token={process.env.NEXT_PUBLIC_INSTA_TOKEN} limit={4} />
            <GalleryDemo />
            {/* <FaqsDemo /> */}
        </>
    )
}

export default HomeDemo