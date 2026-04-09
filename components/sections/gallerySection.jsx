import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image';
import { motion, useInView } from 'framer-motion'
import { useQuery } from '@tanstack/react-query';
import { authHeader } from '@/utils/authHeader';
import { useApi } from '@/hooks/useApi';
import { Flex, Spin } from 'antd';

function gallerySection({ events }) {

    const [eventName, setEventName] = useState('all')
    const [enabled, setEnabled] = useState(false)

    const handleEvents = (id) => {
        setEventName(id)
    }

    const handleGalleryEvent = (id) => {
        const formData = new URLSearchParams();
        formData.append('gallery_cat_id', id)
        const headers = authHeader({ 'contentType': "application/x-www-form-urlencoded", })
        return useApi('post', '/get-cate-by-gallery', headers, formData)

    }

    const { data: galleryEvents, isLoading } = useQuery({

        queryKey: ['galleryEvent', eventName],
        queryFn: () => handleGalleryEvent(eventName),
        enabled

    })

    useEffect(() => {

        if (eventName) {
            setEnabled(true)
        }

    }, [eventName])

    const galleryContainerRef = useRef(null)

    const isInView = useInView(galleryContainerRef, {
        once: true
    })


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
        <div className='w-full'>
            <div className='overflow-auto mb-8'>
                <div className="flex justify-center space-x-12 p-4 whitespace-nowrap min-w-max w-full">
                    <button className={`font-medium font-heading text-2xl ${eventName === 'all' ? 'text-[#9C6644]' : 'text-gray-600'}`} onClick={() => handleEvents('all')}>All</button>
                    {
                        events?.map((item, index) => {
                            return (
                                <button className={`font-medium font-heading text-2xl ${String(eventName)?.includes(item?.id) ? 'text-[#9C6644]' : 'text-gray-600'}`} key={index} onClick={() => handleEvents(item?.id)}>{item?.name}</button>
                            )
                        })
                    }
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full container mb-14" ref={galleryContainerRef}>
                {
                    isLoading ?

                        (
                            <Spin size='large' />
                        )
                        :
                        (
                            galleryEvents?.data?.map((item, index) => (
                                <motion.div key={index} className="relative aspect-[0.8] w-full overflow-hidden rounded-lg"
                                    initial={{
                                        y: 150,
                                        opacity: 0
                                    }}
                                    animate={{
                                        y: isInView ? 0 : 150,
                                        opacity: isInView ? 1 : 0
                                    }}
                                    transition={{
                                        duration: 0.45,
                                        delay: 0.2 * index
                                    }}
                                >
                                    {checkFileType(item?.image) === 'Image'
                                        && <img fill src={`${galleryEvents?.path}${item?.image}`} alt={`Gallery image for ${item?.description}`} className='object-cover object-center' priority={true} />
                                    }

                                    {checkFileType(item?.image) === 'Video'
                                        && <video
                                            src={`${galleryEvents?.path}${item?.image}`} alt={`Gallery image for ${item?.description}`}
                                            controls={true}
                                            className='w-full h-full object-cover'
                                        />
                                    }

                                    {item?.description &&
                                        <p className='absolute bottom-[30px] left-[30px] right-[30px] rounded-[10px] bg-[rgba(244,244,244,0.2)] shadow-[0px_0px_24px_rgba(0,0,0,0.16)] backdrop-blur-[20px] text-white text-[22px] p-[20px]'>{item?.description}</p>
                                    }
                                </motion.div>
                            ))
                        )

                }
            </div>
        </div>
    )
}

export default gallerySection