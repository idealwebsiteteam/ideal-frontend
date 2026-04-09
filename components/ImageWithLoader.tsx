'use client'
import { Skeleton } from 'antd'
import React, { useEffect, useState } from 'react'

const ImageWithLoader = ({
    className,
    alt,
    smSrc,
    src,
}: {
    className?: string
    alt: string,
    smSrc: string,
    src: string,
}) => {
    const [currentSrc, setCurrentSrc] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<boolean>(false);

    useEffect(() => {
        setCurrentSrc(null)
        if (!smSrc && !src) return;

        // Start with smallest image
        setCurrentSrc(smSrc);

        // Preload the larger image
        const fullImage = new Image();
        fullImage.src = src;

        const handleLoad = () => {
            setCurrentSrc(src);
            setLoading(false);
        };

        const handleError = () => {
            setError(true);
            setLoading(false);
        };

        fullImage.addEventListener('load', handleLoad);
        fullImage.addEventListener('error', handleError);

        // Cleanup
        return () => {
            fullImage.removeEventListener('load', handleLoad);
            fullImage.removeEventListener('error', handleError);
        };
    }, [smSrc, src]);

    // useEffect(() => {
    //     setCurrentSrc(src)
    // }, [src])

    // console.log("currentSrc========", currentSrc)
    return (
        <div>
            {/* <Skeleton.Image active={true} style={{ width: "100%" }} className={`w-full aspect-square ${isLoading ? "block" : 'hidden'}`} /> */}
            {/* <div className="flex animate-pulse items-center justify-center w-full aspect-square bg-black bg-opacity-25 rounded"
                style={{
                    display: isLoading ? 'flex' : 'none'
                }}
            >
                <svg className="w-10 h-10 text-gray-200 dark:text-gray-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 18">
                    <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z" />
                </svg>
            </div> */}
            {/* <Image
                fill={fill}
                src={src}
                alt={alt}
                className={className}
                priority={priority}
                {...(fill ? {
                    sizes: "(max-width: 550px) 100vw, (max-width: 768px) 75vw, (max-width: 1080px) 50vw, 33vw"
                } : {
                    width: width,
                    height: height
                })}
                style={{
                    opacity: isLoading ? 0 : 1
                }}
                onLoad={() => setIsLoading(false)}
                quality={quality}
            /> */}
            <div className={`relative overflow-hidden`}>
                {currentSrc && (
                    <img
                        src={currentSrc}
                        alt={alt}
                        className={`${className} transition-opacity duration-300 ${loading ? 'filter blur-sm animate-pulse' : 'filter blur-0'}`}
                    />
                )}
            </div>
        </div>
    )
}

export default ImageWithLoader