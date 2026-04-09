import React, {
    useRef,
    useState,
    useLayoutEffect,
    useCallback,
    useEffect
} from "react";
import ResizeObserver from "resize-observer-polyfill";
import {
    motion,
    useTransform,
    useSpring,
    useMotionValue
} from "framer-motion";

import { useScrollPercentage } from "react-scroll-percentage";
import { useRouter } from "next/navigation";
import { useApi } from "@/hooks/useApi";
import { authHeader } from "@/utils/authHeader";
import { useQuery } from '@tanstack/react-query';


const HorizontalGallery = () => {
    const scrollRef = useRef(null);
    const ghostRef = useRef(null);
    const [scrollRange, setScrollRange] = useState(0);
    const [viewportW, setViewportW] = useState(0);
    const router = useRouter()
    const scrollPerc = useMotionValue(0);

    const { data: galleryEvents, isSuccess } = useQuery({
        queryKey: ['galleryEvent'],
        queryFn: () => handleGalleryEvent(),
    })

    useLayoutEffect(() => {
        scrollRef && setScrollRange(scrollRef.current.scrollWidth);
    }, [scrollRef, isSuccess]);

    const onResize = useCallback((entries) => {
        for (let entry of entries) {
            setViewportW(entry.contentRect.width);
        }
    }, []);



    useLayoutEffect(() => {
        const resizeObserver = new ResizeObserver((entries) => onResize(entries));
        resizeObserver.observe(ghostRef.current);
        return () => resizeObserver.disconnect();
    }, [onResize, isSuccess]);


    const [containerRef, percentage] = useScrollPercentage({
        /* Optional options */
        threshold: 0.1
    });

    const handleGalleryEvent = () => {
        const formData = new URLSearchParams();
        formData.append('gallery_cat_id', 'all')
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", })
        return useApi('post', '/get-cate-by-gallery', headers, formData)
    }



    useEffect(() => {
        scrollPerc.set(percentage);
    }, [percentage, isSuccess]);

    const transform = useTransform(
        scrollPerc,
        [0, 1],
        [0, -scrollRange + viewportW]
    );
    const physics = { damping: 15, mass: 0.27, stiffness: 55 };
    const spring = useSpring(transform, physics);

    function checkFileType(filename) {
        // Define arrays of image and video file extensions
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', 'webp'];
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

    return (
        <div ref={containerRef}>
            <div className="scroll-container overflow-x-hidden gallery_wrapper bg-[#fcf7f2]">
                <div className="md:hidden flex flex-col gap-4 p-4">
                    <h2 className="main-heading leading-tight capitalize">
                        Browse through our gallery
                    </h2>
                    <p className="text-[#756a5d] text-sm leading-snug">Have a look into our curated gallery to see our product offerings in action. Get a chance to see a perfect fusion of design and functionality through our detailed videos. </p>

                    <button className='btn_one mt-10 w-fit' onClick={() => { router.push('/gallery'); return }}>Show More!</button>
                </div>

                <motion.section
                    ref={scrollRef}
                    style={{ x: spring }}
                    className="thumbnails-container"
                >
                    <div className="thumbnails">
                        <div className="thumbnail !w-[600px] flex-col justify-center hidden md:flex">
                            <h2 className="main-heading leading-tight capitalize">
                                Browse through our gallery
                            </h2>
                            <p className="text-[#756a5d] text-lg leading-snug">Have a look into our curated gallery to see our product offerings in action. Get a chance to see a perfect fusion of design and functionality through our detailed videos. </p>

                            <button className='btn_one mt-10 w-fit' onClick={() => { router.push('/gallery'); return }}>Show More!</button>
                        </div>
                        <>
                            {
                                galleryEvents?.data?.sort((a, b) => a?.orderwise_gallery - b?.orderwise_gallery)?.slice(0, 6)?.map((item, index) => {
                                    return (
                                        <div className="thumbnail" key={index}>

                                            {checkFileType(item?.image) === 'Image' &&
                                                <img src={`${galleryEvents?.path}${item?.image}`} alt="" />
                                            }
                                            {checkFileType(item?.image) === 'Video' &&
                                                <video
                                                    src={`${galleryEvents?.path}${item?.image}`}
                                                    controls={true}
                                                    className="w-full h-full object-cover"
                                                 />
                                            }
                                            
                                            {item?.description &&
                                                <p className="content">{item?.description}</p>
                                            }
                                        </div>
                                    )
                                })
                            }
                        </>
                    </div>
                </motion.section>
            </div>
            <div ref={ghostRef} style={{ height: scrollRange }} className="ghost" />
        </div>
    );
};

export default HorizontalGallery;
