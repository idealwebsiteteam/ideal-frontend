'use client'
import { useEffect, useRef } from "react"
import {motion} from 'framer-motion'

const BannerTitle = ({ title }) => (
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
            delay: 0.4
        }}
        className='main-heading text-white'
    >{title}</motion.h2>
)

const CategoryBanner = ({ slug, pageSlider, categoryData }) => {
    const videoRef = useRef(null)

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play()
        }
    }, [])

    if (slug === "accessories") {
        return (
            <div className='w-full h-[40vh] sm:h-[55vh] lg:h-[60vh] lg:min-h-[300px] relative'>
                <video
                    className="w-full h-full object-none sm:object-cover object-center"
                    src="/images/accessories.mp4"
                    controls={false}
                    ref={videoRef}
                    muted
                    loop
                />
                <BannerTitle title={categoryData?.title} />
            </div>
        )
    }

    return (
        <section
            className='w-full h-[40vh] sm:h-[55vh] lg:h-[60vh] lg:min-h-[300px] relative flex items-center justify-center bg-no-repeat bg-cover bg-bottom'
            style={{ backgroundImage: `URL(${pageSlider}${categoryData?.page_slider_images[0]?.image})` }}
        >
            <BannerTitle title={categoryData?.title} />
        </section>
    )
}

export default CategoryBanner