'use client'
import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const AnimatedCounter = ({ value, className }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = parseInt(value, 10); // Ensure value is parsed as an integer
            const duration = 2000; // Duration of the animation in milliseconds
            const increment = end / (duration / 10);

            const timer = setInterval(() => {
                start += increment;
                setCount(Math.min(Math.floor(start), end));
                if (start >= end) clearInterval(timer);
            }, 10);

            return () => clearInterval(timer);
        }
    }, [isInView, value]);

    return (
        <div ref={ref}>
            <motion.span className={className}>{count}</motion.span>
        </div>
    );
};

export default AnimatedCounter;

