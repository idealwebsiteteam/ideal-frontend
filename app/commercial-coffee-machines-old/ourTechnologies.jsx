'use client'
import { useInView, motion, useAnimation } from 'framer-motion';
import React from 'react'
import { Timeline } from '../../components/animatedComp/TimeLineSection'
import Image from 'next/image';
const dataMain = [
    {
        h3: "Thermal Stability",
        p: "Equipped with large steam boilers and complex brew boiler for optimal stability.",
        imgSrc: "/images/tech/th.png",
    },
    {
        h3: "PID Temperature Control",
        p: "Sensitive transmissions and intelligent adjustments for precise heating and stable temperatures.",
        imgSrc: "/images/tech/pid.png",
    },
    {
        h3: "9Bar Italian Rotary Pump",
        p: "Maintains a stable pressure for continuous extraction with minimal noise and a long lifespan.",
        imgSrc: "/images/tech/9Bar.png",
    },
    {
        h3: "High-Curved 4-Hole Steam Wand",
        p: "Provides dry, continuous, and powerful steam for creating the perfect latte.",
        imgSrc: "/images/tech/High-Curved.png",
    },
    {
        h3: "Dual Pressure Gauges",
        p: "Enables real-time monitoring of steam and extraction pressures, ensuring consistent, high-quality output.",
        imgSrc: "/images/tech/dual.png",
    },
];
const OurTechnologies = () => {
    // const items = data.map(() => {
    //     const ref = React.useRef(null);
    //     const inView = useInView(ref, {
    //         triggerOnce: false,
    //         threshold: 1,
    //     });
    //     return { ref, inView };
    // });

    const data = [
        {
            title: "Thermal Stability",
            content: (
                <div>
                    <p className="text-neutral-800 text-sm md:text-2xl font-normal mb-8">
                        Equipped with large steam boilers and complex brew boiler for optimal stability.
                    </p>
                    <img src='/images/tech/th.png' className='w-full rounded-lg' />
                </div>
            ),
        },
        {
            title: "PID Temperature Control",
            content: (
                <div>
                    <p className="text-neutral-800 text-sm md:text-2xl font-normal mb-8">
                        Sensitive transmissions and intelligent adjustments for precise heating and stable temperatures.
                    </p>
                    <img src='/images/tech/pid.png' className='w-full rounded-lg' />
                </div>
            ),
        },
        {
            title: "9Bar Italian Rotary Pump",
            content: (
                <div>
                    <p className="text-neutral-800 text-sm md:text-2xl font-normal mb-8">
                        Maintains a stable pressure for continuous extraction with minimal noise and a long lifespan.
                    </p>
                    <img src='/images/tech/9Bar.png' className='w-full rounded-lg' />
                </div>
            ),
        },
        {
            title: "High-Curved 4-Hole Steam Wand",
            content: (
                <div>
                    <p className="text-neutral-800 text-sm md:text-2xl font-normal mb-8">
                        Provides dry, continuous, and powerful steam for creating the perfect latte.
                    </p>
                    <img src='/images/tech/High-Curved.png' className='w-full rounded-lg' />
                </div>
            ),
        },
        {
            title: "Dual Pressure Gauges",
            content: (
                <div>
                    <p className="text-neutral-800 text-sm md:text-2xl font-normal mb-8">
                        Enables real-time monitoring of steam and extraction pressures, ensuring consistent, high-quality output.
                    </p>
                    <img src='/images/tech/dual.png' className='w-full rounded-lg' />
                </div>
            ),
        },
    ];

    return (
        <section className="p-[8%] relative">
            <div className="headingpx-20">
                <motion.h6
                    className='main-heading mid leading-none text-center'
                    initial={{ y: -150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    Our Advanced System
                </motion.h6>
            </div>
            <Timeline data={data} />
        </section>
    )
}

export default OurTechnologies