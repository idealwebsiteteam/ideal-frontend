"use client";
import { TextAnimate } from "@/components/animatedComp/textAnimations";
import React from "react";

function productCards({ data, path }) {
    const cards = [
        {
            title: "Customisable Brewing",
            para: "Ideal Coffee Machines let you control temp & pre-infusion per group, fine-tuning each shot for perfect acidity or rich chocolatey notes.",
        },
        {
            title: "Adjustable Steam Pressure",
            para: "Adjust steam pressure to perfect any milk texture: smooth microfoam for latte art or dense froth for cappuccinos, just the way you need it.",
        },
        {
            title: "Internal Copper Piping",
            para: "Our stainless steel boilers pair with durable copper pipes for superior heat retention, ensuring reliability and great coffee for years.",
        },
        {
            title: "Larger Working Area",
            para: "Our machines offer ample cup clearance, letting baristas brew directly into tall glasses and takeaway cups with no transfers, no wasted crema, just convenience.",
        },
        {
            title: "Multi-Boiler Precision",
            para: "Ideal’s multi-boiler system ensures stable temperature for flawless brewing & steaming, delivering perfect consistency, even in the busiest cafes.",
        },
        {
            title: "Stainless Steel Boilers",
            para: "Our stainless steel boilers prevent scale buildup, ensuring pure, clean flavour in every shot—no bitterness, just perfection for true coffee enthusiasts.",
        },
    ];

    return (
        <div className="my-6">

            <section className="flex flex-col gap-10 mb-20">
                {data.map((card, index) => (
                    <div
                        key={index}
                        style={{
                            top: `${(index * 50) + 110}px`,
                        }}
                        className={` rounded-xl sticky ${index % 2 === 0 ? "bg-[#FFF1E0]" : "bg-[#9C6644] text-white"
                            }`}
                    >
                        <div className="flex flex-col-reverse pt-14 md:pt-6 gap-6 md:flex-row justify-between items-center p-6 relative overflow-hidden">
                            <span className="absolute top-5 left-5 text-base font-light opacity-80 z-10">
                                0{index + 1}
                            </span>
                            <div id={`card-${index + 1}`} className="md:pl-20 py-10 z-10">
                                <h1 className="text-xl md:text-2xl lg:text-3xl mb-5 max-w-xl">{card.title}</h1>
                                <p className="text-sm md:text-base w-full">{card.description}</p>
                            </div>
                            {card?.image &&
                                <img src={path + card?.image} className="opacity-15 absolute w-1/2 max-w-[250px] h-full object-contain -right-[10%] -top-[10%] z-0" />
                            }
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
}

export default productCards;
