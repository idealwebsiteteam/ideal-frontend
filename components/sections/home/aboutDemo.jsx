"use client";

import { TextAnimate } from '@/components/animatedComp/textAnimations'
import React from 'react'
import { motion } from 'framer-motion'

function aboutDemo() {
    return (
        <div className='bg-[#FFF8F0] relative w-full overflow-hidden'>
            <motion.img
                initial={{
                    x: -200,
                    y: -200,
                    opacity: 0
                }}
                whileInView={{
                    x: 0,
                    y: 0,
                    opacity: 1
                }}
                viewport={{ once: true }}
                transition={{ duration: 2.5, delay: 0.5 }}
                src="/images/demo/Group 29.png" alt="" className='absolute'
            />
            <div className='px-8 lg:px-20 py-8 lg:py-20 flex flex-col mx-auto max-w-5xl'>
                <p className='text-[#AE640C] text-left'>About Us</p>
                <TextAnimate once={true} delay={0.6} animation="blurInUp" by='word' as="h1" className='break-words text-justify'>
                    At Ideal Coffee Machines, we believe every cup should be perfect—whether you’re running a bustling cafe, powering through work at the office, or enjoying a quiet moment at home. Our machines are crafted to deliver exceptional quality, reliability, and speed. With innovative features and sleek designs, we bring you the best in brewing technology.
                </TextAnimate>
            </div>
            <motion.img
                initial={{
                    x: 200,
                    y: 200,
                    opacity: 0
                }}
                whileInView={{
                    x: 0,
                    y: 0,
                    opacity: 1
                }}
                viewport={{ once: true }}
                transition={{ duration: 2.5, delay: 0.5 }}
                src="/images/demo/Group 30.png" alt="" className='absolute bottom-0 right-0 h-[220px]' />
        </div>
    )
}

export default aboutDemo