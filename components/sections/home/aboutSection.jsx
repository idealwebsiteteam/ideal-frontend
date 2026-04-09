'use client'
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion'
import SplitTextAnimation from '@/components/animatedComp/SplitTextAnimation';
import { useRouter } from 'next/navigation';


const AboutSection = () => {

    // const [scrollY, setScrollY] = useState(0);

    // const handleScroll = () => {
    //     setScrollY(window.scrollY);
    // };

    // useEffect(() => {
    //     window.addEventListener('scroll', handleScroll);
    //     return () => {
    //         window.removeEventListener('scroll', handleScroll);
    //     };
    // }, []);

    // const height = 0 + scrollY * 0.02;

    const router = useRouter()


    return (
        <div className='sectwo_aboutus_main' >
            {/* <motion.div
                className="rounded-div-wrap xl:max-h-[8vw]"
                style={{ height: height + 'vw' }}
                transition={{ type: 'spring', stiffness: 200 }}
            >
                <div className="rounded-div"></div>
            </motion.div> */}
            {/* <div style={{ height: "79px" }}>

            </div> */}
            <section className='main_area'>
                <div className='side_left'>
                    <p><SplitTextAnimation text="About Us" /></p>
                    <p className='about-title'><SplitTextAnimation text="Ideal coffee machines bring the art of brewing rich coffee to your home and business. With a heritage steeped in Italian craftsmanship, we offer a wide range of coffee machines designed to deliver an authentic Italian coffee taste. Brew each cup to perfection with us and make every sip of coffee Ideal-licious.  
" /></p>
                    <motion.button
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.4, type: 'spring' }}
                        viewport={{ once: true }}
                        className='btn_one mx-auto'
                        onClick={() => router.push('/about-us')}
                    >
                        Know More

                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                        </svg>
                    </motion.button>
                </div>
            </section>
        </div>
    )
}

export default AboutSection