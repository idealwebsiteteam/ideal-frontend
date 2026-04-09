"use client"

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import move from "lodash-move";

const CARD_OFFSET = 15;
const SCALE_FACTOR = 0.06;

const CardStackSlider = ({
    dataArray
}) => {
    const [cards, setCards] = React.useState(dataArray);
    const [ulHeight, setUlHeight] = React.useState(0);
    const cardRefs = useRef([]);
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        // Initialize refs array
        cardRefs.current = cardRefs.current.slice(0, cards.length);

        // Find the maximum height among all cards
        const calculateMaxHeight = () => {
            let maxHeight = 0;
            cardRefs.current.forEach(ref => {
                if (ref) {
                    const height = ref.offsetHeight;
                    maxHeight = Math.max(maxHeight, height);
                }
            });
            // Add extra space for the stacking offset
            const totalHeight = maxHeight + (cards.length - 1) * CARD_OFFSET;
            setUlHeight(totalHeight);
        };

        // Calculate initially and on window resize
        calculateMaxHeight();
        window.addEventListener('resize', calculateMaxHeight);

        return () => window.removeEventListener('resize', calculateMaxHeight);
    }, [cards]);

    const moveToEnd = from => {
        setCards(move(cards, from, cards.length - 1));
    };

    // useEffect(() => {
    //     const tm = setInterval(() => {
    //         moveToEnd(currentIndex)
    //     }, 1000);
    //     return () => clearInterval(tm)
    // }, [])
    return (
        <div style={wrapperStyle}>
            <ul style={{ ...cardWrapStyle, height: ulHeight }}>
                {cards.map((item, index) => {
                    const canDrag = index === 0;

                    return (
                        <motion.li
                            ref={el => cardRefs.current[index] = el}
                            key={item?.id}
                            style={{
                                ...cardStyle,
                                backgroundColor: "#e7cfb399",
                                cursor: canDrag ? "grab" : "auto"
                            }}
                            animate={{
                                top: index * CARD_OFFSET,
                                scaleX: 1 - index * SCALE_FACTOR,
                                zIndex: cards.length - index
                            }}
                            drag={true}
                            dragConstraints={{
                                top: 0,
                                bottom: 0,
                                left: 0,
                                right: 0
                            }}
                            onDragEnd={() => {
                                setCurrentIndex(index)
                                moveToEnd(index)
                            }}
                            className="p-8 border border-brand-primary backdrop-blur-sm"
                        >
                            <h4 className="text-lg md:text-xl lg:text-2xl text-brand-primary mb-4">{item?.title}</h4>
                            <p className="text-sm md:text-base lg:text-lg">{item?.description}</p>
                        </motion.li>
                    );
                })}
            </ul>
        </div>
    );
};

export default CardStackSlider;

const wrapperStyle = {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
};

const cardWrapStyle = {
    position: "relative",
    width: "100%",
};

const cardStyle = {
    position: "absolute",
    width: "100%",
    height: "auto",
    borderRadius: "8px",
    transformOrigin: "top center",
    listStyle: "none"
};