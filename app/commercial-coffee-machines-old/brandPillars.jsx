"use client"
import React, { useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion"

const BrandPillars = () => {


  const spacerRef = useRef(null);



  const { scrollYProgress: spacerProgress } = useScroll({
    target: spacerRef,
    smooth: true,
    offset: ["start end", "end end"]
  });

  const rotate = useTransform(spacerProgress, [0, 1], [0, -270])

  const [currentSection, setCurrentSection] = useState('s1')

  useMotionValueEvent(spacerProgress, "change", (latest) => {
    if (latest <= 0.25) {
      setCurrentSection('s1');
    } else if (latest <= 0.5) {
      setCurrentSection('s2');
    } else if (latest <= 0.75) {
      setCurrentSection('s3');
    } else if (latest <= 1) {
      setCurrentSection('s4');
    }
    // Add more conditions here if needed for other sections
  });



  const s1 = useRef(null);
  const s2 = useRef(null);
  const s3 = useRef(null);
  const s4 = useRef(null);

  // const s1InView = useInView(s1, {
  //   amount: 0
  // })
  // const s2InView = useInView(s2, {
  //   amount: 0
  // })
  // const s3InView = useInView(s3, {
  //   amount: 0
  // })
  // const s4InView = useInView(s4, {
  //   amount: 0
  // })

  return (
    <section >
      <div className='h-[120vh] overflow-hidden w-full flex flex-col gap-0 items-center justify-end sticky top-0 mb-32'>
        <div className="heading h-[30vh] p-[6%] w-full pt-[120px] md:pt-[6%]">
          <h1 className='main-heading mid text-left'>Our Brand Pillars</h1>
        </div>
        <div className="h-[70vh] relative z-40 w-full">
          <motion.p
            className='absolute top-[40%] left-1/2 w-[90%] max-w-[750px] text-xl text-white text-center'
            initial={{
              opacity: 0,
              y: 200,
              x: "-50%"
            }}
            animate={{
              opacity: currentSection === "s1" ? 1 : 0,
              y: currentSection === "s1" ? 0 : 200
            }}
            transition={{
              ease: "linear",
              duration: 0.8
            }}
          >
            Rooted in tradition, our products are crafted with the finest Italian craftsmanship. Each coffee machine is designed and engineered in Italy, blending timeless quality with innovative technology for an exceptional brewing experience.
          </motion.p>
          <motion.p
            className='absolute top-[40%] left-1/2 w-[90%] max-w-[750px] text-xl text-white text-center'
            initial={{
              opacity: 0,
              y: 200,
              x: "-50%"
            }}
            animate={{
              opacity: currentSection === 's2' ? 1 : 0,
              y: currentSection === 's2' ? 0 : 200
            }}
            transition={{
              ease: "linear",
              duration: 0.8
            }}
          >
            Experience prompt service with our express delivery option. We ensure your coffee machine reaches you swiftly and efficiently so you can start enjoying your perfect brew without delay.
          </motion.p>
          <motion.p
            className='absolute top-[40%] left-1/2 w-[90%] max-w-[750px] text-xl text-white text-center'
            initial={{
              opacity: 0,
              y: 200,
              x: "-50%"
            }}
            animate={{
              opacity: currentSection === 's3' ? 1 : 0,
              y: currentSection === 's3' ? 0 : 200
            }}
            transition={{
              ease: "linear",
              duration: 0.8
            }}
          >
            Customer satisfaction is our priority that extends beyond the purchase. Our comprehensive after-sale services ensure that you receive expert assistance, maintenance and spare pasrts delivery to keep your coffee machine performing at its best.
          </motion.p>
          <motion.p
            className='absolute top-[40%] left-1/2 w-[90%] max-w-[750px] text-xl text-white text-center'
            initial={{
              opacity: 0,
              y: 200,
              x: "-50%"
            }}
            animate={{
              opacity: currentSection === 's4' ? 1 : 0,
              y: currentSection === 's4' ? 0 : 200
            }}
            transition={{
              ease: "linear",
              duration: 0.8
            }}
          >
            Get real-time video-call assistance from our professionals. Our experts are just a call away to guide you through setup, troubleshooting, and maintenance. In addition, we provide personalized assistance tailored to your needs, all from the convenience of your home.
          </motion.p>
        </div>
        <div className='h-[20vh] w-full z-40' style={{ background: 'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.5) 43.04298194679055%, rgb(255, 255, 255) 89.1891891891892%)' }}>

        </div>
        <div
          className='w-[160vw] h-[160vw] min-w-[1200px] min-h-[1200px] aspect-square bg-contain bg-top rounded-[50%] bg-no-repeat overflow-visible absolute top-[30vh] left-1/2 -translate-x-1/2'
          style={{
            backgroundImage: currentSection === "s1"
              ? "url(https://framerusercontent.com/images/vZEViVCvqg5CnReKvZXUj46hdqY.png)"
              : currentSection === "s2"
                ? "url(https://framerusercontent.com/images/xLoTk38jirSofKgzDUM9y3EK7nM.png)"
                : currentSection === "s3"
                  ? "url(https://framerusercontent.com/images/Mt381v7DlCgjc0kjJNJrdr8XQNQ.png)"
                  : "url(https://framerusercontent.com/images/xueNEQmlYlCxbo3ou1uqRm14I.png)"
          }}
        >
          <div className='absolute top-0 left-0 w-full h-full rounded-full bg-black bg-opacity-20'>

          </div>

          <motion.div
            className='w-full h-full relative'
            style={{
              rotateZ: rotate,
            }}
          >
            <div className='h-[calc(160vw_+_200px)] min-h-[calc(1200px_+_200px)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col justify-between '>
              <div className='p-8 text-center w-[200px] h-[200px] flex items-center justify-center border-[8px] border-white rounded-full bg-brand-primary text-white text-xl'>
                Italian Craftsmanship
              </div>
              <div className='p-8 rotate-180 text-center w-[200px] h-[200px] flex items-center justify-center border-[8px] border-white rounded-full bg-brand-primary text-white text-xl'>
                After Sales Services
              </div>
            </div>
            <div className='w-[calc(160vw_+_200px)] min-w-[calc(1200px_+_200px)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-between '>
              <div className='rotate-[270deg] p-8 text-center w-[200px] h-[200px] flex items-center justify-center border-[8px] border-white rounded-full bg-brand-primary text-white text-xl'>
                Virtual Assistance
              </div>
              <div className='rotate-90  p-8 text-center w-[200px] h-[200px] flex items-center justify-center border-[8px] border-white rounded-full bg-brand-primary text-white text-xl'>
                Express Delivery
              </div>
            </div>
          </motion.div>

        </div>
      </div>
      <div ref={spacerRef}>
        <div className="h-[50vh] bg-transparent" ref={s1} />
        <div className="h-[50vh] bg-transparent" ref={s2} />
        <div className="h-[50vh] bg-transparent" ref={s3} />
        <div className="h-[50vh] bg-transparent" ref={s4} />
      </div>
      <div className="h-[50vh] bg-transparent" />

    </section>
  )
}

export default BrandPillars