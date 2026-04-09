'use client'
import Image from 'next/image';
import { motion } from 'framer-motion'
import AnimatedCounter from '@/components/animatedComp/AnimatedCounter';
import { FlipWords } from '@/components/animatedComp/FlipWords';
import { useFetchData } from '@/hooks/useFetchData';
const words = ["Reliable", "Sleek", "Modern"]
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/effect-cards';

// import './styles.css';

// import required modules
import { EffectCards } from 'swiper/modules';

const AboutCart = () => {

    const { queryData: aboutData, isLoading: aboutLoading } = useFetchData('get', '/about-us', 'aboutUs')
    const { queryData: counterData, isLoading: counterLoading } = useFetchData('get', '/customer-support', 'counter')
    return (
        <>
            <section className='banner_section' style={{ backgroundImage: `url(/images/about/bannerImage.webp)` }}>
                <div className="banner_content">
                    <motion.h1
                        initial={{
                            y: -250,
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
                    >{aboutData?.data?.title}</motion.h1>
                </div>
            </section>

            <div className="main-sec container mx-auto mt-24 ">
                <div className='relative'>
                    <div className='grid md:grid-cols-1 lg:grid-cols-2 grid-cols-1 gap-0 items-center'>
                        <div className="flex gap-0 relative pb-14 md:items-center items-center ">
                            <motion.div className="flex absolute bottom-8 gap-0 left-14 rotate-45 z-[0]"
                                initial={{
                                    scale: 0,
                                }}
                                whileInView={{
                                    scale: 1
                                }}
                                viewport={{
                                    once: true
                                }}
                                transition={{
                                    duration: 0.45,
                                    delay: 1.4
                                }}
                            >
                                <Image src="/images/beans.png" alt="Image 3" width={120} height={120} />
                                <Image src="/images/beans.png" alt="Image 3" width={120} height={120} />
                            </motion.div>
                            <div className="w-1/3 z-[2] flex-grow h-[420px]">
                                <motion.div
                                    initial={{
                                        height: 0,
                                    }}
                                    whileInView={{
                                        height: "420px"
                                    }}
                                    viewport={{
                                        once: true
                                    }}
                                    transition={{
                                        duration: 0.45,
                                        delay: 0.6
                                    }}
                                    className='overflow-hidden relative rounded-xl'
                                >
                                    <Image src="/images/mission_img2.webp" alt="Image 1" className='w-full h-full object-cover' fill />
                                </motion.div>
                            </div>
                            <div className="w-1/3 z-[3] flex-grow relative mt-24 -left-[20%] h-[420px]">
                                <motion.div
                                    initial={{
                                        height: 0,
                                    }}
                                    whileInView={{
                                        height: "420px"
                                    }}
                                    viewport={{
                                        once: true
                                    }}
                                    transition={{
                                        duration: 0.45,
                                        delay: 1.2
                                    }}
                                    className='overflow-hidden relative rounded-xl'
                                >
                                    <Image src="/images/mission_img1.webp" alt="Image 4" fill className='w-full h-full object-cover' />
                                </motion.div>
                            </div>
                            <motion.img src="/images/flover_img.png" alt="Image 2" className='w-[240px] absolute -top-16 left-1/2 -translate-x-1/3'
                                initial={{
                                    scale: 0,
                                }}
                                whileInView={{
                                    scale: 1
                                }}
                                viewport={{
                                    once: true
                                }}
                                transition={{
                                    duration: 0.45,
                                    delay: 1.4
                                }}
                            />
                        </div>
                        <div className="">
                            <motion.h2
                                className='text-6xl text-brand-primary mb-6'
                                initial={{
                                    x: 150,
                                    opacity: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                whileInView={{
                                    x: 0,
                                    opacity: 1
                                }}
                                transition={{
                                    duration: 0.45,
                                    delay: 0.6
                                }}
                            >Our Journey</motion.h2>
                            <motion.p className='text-lg'
                                initial={{
                                    x: 150,
                                    opacity: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                whileInView={{
                                    x: 0,
                                    opacity: 1
                                }}
                                transition={{
                                    duration: 0.45,
                                    delay: 1.1
                                }}
                            >{aboutData?.data?.home_description}</motion.p>
                        </div>
                    </div>
                    <Image
                        src="/images/about-coffee-machine-bg.png"
                        className='w-1/2 absolute right-0 -bottom-24'
                        width={999}
                        height={1251}
                    />
                </div>
                <div className=" md:my-10 my-6 container px-14 py-8 border-t border-brand-primary border-b">
                    <div className="grid md:sm:grid-cols-3 grid-cols-1 gap-4 ">
                        <div>
                            <h4 className='flex gap-2 justify-center md:text-8xl text-6xl font-passion text-center'><span className='font-bold font-passion'><AnimatedCounter value={counterData?.data?.years_of_excellence} className="font-passion" /></span><span className='font-black text-brand-primary'>+</span></h4>
                            <p className='text-center text-lg'>Years of Experience</p>
                        </div>
                        <div>
                            <h4 className='flex gap-2 justify-center md:text-8xl text-6xl font-passion text-center'><span className='font-bold font-passion'><AnimatedCounter value={counterData?.data?.happy_clients} className="font-passion" /></span><span className='font-black text-brand-primary'>+</span></h4>
                            <p className='text-center text-lg'>HAPPY CLIENTS</p>
                        </div>
                        <div>
                            <h4 className='flex gap-2 justify-center md:text-8xl text-6xl font-passion text-center'><span className='font-bold font-passion'><AnimatedCounter value={counterData?.data?.countries_served} className="font-passion" /></span><span className='font-black text-brand-primary'>+</span></h4>
                            <p className='text-center text-lg'>COUNTRIES WORLDWIDE</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="section_animated_heading flex items-center justify-center bg-fixed relative overflow-hidden">
                <div className='container mx-auto bg-transparent'>
                    <h3 className='main-heading mid text-white text-center uppercase'>
                        WE CREATE THE BEST TECHNOLOGY! <br />Our Machines are <FlipWords words={words} duration={1500} />
                    </h3>
                </div>
                <motion.div
                    read-only="image-overly"
                    className='w-full h-[60vh] absolute top-0 left-0 bg-white z-10'
                    initial={{
                        y: 0
                    }}
                    whileInView={{
                        y: "-100%"
                    }}
                    viewport={{
                        once: true
                    }}
                    transition={{
                        duration: 0.5,
                        delay: 0.8
                    }}
                />
            </div>

            <div className='container mx-auto'>
                <motion.div
                    initial={{
                        y: -50,
                        scale: 0.5,
                        opacity: 0
                    }}
                    viewport={{
                        once: true
                    }}
                    whileInView={{
                        y: 0,
                        scale: 1,
                        opacity: 1
                    }}
                    transition={{
                        duration: 0.45,
                        delay: 0.2
                    }}
                    className='relative max-w-4xl mx-auto mb-16'>
                    <h3 className='text-lg text-center mb-4'>To give you the best coffee brewing experience</h3>
                    <h2 className='main-heading text-center  text-brand-primary'>Our Philosophy</h2>
                    <Image src="/images/beans.png" alt="beans" className='absolute top-[-60px] left-[-10px]' width={200} height={200} />
                    <Image src="/images/beans.png" alt="beans" className='absolute bottom-[-60px] right-[-10px]' width={200} height={200} />
                </motion.div>
                <motion.p
                    initial={{
                        y: -150,
                        opacity: 0
                    }}
                    viewport={{
                        once: true
                    }}
                    whileInView={{
                        y: 0,
                        scale: 1,
                        opacity: 1
                    }}
                    transition={{
                        duration: 0.45,
                        delay: 0.4
                    }}
                    className='mb-6  max-w-6xl mx-auto leading-[150%] text-lg text-center'>
                    At Ideal Coffee Machines, we are proud to blend Italian expertise with global innovation, delivering cutting-edge coffee machines designed to elevate your coffee experience. As the original supplier of premium coffee machines, our products embody the timeless precision of Italian craftsmanship and the reliability that coffee enthusiasts and businesses trust worldwide
                    <br /> <br />
                    We don’t just provide machines; we deliver a promise—unparalleled quality backed by our unwavering commitment to exceptional after-sales service. Our goal is to ensure that every cup you brew reflects perfection, and every interaction with us exceeds expectations.
                    <br /> <br />
                    <b>
                        With Ideal Coffee Machines, you’re not just choosing technology; you’re embracing a legacy of excellence crafted for those who demand the finest in every brew. Together, let’s redefine coffee culture.
                    </b>
                </motion.p>
                <img src='/images/about/map.webp' className='w-full h-[250px] sm:h-[340px] lg:h-[450px] my-14 object-cover object-center rounded-xl' />
            </div>

            <div className='container mx-auto mt-24 mb-10'>
                <div className="grid md:grid-cols-2  grid-cols-1 gap-20">
                    <div className='relative overflow-hidden'>
                        {/* <Image src="/images/coffee-leaf.png" alt="" className='absolute bottom-0 -right-36' width={280} height={280} /> */}
                        <Swiper
                            effect={'cards'}
                            grabCursor={true}
                            modules={[EffectCards]}
                            className="w-[70%]"
                        >
                            {Array(6).fill(0).map((_, i) => {
                                return (
                                    <SwiperSlide key={i}>
                                        <img
                                            src={`/images/about/f${i}.webp`}
                                            className='w-full aspect-[0.85] object-cover object-center shadow-lg rounded-lg'
                                        />
                                    </SwiperSlide>
                                )
                            })}
                        </Swiper>
                        {/* <Image src="/images/about/IMG_5120.webp" alt="" width={697} height={601} className='rounded-xl' /> */}
                        <motion.div
                            read-only="image-overly"
                            className='w-full h-full absolute top-0 left-0 bg-white z-10'
                            initial={{
                                y: 0
                            }}
                            whileInView={{
                                y: "-100%"
                            }}
                            viewport={{
                                once: true
                            }}
                            transition={{
                                duration: 0.5,
                                delay: 0.8
                            }}
                        />
                    </div>
                    <div className='overflow-hidden'>
                        <motion.h2
                            className='main-heading text-brand-primary mb-6'
                            initial={{
                                x: 150,
                                opacity: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            whileInView={{
                                x: 0,
                                opacity: 1
                            }}
                            transition={{
                                duration: 0.45,
                                delay: 0.4
                            }}
                        >Behind the brew: <br /> Our Factory</motion.h2>
                        <motion.p className='text-lg mb-6'
                            initial={{
                                x: 150,
                                opacity: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            whileInView={{
                                x: 0,
                                opacity: 1
                            }}
                            transition={{
                                duration: 0.45,
                                delay: 0.8
                            }}
                        >Our state-of-the-art factory, is equipped with the latest technology to ensure the highest quality in coffee machine manufacturing. We are committed to sustainability and efficiency, employing skilled workers who are passionate about coffee.</motion.p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AboutCart