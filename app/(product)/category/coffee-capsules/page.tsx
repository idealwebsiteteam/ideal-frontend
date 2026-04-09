"use client";

import { AnimatePresence, motion } from 'framer-motion';
import React, { useState } from 'react'

const CoffeeCapsules = () => {
    return (
        <section className='h-screen w-full relative'>

            <AnimatedSlider />
        </section>
    )
}

export default CoffeeCapsules


const data = [
    {
        title: "First Slide",
        description: "This is the first slide description.",
        images: "/images/capsules/1.png",
        bgColor: "bg-blue-500",
    },
    {
        title: "Second Slide",
        description: "This is the second slide description.",
        images: "/images/capsules/2.png",
        bgColor: "bg-red-500",
    },
    {
        title: "Third Slide",
        description: "This is the third slide description.",
        images: "/images/capsules/3.png",
        bgColor: "bg-green-500",
    },
    {
        title: "Third Slide",
        description: "This is the third slide description.",
        images: "/images/capsules/4.png",
        bgColor: "bg-green-500",
    },
    {
        title: "Third Slide",
        description: "This is the third slide description.",
        images: "/images/capsules/5.png",
        bgColor: "bg-green-500",
    },

];

const colors = ["#7E2041", "#6B3722", "#005F73", "#191248", "#8D7A4C"]

function AnimatedSlider() {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(0); // 1: next, -1: prev
    const nextSlide = () => {
        setDirection(1);
        setIndex((prev) => (prev + 1) % data.length);
    };

    const prevSlide = () => {
        setDirection(-1);
        setIndex((prev) => (prev - 1 + data.length) % data.length);
    };


    return (
        <motion.div
            className="relative flex flex-col items-center justify-center h-screen overflow-hidden"
            key={index}
            animate={{ backgroundColor: colors[(index - 1 + data.length) % data.length] }}

            transition={{ duration: 0 }}
        >
            <img src='/images/coffee-beans-svg.png' className='w-full h-screen absolute inset-0 opacity-15 z-10' />
            <img
                src='/images/coffee-bean-leaf-bl.png'
                className='w-40 absolute left-0 bottom-0 z-10'
            />
            <img
                src='/images/coffee-leaf-tr.png'
                className='w-40 absolute right-0 top-0 z-10'
            />
            {/* Background Animated Circle */}
            <AnimatePresence mode="wait">
                <motion.div key={index} className=" aspect-square rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    initial={{ width: 0, backgroundColor: colors[index] }}
                    animate={{ width: "150vw", backgroundColor: colors[index] }}
                    exit={{ backgroundColor: "transparent" }}
                    transition={{ duration: 1 }}
                />
            </AnimatePresence>

            <div className='z-50 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg flex items-center" onClick={nextSlide}>
                    Next
                </button>
                <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg flex items-center" onClick={prevSlide}>
                    Prev
                </button>
            </div>

            <div className='w-full h-full flex flex-col-reverse lg:flex-row gap-8 z-40 pb-10 pt-[110px] items-center'>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        className='w-[30%] flex flex-col items-center justify-center'
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="main-heading mid"
                            style={{
                                background: "linear-gradient(180deg, #D4AB37 0%, #DEDE7F 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                                textFillColor: "transparent",
                            }}
                        >{data[index].title}</h1>
                        <p className="text-sm md:text-base lg:text-lg xl:text-xl text-white/70">{data[index].description}</p>
                    </motion.div>
                </AnimatePresence>

                <div className='w-full h-[1.5px] lg:w-[2.5px] lg:h-full bg-white/50' />

                <div className='w-full lg:w-[60%] flex-grow overflow-hidden'>
                    <AnimatePresence mode="wait">
                        <motion.div
                            // key={index}
                            className='w-max flex duration-1000'
                            initial={{
                                transform: direction === 1 ? `translateX(-${(index - 1 + data.length) % data.length * 70}vh)` : `translateX(-${(index + 1) % data.length * 70}vh)`,
                            }}
                            animate={{
                                transform: `translateX(-${index * 70}vh)`,
                            }}
                            transition={{ duration: 1 }}
                        // animate={{ x: index * 60 + "vw"}}
                        >
                            {data.map((src, i) => (
                                <img
                                    key={i}
                                    src={src.images}
                                    className="h-[50vh]  aspect-square lg:h-[70vh] w-auto object-contain rounded-lg shadow-md"
                                // initial={{ opacity: 0, y: 20 }}
                                // animate={{ opacity: 1, y: 0 }}
                                // exit={{ opacity: 0, y: -20 }}
                                // transition={{ delay: i * 0.2 }}
                                />
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Content */}
            {/* <div className="relative z-10 p-8 bg-white/80 rounded-xl shadow-lg text-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-3xl font-bold">{data[index].title}</h1>
                        <p className="mt-2 text-gray-600">{data[index].description}</p>
                    </motion.div>
                </AnimatePresence>
                <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg flex items-center" onClick={nextSlide}>
                    Next
                </button>
            </div> */}

            {/* Image Slider */}
            {/* <AnimatePresence mode="wait">
                <motion.div
                    className="absolute bottom-10 flex space-x-4"
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%", opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    key={index}
                >
                    {data[index].images.map((src, i) => (
                        <motion.img
                            key={i}
                            src={src}
                            className="w-32 h-32 rounded-lg shadow-md"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ delay: i * 0.2 }}
                        />
                    ))}
                </motion.div>
            </AnimatePresence> */}
        </motion.div>
    );
}