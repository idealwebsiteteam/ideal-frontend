'use client'

import React, { useEffect, useState } from 'react'
import Lottie from 'react-lottie'
import aniData from '@/public/images/coffeelottie.json'

const LottieLoader = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true)
    const [currentFact, setCurrentFact] = useState('')

    const funFacts = [
        "Coffee beans are actually seeds! What we call coffee beans are actually the seeds of the coffee cherry, a small red or purple fruit.",
        "Coffee is the second most traded commodity on Earth, after crude oil.",
        "The word 'coffee' comes from the Arabic word 'qahwa', which originally referred to wine."
    ];

    useEffect(() => {
        // Randomly select a fact when the component mounts
        const randomIndex = Math.floor(Math.random() * funFacts.length);
        setCurrentFact(funFacts[randomIndex]);

        const tm = setTimeout(() => {
            setIsLoading(false);
        }, 3000);

        return () => {
            clearTimeout(tm);
        }
    }, [])

    const defaultOptions = {
        loop: false,
        autoplay: true,
        animationData: aniData,
        rendererSettings: {
            preserveAspectRatio: 'xMidYMid slice'
        }
    };

    return (
        <>
            <div style={{ top: isLoading ? 0 : '-100vh' }} className='flex-col gap-5 fixed top-0 left-0 z-[9999] w-full h-screen flex items-center justify-center bg-white pointer-events-none duration-500'>
                <div className='flex flex-col gap-3 mb-2 items-center text-center justify-center'>
                    <p className='text-yellow-950'>Fun Fact :</p>
                    <span className='w-[55%] text-amber-900'>{currentFact}</span>
                </div>

                <Lottie options={defaultOptions}
                    height={200}
                    width={200}
                />
            </div>
            {children}
        </>
    )
}

export default LottieLoader