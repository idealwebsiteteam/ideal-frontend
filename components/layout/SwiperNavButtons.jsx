"use client"
import React from 'react';
import { useSwiper } from 'swiper/react';

export default function SwiperNavButtons() {
  const swiper = useSwiper();

  return (
    <div className="swiper-nav-btns flex gap-5">
      <button onClick={() => swiper.slidePrev()} className='w-14 h-14 text-white flex items-center justify-center bg-brand-primary rounded-full'>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>
      <button onClick={() => swiper.slideNext()} className='w-14 h-14 text-white flex items-center justify-center bg-brand-primary rounded-full'>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
};