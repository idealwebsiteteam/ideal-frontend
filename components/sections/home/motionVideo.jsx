"use client"
import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
function motionVideo() {
  const videoRef = useRef(null)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play()
    }
  }, [])
  return (
    <div className='feature_wrapper relative px-4 py-16 sm:p-[6%]'>

      <div className="flex flex-col items-center gap-10 sticky top-28 transition-all duration-700">
        <h2 className="m-auto w-full lg:w-3/4 xl:w-1/2 main-heading mid text-center leading-tight text-[#9c6644]">Standout Features of Our Machines</h2>
        <div className='relative w-[90%] sm:w-[300px] md:w-[350px] lg:w-[400px] xl:w-[450px] aspect-[0.8]'>
          <video
            className="w-full h-full object-none"
            src={`/standout_features_vid.mp4`}
            controls={false}
            ref={videoRef}
            muted
            loop
          />
        </div>
        {/* <img className="w-full sm:w-[300px] md:w-[350px] lg:w-[400px] xl:w-[450px]" src="/images/products/10.png" alt="" /> */}
      </div>

      <div className="flex flex-col mt-16 sm:mt-20 md:mt-28 lg:mt-40 xl:mt-60">
        <div className="relative w-[80%] sm:w-[365px] lg:w-[420px] z-10 ml-[5%] mb-16 sm:mb-20 md:mb-40 lg:mb-0">
          <div className="flex flex-col justify-between flex-1 px-4 sm:px-8 py-4 sm:py-8 border rounded-2xl border-[#e7e8e8] bg-white bg-opacity-70 backdrop-blur-2xl">
            <div className="count mb-4 sm:mb-10 w-10 sm:w-14 h-10 sm:h-14 rounded-full flex items-center justify-center text-xl sm:text-2xl text-[#9c6644] font-light bg-[#e7cfb3]">1</div>
            <h5 className="text-xl sm:text-3xl md:text-4xl mb-2 md:mb-4 sm:mb-8">Italian Engineering</h5>
            <p className="text-[#756a5d] text-xs sm:text-base md:text-lg leading-snug">Experience world-class craftsmanship and elegance with Italian design precision</p>
          </div>
        </div>

        <div className="relative w-[80%] sm:w-[365px] lg:w-[420px] z-10 self-end mr-[5%] mb-12">
          <div className="flex flex-col justify-between flex-1 px-4 sm:px-8 py-4 sm:py-8 border rounded-2xl border-[#e7e8e8] bg-white bg-opacity-70 backdrop-blur-2xl">
            <div className="count mb-4 sm:mb-10 w-10 sm:w-14 h-10 sm:h-14 rounded-full flex items-center justify-center text-xl sm:text-2xl text-[#9c6644] font-light bg-[#e7cfb3]">2</div>
            <h5 className="text-xl sm:text-3xl md:text-4xl mb-2 md:mb-4 sm:mb-8">Durable Metal Design</h5>
            <p className="text-[#756a5d] text-xs sm:text-base md:text-lg leading-snug">Built to last with a robust, durable metal construction for long-lasting performance</p>
          </div>
        </div>

        <div className="relative w-[80%] sm:w-[365px] lg:w-[420px] z-10 ml-[12%] mb-16 sm:mb-20 md:mb-32 lg:mb-0">
          <div className="flex flex-col justify-between flex-1 px-4 sm:px-8 py-4 sm:py-8 border rounded-2xl border-[#e7e8e8] bg-white bg-opacity-70 backdrop-blur-2xl">
            <div className="count mb-4 sm:mb-10 w-10 sm:w-14 h-10 sm:h-14 rounded-full flex items-center justify-center text-xl sm:text-2xl text-[#9c6644] font-light bg-[#e7cfb3]">3</div>
            <h5 className="text-xl sm:text-3xl md:text-4xl mb-2 md:mb-4 sm:mb-8">Three-Boiler System</h5>
            <p className="text-[#756a5d] text-xs sm:text-base md:text-lg leading-snug">Efficiently brew and steam simultaneously with our advanced triple boiler system</p>
          </div>
        </div>

        <div className="relative w-[80%] sm:w-[365px] lg:w-[420px] z-10 self-end mr-[18%] mb-12">
          <div className="flex flex-col justify-between flex-1 px-4 sm:px-8 py-4 sm:py-8 border rounded-2xl border-[#e7e8e8] bg-white bg-opacity-70 backdrop-blur-2xl">
            <div className="count mb-4 sm:mb-10 w-10 sm:w-14 h-10 sm:h-14 rounded-full flex items-center justify-center text-xl sm:text-2xl text-[#9c6644] font-light bg-[#e7cfb3]">4</div>
            <h5 className="text-xl sm:text-3xl md:text-4xl mb-2 md:mb-4 sm:mb-8">Adjustable Steam Pressure</h5>
            <p className="text-[#756a5d] text-xs sm:text-base md:text-lg leading-snug">Customize your frothing experience with precise control over steam pressure</p>
          </div>
        </div>

        <div className="relative w-[80%] sm:w-[365px] lg:w-[420px] z-10 ml-[12%] mb-16 sm:mb-20 md:mb-32 lg:mb-0">
          <div className="flex flex-col justify-between flex-1 px-4 sm:px-8 py-4 sm:py-8 border rounded-2xl border-[#e7e8e8] bg-white bg-opacity-70 backdrop-blur-2xl">
            <div className="count mb-4 sm:mb-10 w-10 sm:w-14 h-10 sm:h-14 rounded-full flex items-center justify-center text-xl sm:text-2xl text-[#9c6644] font-light bg-[#e7cfb3]">5</div>
            <h5 className="text-xl sm:text-3xl md:text-4xl mb-2 md:mb-4 sm:mb-8">Ample Space for High Cups & Takeaways</h5>
            <p className="text-[#756a5d] text-xs sm:text-base md:text-lg leading-snug">Easily accommodate tall cups and takeaways with a spacious work area</p>
          </div>
        </div>

        <div className="relative w-[80%] sm:w-[365px] lg:w-[420px] z-10 self-end mb-16 sm:mb-20 md:mb-32 lg:mb-0">
          <div className="flex flex-col justify-between flex-1 px-4 sm:px-8 py-4 sm:py-8 border rounded-2xl border-[#e7e8e8] bg-white bg-opacity-70 backdrop-blur-2xl">
            <div className="count mb-4 sm:mb-10 w-10 sm:w-14 h-10 sm:h-14 rounded-full flex items-center justify-center text-xl sm:text-2xl text-[#9c6644] font-light bg-[#e7cfb3]">6</div>
            <h5 className="text-xl sm:text-3xl md:text-4xl mb-2 md:mb-4 sm:mb-8">Bold and Aesthetic Look</h5>
            <p className="text-[#756a5d] text-xs sm:text-base md:text-lg leading-snug">Make a statement with a larger, eye-catching design that adds a touch of sophistication.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default motionVideo