import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { motion } from 'framer-motion'
import { EffectFlip, Pagination } from 'swiper/modules';
import { useFetchData } from '@/hooks/useFetchData';

function testimonial() {


  const { queryData: testimonialData, isLoading } = useFetchData('get', '/get-testimonial', 'testimonial')

  return (
    <section className='px-8 py-16'>
      <div className="container mx-auto max-w-4xl">
        <motion.h1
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
            delay: 0.2
          }}
          className='text-5xl mb-28 text-center'>Testimonial</motion.h1>

        <motion.div
          initial={{
            y: 150,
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
        >
          <Swiper
            effect={'flip'}
            grabCursor={true}
            pagination={true}
            modules={[EffectFlip, Pagination]}
            className="testiSwiper"
          >
            {testimonialData?.data?.map((item, index) => (
              <SwiperSlide className='p-8' key={index}>
                <div className='testi-card bg-white p-16'>
                  <div className='relative mb-16'>
                    <svg className='absolute -top-14 -left-20' width="64" height="49" viewBox="0 0 64 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_2_394)">
                        <path d="M28.2433 48.0909H0V23.8314C0 19.8 0.725407 16.4465 2.17622 13.7708C3.62703 11.107 5.50596 8.88326 7.81299 7.12326C10.12 5.36325 12.7006 3.94811 15.5308 2.86595C18.3611 1.79568 21.1676 0.844326 23.9503 0L28.1125 7.56326C26.0076 8.36001 24.2119 9.16866 22.7255 9.98921C21.2271 10.8097 20.0141 11.7016 19.0627 12.6649C18.1114 13.64 17.4217 14.7341 16.9817 15.9708C16.5417 17.2076 16.3157 18.6703 16.3157 20.3471H28.2314V48.0909H28.2433ZM63.158 48.0909H34.986V23.8314C34.986 19.8 35.7114 16.4465 37.1622 13.7708C38.613 11.107 40.4801 8.88326 42.7752 7.12326C45.0585 5.36325 47.6271 3.94811 50.4574 2.86595C53.2877 1.79568 56.0942 0.844326 58.8769 0L63.0985 7.56326C60.9936 8.36001 59.198 9.16866 57.7115 9.98921C56.2131 10.8097 55.0001 11.7016 54.0488 12.6649C53.0974 13.64 52.4077 14.7341 51.9677 15.9708C51.5277 17.2076 51.3017 18.6703 51.3017 20.3471H63.158V48.0909Z" fill="#9C6644" />
                      </g>
                      <defs>
                        <clipPath id="clip0_2_394">
                          <rect width="63.158" height="48.0909" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                    <p className='text-center text-lg'>{item?.description}</p>
                    <svg className='absolute -bottom-14 -right-20' width="64" height="49" viewBox="0 0 64 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_2_397)">
                        <path d="M34.9115 0.390086L63.1521 -0.000352759L63.4874 24.2568C63.5432 28.2878 62.8642 31.651 61.4505 34.3465C60.0367 37.0301 58.1887 39.2796 55.9062 41.0714C53.6237 42.8631 51.063 44.3138 48.2479 45.435C45.4327 46.5443 42.6396 47.5343 39.8689 48.417L35.6025 40.912C37.6962 40.0863 39.4805 39.2529 40.9555 38.4118C42.4424 37.5707 43.6429 36.6621 44.5809 35.6858C45.5187 34.6976 46.1932 33.5941 46.6161 32.3514C47.0389 31.1087 47.2446 29.643 47.2215 27.9664L35.3069 28.1311L34.9234 0.389922L34.9115 0.390086ZM0.000148114 0.872751L28.1694 0.483298L28.5048 24.7405C28.5605 28.7714 27.8815 32.1347 26.4678 34.8302C25.054 37.5137 23.2179 39.7631 20.9473 41.5547C18.6886 43.3461 16.1397 44.7966 13.3247 45.9178C10.5095 47.0271 7.71642 48.0171 4.94565 48.8999L0.619861 41.3957C2.71352 40.5699 4.49785 39.7365 5.97285 38.8955C7.45975 38.0543 8.66027 37.1457 9.59822 36.1694C10.536 35.1812 11.2105 34.0778 11.6334 32.835C12.0563 31.5923 12.262 30.1266 12.2388 28.45L0.383682 28.6139L0.000148114 0.872751Z" fill="#9C6644" />
                      </g>
                      <defs>
                        <clipPath id="clip0_2_397">
                          <rect width="63.158" height="48.0909" fill="white" transform="translate(63.8169 48.0859) rotate(179.208)" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <h4 className='text-2xl text-center'>{item?.name}</h4>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}

export default testimonial