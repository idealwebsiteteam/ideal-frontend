'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import GallerySection from '@/components/sections/gallerySection'
import { useFetchData } from '@/hooks/useFetchData'

export const GalleryCard = () => {
    const { queryData: galleryData, isLoading } = useFetchData('get', '/get-gallery', 'gallerybanner')

    return (
        <>
            <section className='w-full h-[40vh] sm:h-[55vh] lg:h-[60vh] lg:min-h-[300px] relative flex items-center justify-center bg-no-repeat bg-cover bg-bottom ' style={{ backgroundImage: `url(${galleryData?.page_slider}${galleryData?.slider_details?.page_slider?.page_slider_images[0]?.image})` }}>
                <div className="banner_content">
                    <motion.h2
                        initial={{
                            y: -50,
                            opacity: 0
                        }}
                        viewport={{
                            once: true
                        }}
                        whileInView={{
                            y: 0,
                            opacity: 1
                        }}
                        transition={{
                            duration: 0.45,
                            delay: 0.2
                        }}
                        className='main-heading text-white'
                    >{galleryData?.slider_details?.page_slider?.title}</motion.h2>
                </div>
            </section>
            <div className='relative'>
                <Image src="/images/gallery-leaf-right.png" className='right-0 top-4 absolute z-0' alt="" width={298} height={496} />
                <Image src="/images/gallery-leaf-left.png" className='left-0 top-0 absolute z-0' alt="" width={298} height={496} />
                <div className='text-center p-8 sm:p-16 lg:p-24 z-10 relative   '>
                    <h1 className='main-heading mid mb-6'>Workshops & Events</h1>
                    <p className='max-w-2xl mx-auto'>Immerse yourself in the world of Ideal Coffee Machines. Explore captivating images from our workshops and events, showcasing the passion and expertise behind every machine. See how we unite coffee enthusiasts, professionals, and our team to share knowledge, celebrate innovation, and perfect the art of coffee brewing. Join us on this visual journey and experience the vibrant community and craftsmanship of Ideal Coffee Machines.</p>
                </div>
                <div className="w-full z-10 relative    ">
                    <GallerySection events={galleryData?.data} />
                </div>
            </div>
        </>
    )
}