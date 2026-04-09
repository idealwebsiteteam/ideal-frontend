"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import Link from "next/link";
import { cn } from "@/app/utils/cn";

// export const PinContainer = ({
//   children,
//   title,
//   href,
//   className,
//   containerClassName,
//   setContainerHeight
// }: {
//   children: React.ReactNode;
//   title?: string;
//   href?: string;
//   className?: string;
//   containerClassName?: string;
//   setContainerHeight?: (height: number) => void;
// }) => {
//   const [transform, setTransform] = useState(
//     "translateX(-50%) rotateX(0deg)"
//   );

//   const onMouseEnter = () => {
//     setTransform("translateX(-50%) rotateX(40deg) scale(0.8)");
//   };
//   const onMouseLeave = () => {
//     setTransform("translateX(-50%) rotateX(0deg) scale(1)");
//   };
//   const cardHeight = useRef<HTMLDivElement | null>(null);

//   useEffect(() => {
//     if (cardHeight.current && setContainerHeight) {
//       setContainerHeight(cardHeight?.current?.offsetHeight as number)
//     }
//   }, [cardHeight])
//   return (
//     <Link
//       className={cn(
//         "relative group/pin z-50  cursor-pointer h-full",
//         containerClassName
//       )}
//       onMouseEnter={onMouseEnter}
//       onMouseLeave={onMouseLeave}
//       href={href || "/"}
//     >
//       <div
//         style={{
//           perspective: "1000px",
//           transform: "rotateX(70deg) translateZ(0deg)",
//         }}
//         className="absolute left-1/2 top-0 w-full mt-4 -translate-x-1/2 h-full"
//       >
//         <div
//           style={{
//             transform: transform,
//           }}
//           ref={cardHeight}
//           className="absolute left-1/2 top-0 flex justify-start w-full items-start rounded-2xl border border-black/[0.1] group-hover/pin:border-black/[0.1] transition duration-700 overflow-hidden"
//         >
//           <div className={cn(" relative z-50 ", className)}>{children}</div>
//         </div>
//       </div>
//       <PinPerspective title={title} href={href} />
//     </Link>
//   );
// };

// export const PinPerspective = ({
//   title,
//   href,
// }: {
//   title?: string;
//   href?: string;
// }) => {
//   return (
//     <motion.div className="pointer-events-none  w-full h-full flex items-center justify-center opacity-0 group-hover/pin:opacity-100 z-[60] transition duration-500">
//       <div className=" w-full h-full -mt-7 flex-none  inset-0">
//         <div className="absolute top-0 inset-x-0  flex justify-center">
//           <a
//             href={href}
//             target={"_blank"}
//             className="relative flex space-x-2 items-center z-10 rounded-full bg-[#9c6644] py-0.5 px-4 ring-1 ring-white/10 "
//           >
//             <span className="relative z-20 text-white text-md font-bold inline-block py-0.5">
//               {title}
//             </span>

//             <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-brand-primary/0 via-brand-primary/90 to-brand-primary/0 transition-opacity duration-500 group-hover/btn:opacity-40"></span>
//           </a>
//         </div>

//         <div
//           style={{
//             perspective: "1000px",
//             transform: "rotateX(70deg) translateZ(0)",
//           }}
//           className="absolute left-1/2 top-1/2 ml-[0.09375rem] mt-4 -translate-x-1/2 -translate-y-1/2"
//         >
//           <>
//             <motion.div
//               initial={{
//                 opacity: 0,
//                 scale: 0,
//                 x: "-50%",
//                 y: "-50%",
//               }}
//               animate={{
//                 opacity: [0, 1, 0.5, 0],
//                 scale: 1,

//                 z: 0,
//               }}
//               transition={{
//                 duration: 6,
//                 repeat: Infinity,
//                 delay: 0,
//               }}
//               className="absolute left-1/2 top-1/2  h-[11.25rem] w-[11.25rem] rounded-[50%] bg-brand-primary/[0.5] shadow-[0_8px_16px_rgb(0_0_0/0.4)]"
//             ></motion.div>
//             <motion.div
//               initial={{
//                 opacity: 0,
//                 scale: 0,
//                 x: "-50%",
//                 y: "-50%",
//               }}
//               animate={{
//                 opacity: [0, 1, 0.5, 0],
//                 scale: 1,

//                 z: 0,
//               }}
//               transition={{
//                 duration: 6,
//                 repeat: Infinity,
//                 delay: 2,
//               }}
//               className="absolute left-1/2 top-1/2  h-[11.25rem] w-[11.25rem] rounded-[50%] bg-brand-primary/[0.4] shadow-[0_8px_16px_rgb(0_0_0/0.4)]"
//             ></motion.div>
//             <motion.div
//               initial={{
//                 opacity: 0,
//                 scale: 0,
//                 x: "-50%",
//                 y: "-50%",
//               }}
//               animate={{
//                 opacity: [0, 1, 0.5, 0],
//                 scale: 1,

//                 z: 0,
//               }}
//               transition={{
//                 duration: 6,
//                 repeat: Infinity,
//                 delay: 4,
//               }}
//               className="absolute left-1/2 top-1/2  h-[11.25rem] w-[11.25rem] rounded-[50%] bg-brand-primary/[0.3] shadow-[0_8px_16px_rgb(0_0_0/0.4)]"
//             ></motion.div>
//           </>
//         </div>

//         <>
//           <motion.div className="absolute right-1/2 bottom-1/2 bg-gradient-to-b from-transparent to-brand-primary translate-y-[14px] w-px h-20 group-hover/pin:h-40 blur-[2px]" />
//           <motion.div className="absolute right-1/2 bottom-1/2 bg-gradient-to-b from-transparent to-brand-primary translate-y-[14px] w-px h-20 group-hover/pin:h-40  " />
//           <motion.div className="absolute right-1/2 translate-x-[1.5px] bottom-1/2 bg-brand-primary translate-y-[14px] w-[4px] h-[4px] rounded-full z-40 blur-[3px]" />
//           <motion.div className="absolute right-1/2 translate-x-[0.5px] bottom-1/2 bg-brand-primary translate-y-[14px] w-[2px] h-[2px] rounded-full z-40 " />
//         </>
//       </div>
//     </motion.div>
//   );
// };



export const PinContainer = ({
  children,
  title,
  href,
  className,
}: any) => {
  return (
    <Link href={href} className="block border-[1.5px] border-gray-400 rounded-xl overflow-hidden">
      {children}
    </Link>
  )
}