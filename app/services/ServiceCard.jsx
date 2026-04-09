'use client'
import React from 'react';
import { motion } from "framer-motion";
import { TextAnimate } from '@/components/animatedComp/textAnimations';
import Link from 'next/link';

export const ServiceCard = () => {

    return (
        <>
            <section
                className='banner_section h-[70vh] flex justify-center items-center text-white'
                style={{
                  backgroundImage: "url(https://res.cloudinary.com/dol9rupin/image/upload/v1767682177/our_services_1.5x_mkotxx.png)",
                  backgroundSize: "100% 100%",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
            >
                {/* <div className="banner_content">
                    <TextAnimate once={true} delay={0.6} animation="blurInUp" by='character' as="h1" className='main-heading'>
                        Our Services
                    </TextAnimate>
                    <p className='text-white mt-6 text-lg lg:text-xl text-center'>Optimised Support, Technical Expertise, Sustained <br /> Performance- The Ideal Promise</p>
                </div> */}
            </section>
            <section className="py-36 relative">
                <div className="headingpx-20 text-center">
                    <motion.h6
                        className='md:text-5xl text-3xl  leading-none w-full md:w-[40%] mx-auto'
                        initial={{ y: -150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.45, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        Feel the Difference
                        When You Choose Ideal!
                    </motion.h6>
                </div>
                <div className="container grid md:grid-cols-5 grid-cols-1 mt-28 gap-5">
                    <div className="col-span-3 rounded-3xl border border-[#9C6644] p-3 bg-[#FFF1E0]">
                        <div className="relative h-[300px]  w-full">
                            <img className="object-cover h-full w-full rounded-2xl" src="/images/services/afterservice.jpeg" alt="" />
                        </div>
                        <div className="p-5">
                            <div className="text-3xl leading-none mb-5">
                                After-Sales Services
                            </div>
                            <p className="text-lg leading-tight text-[#756a5d]">Our dedication to customer satisfaction doesn’t end with your purchase. We offer complete after-sales care that includes follow-up support and troubleshooting. We aim to address all your concerns and ensure your continued satisfaction with our products.</p>
                        </div>
                    </div>
                    <div className="col-span-2 rounded-3xl border border-[#9C6644] p-3">
                        <div className="relative h-[300px]  w-full">
                            <img className="object-cover h-full w-full rounded-2xl" src="/images/services/video-call.webp" alt="" />
                        </div>
                        <div className="p-5">
                            <div className="text-3xl leading-none mb-5">
                                Real-Time Video Assistance
                            </div>
                            <p className="text-lg leading-tight text-[#756a5d]">Get immediate, hands-on help from experts through our video call assistance service, allowing you to receive personalised guidance and solutions at your convenience. </p>
                        </div>
                    </div>
                    <div className="col-span-2 rounded-3xl border border-[#9C6644] p-3">
                        <img className="h-[300px] w-full object-cover rounded-2xl" src="/images/ceo_img.png" alt="" />
                        <div className="p-5">
                            <div className="text-3xl leading-none mb-5">
                                On-site operator training
                            </div>
                            <p className="text-lg leading-tight text-[#756a5d]">Our team of professionals provide periodic on-site training to your staff, refreshing their knowledge on machine handling and hygiene.</p>
                        </div>
                    </div>
                    <div className="col-span-3 rounded-3xl border border-[#9C6644] p-3 bg-[#FFF1E0]">
                        <img className="h-[300px] w-full object-cover rounded-2xl" src="/images//services/menu.jpg" alt="" />
                        <div className="p-5">
                            <div className="text-3xl leading-none mb-5">
                                Customised Menu
                            </div>
                            <p className="text-lg leading-tight text-[#756a5d]">Our industry experts design a customised menu for your cafe, creating a unique and standout experience that perfectly caters to your customers’ preferences.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="container mx-auto py-12 md:py-16 lg:py-20">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    {/* Text Content */}
                    <div className="space-y-6 col-span-1 md:col-span-6 lg:col-span-8">
                        <h2 className="main-heading mid  text-gray-900">
                            Worldwide Shipping:
                            <span className="block main-heading mid font-Marck Script text-[#B87B4B] mt-2 marck-script-regular">for Your Coffee Cravings</span>
                        </h2>

                        <p className="text-lg md:text-2xl leading-relaxed max-w-2xl">
                            No matter where you are, you can access our premium coffee machines and enjoy the best Italian coffee at
                            your whim. Our technicians carefully handle international shipping, ensuring your product arrives safely and
                            promptly.
                        </p>
                    </div>

                    {/* Image Container */}
                    <div className="relative w-full col-span-1 md:col-span-6 lg:col-span-4">
                        {/* Top Image */}
                        <img
                            src="/images/services/ideal-box.jpg"
                            alt="Worldwide Shipping"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>
            <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <TextAnimate once={true} animation="blurInUp" by='word' as="h1" className='text-3xl md:text-4xl lg:text-5xl  text-[#000000] max-w-3xl mx-auto'>
                        Technical Assistance to Keep Your Coffee Flowing
                    </TextAnimate>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {/* Expert Technical Support */}
                    <motion.div className=" rounded-lg  overflow-hidden"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-full">
                            <img
                                src="/images/services/img1.png"
                                alt="Coffee machine in action"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="">
                            <h3 className="text-3xl  my-4">Expert Technical Support</h3>
                            <p className=" text-[16px]">
                                We have a dedicated team of highly skilled technicians who are committed to promptly and efficiently
                                resolving any issues with your coffee machine setup or usage. So you can rely on us to keep your coffee
                                machine in top condition.
                            </p>
                        </div>
                    </motion.div>

                    {/* Machine Maintenance */}
                    <motion.div className=" rounded-lg  overflow-hidden"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-full">
                            <img
                                src="/images/services/img2.png"
                                alt="Coffee machine maintenance"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="">
                            <h3 className="text-3xl  my-4">Machine Maintenance</h3>
                            <p className=" text-[16px]">
                                We offer support for regular maintenance and descaling of your coffee machines, ensuring it performs at
                                its peak. The key is to follow guides and recommendations by our experts keep your coffee tasting fresh
                                and your machine running smoothly.
                            </p>
                        </div>
                    </motion.div>

                    {/* Rapid Spare Parts Delivery */}
                    <motion.div className="rounded-lg overflow-hidden"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-full">
                            <img
                                src="/images/services/img3.png"
                                alt="Spare parts delivery"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="">
                            <h3 className="text-3xl my-4">Rapid Spare Parts Delivery</h3>
                            <p className=" text-[16px]">
                                Need a replacement part? We guarantee delivery of spare parts as early as possible to any location
                                worldwide. Any necessary replacement can swiftly provided to keep your coffee machine in optimal working
                                condition.
                            </p>
                        </div>
                    </motion.div>
                </div>

            </div>
            <div className="bg-[#FFF1E0] text-center py-24 ">
                <h3 className="main-heading  text-[#B87B4B] mb-4">Brew a Solution with Us:</h3>
                <p className="main-heading marck-script-regular text-[#B87B4B] mb-8">We&apos;re Here to Help You!</p>
                <Link
                    href="/contact"
                >
                    <button className="bg-[#A65D37] hover:bg-[#8B4E2E] text-white px-12 py-2 rounded-md font-medium inline-flex items-center gap-2 transition-colors duration-300">
                        Contact us <span className="pl-2">
                            <img
                                src="/images/services/arrow.png"
                                alt="Spare parts delivery"
                                className="w-4 h-4 object-cover"
                            />
                        </span>
                    </button>
                </Link>
            </div>
        </>
    )
}