"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useEffect } from "react"

const EachCharacter = ({
    char,
    start,
    end,
    progress,
    duration,
    easing,
    index,
    transitionStartIndex,
}) => {
    const colorProgress = useTransform(
        progress,
        [start, end],
        ["#a9a9a9", "#2e2e2e"]
    )
    const initialColor = index < transitionStartIndex ? "#2e2e2e" : "#a9a9a9"
    return (
        <motion.span
            style={{
                color:
                    index < transitionStartIndex ? initialColor : colorProgress,
            }}
            transition={{ duration: duration, ease: easing }}
        >
            {char}
        </motion.span>
    )
}

const EachWord = ({
    word,
    progress,
    starting,
    ending,
    duration,
    easing,
    transitionStartIndex,
    currentCharacterIndex,
}) => {
    const characters = word?.split("")
    const wordLength = word.length
    const amount = ending - starting
    const step = amount / wordLength
    return (
        <motion.span>
            {characters.map((char, idx) => {
                const charStart = starting + step * idx
                const charEnd = starting + step * (idx + 1)
                return (
                    <EachCharacter
                        key={idx}
                        char={char}
                        start={charStart}
                        end={charEnd}
                        progress={progress}
                        duration={duration}
                        easing={easing}
                        index={currentCharacterIndex + idx}
                        transitionStartIndex={transitionStartIndex}
                    />
                )
            })}
            &nbsp;
        </motion.span>
    )
}

export default function TextScrollAnimation(props) {
    const {
        text,
        duration,
        easing,
        className,
        textAlign,
        transitionStartIndex,
    } = props
    const words = text?.split(" ")
    const totalWords = words?.length
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.75", "start 0.15"],
    })

    let currentCharacterIndex = 0

    return (
        <p
            ref={ref}
            style={{
                fontFamily: "Lufga Regular, sans-serif",
                color: "#666666",
                display: "flex",
                flexWrap: "wrap",
                justifyContent:
                    textAlign === "left"
                        ? "flex-start"
                        : textAlign === "right"
                            ? "flex-end"
                            : "center",
                textAlign: textAlign || "left",
                margin: 0,
            }}
            className={className}
        >
            {words?.map((word, idx) => {
                const starting = idx / totalWords
                const ending = (idx + 1) / totalWords
                const wordLength = word.length
                const startIdx = currentCharacterIndex
                currentCharacterIndex += wordLength + 1 // Including space

                return (
                    <EachWord
                        key={idx}
                        word={word}
                        progress={scrollYProgress}
                        starting={starting}
                        ending={ending}
                        duration={duration}
                        easing={easing}
                        transitionStartIndex={transitionStartIndex}
                        currentCharacterIndex={startIdx}
                    />
                )
            })}
        </p>
    )
}