import React from 'react'
import { motion } from "framer-motion";

const SplitTextAnimation = ({ text = "lorem" }) => {
    const textString = text.split(" ");
    return (
        textString.map((el, i) => (
            <motion.span
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    duration: 0.8,
                    delay: i / 10,
                }}
                key={i}
            >
                {el}{" "}
            </motion.span>
        ))
    )
}

export default SplitTextAnimation