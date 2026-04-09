"use client";
import { TextAnimate } from "@/components/animatedComp/textAnimations";
import React from "react";

function pillarsDemo() {
    const cards = [
        {
            title: "Innovation at Core",
            para: "We are always ahead of the technology, constantly upgrading our machines to meet evolving needs and stay at the forefront of the industry. Our commitment to innovation ensures you always have access to the best in brewing technology.",
        },
        {
            title: "Customer-Centric Approach",
            para: "Your needs drive us. Our coffee machines are tailored to meet the specific demands of your location and preferences, ensuring that every product is a perfect fit for your lifestyle or business.",
        },
        {
            title: "Design Excellence",
            para: "Our coffee machines are more than just appliances—they’re statement pieces. With bold, modern aesthetics and intuitive functionality, we create machines that not only brew the perfect cup but also elevate any space with their striking presence.",
        },
        {
            title: "Engineered for Excellence, Built to Last",
            para: "Get real-time video-call assistance from our professionals. Our experts are just a call away to guide you through setup, troubleshooting, and maintenance. In addition, we provide personalized assistance tailored to your needs, all from the convenience of your home.",
        },
        {
            title: "Exceptional After-Sales Support",
            para: "Our commitment doesn’t end at the sale—it’s just the beginning. Our team of professionals is always on duty, ready to assist you via video calls, on-site training, and expert guidance. Plus, we ensure long-term reliability with readily available spare parts, even years after your purchase. With us, you’re never without support.",
        },
    ];

    return (
        <div className="container my-6">
            <TextAnimate once={true} animation="blurInUp" by='character' as="h1" className='main-heading mid text-center mb-16'>
                Our Brand Pillars
            </TextAnimate>

            <section className="flex flex-col gap-10 mb-20">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        style={{
                            top: `${(index * 50) + 110}px`,
                        }}
                        className={`flex flex-col-reverse pt-14 md:pt-6 gap-6 md:flex-row justify-between items-center p-6 rounded-xl sticky ${index % 2 === 0 ? "bg-[#FFF1E0]" : "bg-[#9C6644] text-white"
                            }`}
                    >
                        <span className="absolute top-5 left-5 text-lg font-bold opacity-80">
                            0{index + 1}
                        </span>
                        <div id={`card-${index + 1}`} className="md:w-1/2 md:pl-9">
                            <h1 className="text-xl md:text-2xl lg:text-4xl mb-2 max-w-xl">{card.title}</h1>
                            <p className="text-sm md:text-base lg:text-lg w-full">{card.para}</p>
                        </div>
                        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                            <img
                                src={`/images/corporate/pillers/image`+(index ? ("-"+index) : "") +".png"}
                                alt={card.title}
                                className="rounded-xl w-full md:w-3/4 max-w-[300px] md:max-w-full"
                            />
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
}

export default pillarsDemo;
