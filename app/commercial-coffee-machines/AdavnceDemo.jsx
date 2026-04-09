"use client"
import { TextAnimate } from '@/components/animatedComp/textAnimations';
import React from 'react';
import { motion } from 'framer-motion';

const advancedFeatures = [
    {
        id: 1,
        image: "./images/demo/advance1.png",
        title: "Dual Pressure Gauges",
        description: "Enables real-time monitoring of steam and extraction pressures, ensuring consistent, high-quality output."
    },
    {
        id: 2,
        image: "./images/demo/advance2.png",
        title: "PID Temperature Control",
        description: "Sensitive transmissions and intelligent adjustments for precise heating and stable temperatures."
    },
    {
        id: 3,
        image: "./images/demo/advance3.png",
        title: "9 Bar Italian Rotary Pump",
        description: "Maintains a stable pressure for continuous extraction with minimal noise and a long lifespan."
    },
    {
        id: 4,
        image: "./images/demo/advance4.png",
        title: "Thermal Stability",
        description: "Equipped with large steam boilers and complex brew boiler for optimal stability."
    },
    {
        id: 5,
        image: "./images/demo/advance5.png",
        title: "High-Curved 4-Hole Steam Wand",
        description: "Provides dry, continuous, and powerful steam for creating the perfect latte."
    }
];

function AdvancedDemo() {
    return (
        <div className='container mx-auto py-10 mb-16'>
            <TextAnimate once={true} animation="blurInUp" by='word' as="h2" className='main-heading mid mb-14 text-center'>
                Our Advanced System
            </TextAnimate>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                {advancedFeatures.slice(0, 2).map((feature, i) => (
                    <motion.div
                        initial={{
                            opacity: 0
                        }}
                        whileInView={{
                            opacity: 1
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 * i }}
                    key={feature.id} className='bg-[#E8E8E8] p-7 gap-7 flex flex-col justify-center rounded-md items-center'>
                        <img src={feature.image} alt={feature.title} />
                        <div>
                            <p className='text-2xl font-medium'>{feature.title}</p>
                            <span className='text-[#3A3A3A] text-lg'>{feature.description}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5'>
                {advancedFeatures.slice(2).map((feature, i) => (
                    <motion.div
                        initial={{
                            opacity: 0
                        }}
                        whileInView={{
                            opacity: 1
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 * i }}
                    key={feature.id} className='bg-[#E8E8E8] p-7 gap-7 flex flex-col justify-center rounded-md items-center'>
                        <img src={feature.image} alt={feature.title} />
                        <div>
                            <p className='text-2xl font-medium'>{feature.title}</p>
                            <span className='text-[#3A3A3A] text-lg'>{feature.description}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default AdvancedDemo;
