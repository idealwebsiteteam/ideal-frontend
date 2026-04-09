'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TextAnimate } from '@/components/animatedComp/textAnimations';

const OurBrands = () => {
  // Fixed: logos were not showing because the array was empty.
  // Added your 14 logo URLs below. (You can add 5 more later.)
  const logos = [
    'https://img.idealcoffeemachines.com/uploads/our_client_img/image.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/Taj_Hotels_logo_svg.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/image-1.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/image-2.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/1-1.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/image-3.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/1-2.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/image_36.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/montley-brew-logo2_(1).png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/1-4.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/casa-playa-logo-2.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/1-6.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/1-7.png',
    'https://img.idealcoffeemachines.com/uploads/our_client_img/1-8.png',
    'https://res.cloudinary.com/dol9rupin/image/upload/v1766145435/2_jpsk43.png',
    'https://res.cloudinary.com/dol9rupin/image/upload/v1766145435/1_z6dhzt.png',
    'https://res.cloudinary.com/dol9rupin/image/upload/v1766145435/3_qvaqsx.png',
    'https://res.cloudinary.com/dol9rupin/image/upload/v1766146479/Untitled_design_ffriez.png',
  ];

  // Requirement: first row = 7 logos, second row = 7 logos
  const row1 = logos.slice(0, 9);
  const row2 = logos.slice(9, 18);

  // Seamless infinite loop (render 3 copies, animate exactly 1/3 width)
  const loopRow1 = [...row1, ...row1, ...row1];
  const loopRow2 = [...row2, ...row2, ...row2];

  return (
    <div className="container lg:px-20 mb-8 sm:mb-16 lg:mb-24">
      <TextAnimate
        once={true}
        animation="blurInUp"
        by="character"
        as="h2"
        className="main-heading mid text-center mb-6 sm:mb-10 lg:mb-14"
      >
        Our Clients
      </TextAnimate>

      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="space-y-4 sm:space-y-6"
      >
        {/* Row 1: Left -> Right */}
        <div className="ob-marquee">
          <div className="ob-marquee__track ob-marquee__track--ltr">
            {loopRow1.map((src, idx) => (
              <div className="ob-marquee__item" key={`r1-${idx}`}>
                <img
                  src={src}
                  alt={`Client logo ${idx + 1}`}
                  className="ob-marquee__img"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    // helps debug if any image fails to load
                    // (does not change any other file)
                    // eslint-disable-next-line no-console
                    console.warn('Logo failed to load:', src);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Right -> Left */}
        <div className="ob-marquee">
          <div className="ob-marquee__track ob-marquee__track--rtl">
            {loopRow2.map((src, idx) => (
              <div className="ob-marquee__item" key={`r2-${idx}`}>
                <img
                  src={src}
                  alt={`Client logo ${idx + 1}`}
                  className="ob-marquee__img"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    // eslint-disable-next-line no-console
                    console.warn('Logo failed to load:', src);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Local CSS only (no other files need changes) */}
        <style jsx>{`
          .ob-marquee {
            position: relative;
            overflow: hidden;
            width: 100%;
          }

          /* Optional edge fade (assumes white background). Remove if your section bg isn't white. */
          .ob-marquee::before,
          .ob-marquee::after {
            content: '';
            position: absolute;
            top: 0;
            width: 56px;
            height: 100%;
            z-index: 2;
            pointer-events: none;
          }
          .ob-marquee::before {
            left: 0;
            background: linear-gradient(
              to right,
              rgba(255, 255, 255, 1),
              rgba(255, 255, 255, 0)
            );
          }
          .ob-marquee::after {
            right: 0;
            background: linear-gradient(
              to left,
              rgba(255, 255, 255, 1),
              rgba(255, 255, 255, 0)
            );
          }

          .ob-marquee__track {
            display: flex;
            align-items: center;
            gap: 28px;
            width: max-content;
            will-change: transform;
            animation-timing-function: linear;
            animation-iteration-count: infinite;
          }

          .ob-marquee__item {
            flex: 0 0 auto;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 6px 0;
          }

          .ob-marquee__img {
            height: 120px!important;
            width: auto;
            max-width: 320px;
            object-fit: contain;
          }

          @media (min-width: 768px) {
            .ob-marquee__img {
              height: 84px;
              max-width: 260px;
            }
          }

          /* Infinite animations (3x duplication + move exactly -33.333%) */
          .ob-marquee__track--rtl {
            animation: obScrollRTL 26s linear infinite;
          }
          .ob-marquee__track--ltr {
            animation: obScrollLTR 26s linear infinite;
          }

          @keyframes obScrollRTL {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-33.333%);
            }
          }

          @keyframes obScrollLTR {
            from {
              transform: translateX(-33.333%);
            }
            to {
              transform: translateX(0);
            }
          }

          /* Pause on hover */
          .ob-marquee:hover .ob-marquee__track {
            animation-play-state: paused;
          }

          /* Reduced motion */
          @media (prefers-reduced-motion: reduce) {
            .ob-marquee__track--rtl,
            .ob-marquee__track--ltr {
              animation: none;
              transform: none;
            }
          }
        `}</style>
      </motion.div>
    </div>
  );
};

export default OurBrands;
