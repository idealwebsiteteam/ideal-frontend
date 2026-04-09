"use client";
import * as React from "react";
import { ImageTab } from "./ImageTab";
import { ProductImage } from "./ProductImage";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";




export function ProductDisplay() {
    const imageTabs = [
        { label: "3D Model", isActive: false },
        { label: "360 Images", isActive: false },
        { label: "Lifestyle Images", isActive: true },
    ];

    const images = [
        "images/productdeatail-new/swiperimg1.png",
        "images/productdeatail-new/swiperimg2.png",
        "images/productdeatail-new/swiperimg1.png",
        "images/productdeatail-new/swiperimg2.png",
        "images/productdeatail-new/swiperimg1.png",
    ];

    return (
        <div className="rounded-none pt-[100px]">
            <div className="grid grid-cols-12 gap-6">
                <div className="flex flex-col col-span-4 items-end  w-full max-md:mt-10 max-md:max-w-full">
                    <div className="flex gap-4 mt-8 items-center text-sm max-md:mr-2">
                        {imageTabs.map((tab, index) => (
                            <ImageTab key={index} {...tab} />
                        ))}
                    </div>
                    <div className="w-full mt-14">
                        <Swiper
                            navigation={true}
                            modules={[Navigation]}
                            spaceBetween={20}
                            slidesPerView={'auto'}
                            // initialSlide={images.length - 1}
                            centeredSlides={true}
                            loop={true}
                            // breakpoints={{
                            //     640: { slidesPerView: 1.5, spaceBetween: 20 },
                            //     768: { slidesPerView: 2, spaceBetween: 20 },
                            //     1024: { slidesPerView: 3, spaceBetween: 20 },
                            // }}
                            className="mySwiper"
                        >
                            {images.map((src, index) => (
                                <SwiperSlide key={index} className="!w-[250px]">
                                    <img
                                        src={src}
                                        alt={`Slide ${index + 1}`}
                                        className="rounded-lg object-cover w-full h-[350px]"
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>


                    <div className="flex flex-col mt-20 max-w-full w-[668px] max-md:mt-10">
                        <div className="self-start text-5xl leading-none text-black max-md:max-w-full max-md:text-3xl">
                            About the Product
                        </div>
                        <div className="mt-6 text-xl text-[#858585] w-[75%] max-md:max-w-full">
                            <p>Meet the E61 Espresso Machine—where classic charm meets cutting-edge tech! With its brass boiler and E61 group head, you’ll brew flawless, café-quality espresso every time. Sleek, stainless steel style and a user-friendly vibe make it a must-have for coffee lovers who crave perfection at home.</p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col col-span-4">
                    <div className="flex relative flex-col grow justify-center items-center px-20 py-96 rounded-xl min-h-[916px] max-md:px-5 max-md:py-24 max-md:mt-10 max-md:max-w-full">
                        <img
                            loading="lazy"
                            src="/images/productdeatail-new/cofee_video.png"
                            alt="Product background"
                            className="object-cover absolute inset-0 size-full"
                        />
                        <ProductImage
                            src=""
                            alt="Product icon"
                        />
                    </div>
                </div>
                <div className="flex flex-col col-span-4">
                    <div className="flex flex-col items-start w-full text-black max-md:mt-10 max-md:max-w-full">
                        <ProductImage
                            src="images/productdeatail-new/favourit.png"
                            alt="Product detail icon"
                        />
                        <img
                            loading="lazy"
                            src="images/productdeatail-new/productimg.png"
                            alt="Product showcase"
                            className="object-contain mt-32 max-w-full aspect-[1.39] w-[331px] max-md:mt-10"
                        />
                        <div className="mt-10 text-5xl leading-[61px] max-md:text-4xl max-md:leading-[52px]">
                            Ideal E61 Coffee Machine
                        </div>
                        <button
                            className="overflow-hidden gap-2.5 self-stretch mt-24 text-2xl text-white bg-[#B87333] rounded-lg min-h-[50px] max-md:mt-10"
                            tabIndex={0}
                        >
                            Get Quote
                        </button>
                        <div className="mt-6 text-xl">
                            <span className="text-[#757575]">
                                Want to buy this in bulk order
                            </span>{" "}
                            <button
                                className="text-[#B87333] underline"
                                tabIndex={0}
                            >
                                Click Here
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}