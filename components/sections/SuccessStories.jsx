'use client'
import { useRef } from "react";
import Marquee from "react-fast-marquee";
import TextScrollAnimation from "../animatedComp/TextScrollAnimation";
import { useSelector } from "react-redux";
import { useFetchData } from "@/hooks/useFetchData";
import Image from "next/image";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { TextAnimate } from "../animatedComp/textAnimations";

// import styles from '../styles/Carousel.module.css';

const MarqueeCard = ({ key, item, path }) => {
  const videoRef = useRef(null)

  // const handlePlay = () => {
  //   videoRef.current.play()
  // }
  // const handlePause = () => {
  //   videoRef.current.pause()
  // }
  function checkFileType(filename) {
    // Define arrays of image and video file extensions
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff'];
    const videoExtensions = ['.mp4', '.mov', '.avi', '.mkv', '.flv', '.wmv'];

    // Convert the filename to lower case to make the check case insensitive
    const lowerFilename = filename.toLowerCase();

    // Check for image extensions
    for (const ext of imageExtensions) {
      if (lowerFilename.endsWith(ext)) {
        return 'Image';
      }
    }

    // Check for video extensions
    for (const ext of videoExtensions) {
      if (lowerFilename.endsWith(ext)) {
        return 'Video';
      }
    }

    return 'Unknown';
  }

  const fileType = checkFileType(item?.media);
  return (
    <div className="w-[200px] h-[260px] sm:w-[260px] sm:h-[360px] lg:w-[400px]  lg:h-[450px] relative mr-6 overflow-hidden rounded-md">
      {
        fileType === 'Image' && (
          <img src={`${path}/${item?.media}`} className="w-full h-full object-cover object-top" />
        )
      }
      {
        fileType === 'Video' && (
          <video
            className="w-full h-full object-cover hover:[play:_true]"
            src={`${path}/${item?.media}`}
            // poster={}
            // alt={item.image_alt}
            controls={false}
            ref={videoRef}
            onMouseEnter={(e) => e.currentTarget.play()}
            onMouseLeave={(e) => e.currentTarget.pause()}
            muted
            loop
          />
        )
      }
      <div className="w-full h-full absolute bottom-0 left-0 p-1.5 sm:p-3 md:p-6 bg-gradient-to-b from-[#00000000] to-[#000000a6] flex items-end">
        <div>
          {
            item?.logo && <img src={item?.logo} alt="" className="h-[30px] lg:h-[70px] mb-4" />
          }
          <p className="font-medium font-sans text-white text-xs md:text-[16px] tracking-tight leading-[1.4] text-left mb-1.5 md:mb-4">{item?.content}</p>
          <p className="font-medium font-sans text-white text-[12px] tracking-tight leading-[1.4] text-left md:mb-2">{item?.name}</p>
          <p className="font-medium font-sans text-white text-[12px] text-opacity-80 tracking-tight leading-[1.4] text-left">{item?.designation}</p>
        </div>
      </div>
    </div>
  )
}


const TestimonialCard = ({ item, path }) => {
  return (
    <article className="flex h-full overflow-hidden flex-col p-6 font-medium bg-white rounded-xl border border-solid border-stone-300 ">
      <header className="flex gap-5 justify-center items-center w-full">
        <Image
          src={path + "/" + item?.media}
          alt={`Profile picture of ${item?.name}`}
          className="object-cover object-top shrink-0 self-stretch my-auto w-14 aspect-square rounded-[65px]"
          width={80}
          height={80}
        />
        <div className="flex flex-col flex-1 shrink self-stretch my-auto basis-0 ">
          <h6 className="text-base text-black">{item?.name}</h6>
          <p className="text-xs text-stone-500">{item?.designation}</p>
        </div>
      </header>
      <blockquote className="mt-2.5 text-base text-black text-opacity-70">
        {item?.content}
      </blockquote>
    </article>
  );
};

export default function SuccessStories() {
  const currentWidth = useSelector((state) => state.ui.screenSize)

  // // Function to call the API
  // const postApi = () => useApi('get', '/testimonials')

  // // fetch Data
  // const { data: testimonial } = useQuery({
  //   queryKey: ['testimonial'],
  //   queryFn: postApi,
  //   retry: false
  // })

  const { queryData: testimonial, isLoading } = useFetchData('get', '/testimonials', 'testimonial')

  return (
    <div className="pt-7 pb-7">
      <div className="flex gap-4 sm:gap-8 lg:gap-16 flex-col items-center mb-12 px-4" >
        <TextAnimate once={true} animation="blurInUp" by="character" as="h2" className='main-heading mid text-left'>
          Testimonials
        </TextAnimate>
        {/* <div className="w-[95%] sm:w-1/2">
          <TextScrollAnimation
            text="We don’t just make coffee, we build experiences. Ideal Coffee Machine comes with advanced technology that helps you brighten your day. Our main motive is to satisfy our customers because we believe that the customer is the kingpin of the market. "
            duration={0.3}
            easing="easeInOut"
            fontSize={32}
            lineHeight="42"
            letterSpacing={0}
            textAlign="center"
            transitionStartIndex={25}
          />
        </div> */}
      </div>
      {/* <div className="container mx-auto columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {
          testimonial?.data?.map((item, index) => {
            return (
              <TestimonialCard key={index} item={item} path={testimonial?.path} />
            )
          })
        }
      </div> */}
      <div className="container mx-auto">
        <Swiper
          pagination={true}
          spaceBetween={20}
          // autoplay={{
          //   delay: 2500,
          //   disableOnInteraction: false,
          // }}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            640: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
          onSlideChange={() => console.log('slide change')}
          onSwiper={(swiper) => console.log(swiper)}
          modules={[Autoplay, Pagination]}
        >
          {testimonial?.data?.map((item, index) => (
            <SwiperSlide key={index} className="!h-auto">
              <TestimonialCard key={index} item={item} path={testimonial?.path} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}


