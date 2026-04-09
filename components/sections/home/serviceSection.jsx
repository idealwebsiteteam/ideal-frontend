'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'

const settings = {
  damping: 100, // Damping: higher values are smoother
  stiffness: 600, // Stiffness: higher values increase response speed
  maxDistance: 3000, // Max distance for effect activation
  intensity: 0.1, // Effect intensity: higher values = stronger effect
}

function ServiceSection() {

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [componentRef, setComponentRef] = useState(null)

  const springConfig = {
    damping: settings.damping,
    stiffness: settings.stiffness,
  }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  useEffect(() => {
    const calculateDistance = (e) => {
      if (componentRef) {
        const rect = componentRef.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const distanceX = e.clientX - centerX
        const distanceY = e.clientY - centerY

        if (
          Math.abs(distanceX) < settings.maxDistance &&
          Math.abs(distanceY) < settings.maxDistance
        ) {
          const proximityFactor =
            1 -
            Math.max(Math.abs(distanceX), Math.abs(distanceY)) /
            settings.maxDistance

          // Reverse the direction of the animation
          x.set(-distanceX * proximityFactor * settings.intensity)
          y.set(-distanceY * proximityFactor * settings.intensity)
        } else {
          x.set(0)
          y.set(0)
        }
      }
    }

    const handleMouseMove = (e) => {
      calculateDistance(e)
    }

    document.addEventListener("mousemove", handleMouseMove)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
    }
  }, [componentRef])

  const router = useRouter()

  const screenSize = useSelector(state => state.ui.screenSize)
  const isSmallScreen = screenSize < 1080

  return (
    <section className='ourService_wrapper relative overflow-hidden pt-[400px] pb-[300px] sm:py-[80vw] lg:py-[35vw] 2xl:py-[24vw] bg-[#e7cfb3] flex flex-col items-center justify-center gap-10'>
      <motion.h2
        initial={{
          y: -150,
          opacity: 0
        }}
        viewport={{
          once: true
        }}
        whileInView={{
          y: 0,
          opacity: 1
        }}
        transition={{
          duration: 0.45,
          delay: 0.4
        }}
        className='main-heading text-center text-[#9c6644] w-[50%] leading-[110%] font-bold'
      >Brewing <span className='text-white'>Excellence,</span> One Cup at a Time.
      </motion.h2>
      <motion.button
        onClick={() => router.push('/services')}
        initial={{
          y: -150,
          opacity: 0
        }}
        viewport={{
          once: true
        }}
        whileInView={{
          y: 0,
          opacity: 1
        }}
        transition={{
          duration: 0.45,
          delay: 0.4
        }}
        className='btn_one'
      >
        Our Services
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </motion.button>
      <motion.div
        ref={setComponentRef}
        style={{
          x: isSmallScreen ? 0 : springX,
          y: isSmallScreen ? 0 : springY,
          // zIndex: props.zIndex ?? 2, 
        }}
        className="pointer-events-none absolute inset-0 grid size-full grid-cols-2 grid-rows-2 p-3 md:p-20 md:py-12 *:pointer-events-auto lg:py-28"
      >
        <div className="!p-3 sm:p-6 itemTag flex flex-col sm:flex-row items-center sm:gap-6 w-[45vw] lg:w-[25vw] 2xl:w-[22vw] pr-14 relative top-28 sm:top-0 sm:place-self-center justify-self-start lg:mb-20">
          <h6 className="text-[90px]">20</h6>
          <p className="text-xl leading-[110%]">years of industry<br />experience</p>
          <img className="absolute -bottom-10 sm:bottom-0 -right-20" src="/images/home/latte-art.png" width={150} alt="" />
        </div>
        <div className="itemTag w-[55vw] lg:w-[40vw] 2xl:w-[30vw] p-5 justify-self-end">
          <div className="flex flex-col lg:flex-row justify-between">
            <h6 className="text-lg sm:text-xl lg:text-[40px] leading-[140%]">Maintenance & <br /> <b className="text-[#663d22]">Repairs</b></h6>
            <img className="w-full lg:w-32 h-32 object-cover ml-auto rounded-lg overflow-hidden" src="/images/maintain.jpg" alt="" />
          </div>
        </div>
        <div className="itemTag !p-0 overflow-hidden w-[40vw] lg:w-[30vw] 2xl:w-[25vw] place-self-end justify-self-start h-[200px] sm:h-[300px] lg:h-[400px]">
          <h6 className="text-[5vw] lg:text-[50px] 2xl:text-[60px] absolute left-[3%] bottom-[4%] leading-none text-[#fff] font-bold">Installation & Setup</h6>
          <img className="w-full h-full object-cover" src="/images/home/serviceImg.png" alt="" />
        </div>
        <div className=" !p-3 sm:p-6 itemTag w-[45vw] lg:w-[25vw] 2xl:w-[22vw] place-self-end lg:mb-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-6">
            <h6 className="text-[40px] sm:text-[60px] lg:text-[80px] leading-none">400k</h6>
            <p className="text-xl leading-[110%]">global users<br />per years</p>
          </div>
          <img className="w-full h-36 object-cover mt-5" src="/images/home/globalUser.png" alt="" />
        </div>
        {/* <div className="w-[45vw] lg:w-[30vw]">
          <p className="text-xl leading-[110%] text-[#663d22]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent finibus ligula ac varius mollis. Ut feugiat elit et justo ornare, vitae sodales justo euismod. Suspendisse finibus sem nulla, rutrum tempor sapien semper vel. Fusce ultricies maximus dictum. Quisque aliquam nisi vel tortor elementum commodo. Cras vel vestibulum enim. Nulla gravida dolor eget felis finibus volutpat. Aenean efficitur neque est, in lobortis lacus pharetra ac.</p>
        </div> */}
      </motion.div>
    </section>
  )
}

export default ServiceSection