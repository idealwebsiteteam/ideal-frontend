"use client"
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { TextAnimate } from "@/components/animatedComp/textAnimations";
import { useFetchData } from "@/hooks/useFetchData";
const data = [
    {
        id: 1,
        title: "Coffee Machine For Cafe",
        image: "/images/demo/image (7).png",
        vectors: [],
    },
    {
        id: 2,
        title: "Coffee Machine For Office",
        image: "/images/demo/image (8).png",
        vectors: [
            { src: "/images/demo/Vector 1.png", className: "absolute top-0 left-1/2 -translate-x-1/2" },
            { src: "/images/demo/Vector 3.png", className: "absolute left-2 top-1/2 -translate-x-1/2" },
            { src: "/images/demo/Vector 2.png", className: "absolute bottom-0 left-1/2 -translate-x-1/2" },
            { src: "/images/demo/Vector 4.png", className: "absolute -right-[10px] top-1/2 -translate-x-1/2" },
        ],
    },
    {
        id: 3,
        title: "Coffee Machine For Home",
        image: "/images/demo/image (9).png",
        vectors: [],
    },
    {
        id: 4,
        title: "Coffee Machine for Bakery & Van",
        image: "/images/demo/image (10).png",
        vectors: [
            { src: "/images/demo/Vector 1.png", className: "absolute top-0 left-1/2 -translate-x-1/2" },
            { src: "/images/demo/Vector 3.png", className: "absolute left-2 top-1/2 -translate-x-1/2" },
            { src: "/images/demo/Vector 2.png", className: "absolute bottom-0 left-1/2 -translate-x-1/2" },
            { src: "/images/demo/Vector 4.png", className: "absolute -right-[10px] top-1/2 -translate-x-1/2" },
        ],
    },
];

function NewLayoutDemo() {
    const { queryData: apiResponse, isLoading: categoryLoading, isSuccess } = useFetchData('get', '/get-location', 'locations')
    return (
        isSuccess &&
        <div className="container mt-14 mb-14">
            <TextAnimate once={true} animation="blurInUp" by="word" as="h2" className='main-heading mid mb-8 lg:mb-16 text-left max-w-xl '>
                If It’s Coffee, We’ve Got The Perfect Machine
            </TextAnimate>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-9">
                {apiResponse.data?.sort((a, b) => a?.orderwise - b?.orderwise)?.map((item, i) => (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, amount: 0.7 }}
                        transition={{ duration: 0.8, delay: i * 0.2 }}
                        key={item.id}
                        className="flex flex-col gap-4"
                    >
                        <div className={`relative ${item.id % 2 === 0 ? "sm:mt-14" : ""}`}>
                            <img src={`${apiResponse.path}${item.prdt_img}`} alt={item.title} className="h-[35vh] object-cover md:h-auto w-full" />
                            {item.id % 2 === 0 &&
                                [
                                    { src: "/images/demo/Vector 1.png", className: "absolute top-0 left-1/2 -translate-x-1/2" },
                                    { src: "/images/demo/Vector 3.png", className: "absolute left-2 top-1/2 -translate-x-1/2" },
                                    { src: "/images/demo/Vector 2.png", className: "absolute bottom-0 left-1/2 -translate-x-1/2" },
                                    { src: "/images/demo/Vector 4.png", className: "absolute -right-[10px] top-1/2 -translate-x-1/2" },
                                ].map((vector, index) => (
                                    <img key={index} src={vector.src} className={vector.className} />
                                ))}
                        </div>
                        <Link href={"/brewers/"+item?.slug} className="flex gap-4 justify-between items-start">
                            <h4 className="text-xl lg:text-3xl xl:text-4xl text-left underline text-[#953F09]">
                                {item.title}
                            </h4>
                            <button className="border rounded-full p-2 lg:p-5">
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 17 17"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M1 16L16 1M16 1H4.75M16 1V12.25"
                                        stroke="black"
                                        strokeOpacity="0.7"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default NewLayoutDemo;
