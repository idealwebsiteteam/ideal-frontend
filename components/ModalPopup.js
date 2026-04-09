import { useRef } from "react";
import { AnimatePresence, motion, useDragControls } from "framer-motion"
import Backdrop from "./Backdrop";

const dropIn = {
  hidden: {
    y: "-100vh",
    opacity: 0,
  },
  visible: {
    y: "0",
    opacity: 1,
    transition: {
      duration: 0.1,
      // type: "spring",
      // damping: 25,
      // stiffness: 500,
    },
  },
  exit: {
    y: "100vh",
    opacity: 0,
  },
};


const ModalPopup = ({ handleClose, text }) => {

  const containerRef = useRef(null);

  const controls = useDragControls();

  function startDrag(event) {
    controls.start(event)
  }
  return (
    <Backdrop onClick={handleClose}>
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="modal_wrapper"
        variants={dropIn}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <div ref={containerRef} onPointerDown={startDrag} className="w-full h-screen overflow-hidden relative">
          <motion.div
            drag
            dragConstraints={containerRef}
            dragElastic={0}
            dragListener={false}
            dragControls={controls}
            className="w-[200vw] h-[200vh] absolute inset-0 text-white grid grid-cols-12 grid-rows-12 gap-4"
          >
            <img
              src="/images/cofeeone.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "2 / 3 / 4 / 5", zIndex: 3 }}
            />
            {/* Image 2 */}
            <img
              src="/images/cofeethree.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "3 / 7 / 5 / 9", zIndex: 2 }}
            />
            {/* Image 3 */}
            <img
              src="/images/ceo_img.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "4 / 2 / 6 / 4", zIndex: 4 }}
            />
            {/* Image 4 */}
            <img
              src="/images/feature-img.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "6 / 6 / 9 / 8", zIndex: 1 }}
            />
            {/* Image 5 */}
            <img
              src="/images/mission_img2.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "8 / 10 / 10 / 12", zIndex: 2 }}
            />
            {/* Image 6 */}
            <img
              src="/images/galimg2.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "10 / 3 / 12 / 5", zIndex: 3 }}
            />
            {/* Image 7 */}
            <img
              src="/images/mission_img2.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "2 / 10 / 4 / 12", zIndex: 1 }}
            />
            {/* Image 8 */}
            <img
              src="/images/feature-img.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "5 / 2 / 7 / 4", zIndex: 2 }}
            />
            {/* Image 9 */}
            <img
              src="/images/mission_img1.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "11 / 7 / 13 / 9", zIndex: 3 }}
            />
            {/* Image 10 */}
            <img
              src="/images/imgtwo.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "8 / 6 / 11 / 9", zIndex: 4 }}
            />
            {/* Image 11 */}
            <img
              src="/images/imgtwo.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "2 / 4 / 4 / 6", zIndex: 2 }}
            />
            {/* Image 12 */}
            <img
              src="/images/imgtwo.png"
              className="select-none pointer-events-none w-[40%]"
              style={{ gridArea: "4 / 8 / 6 / 10", zIndex: 1 }}
            />

          </motion.div>
          <div className="absolute left-2/4 top-2/4 -translate-x-2/4 -translate-y-2/4 bg-[#9C6644] text-white text-lg text-center border-none rounded-md px-8 py-3 z-30 flex items-center gap-3">
            <div className="w-2 h-2 bg-white rounded-full" />
            Drag
          </div>
        </div>
        <button onClick={handleClose} className="absolute top-8 right-8 text-lg bg-[#e7cfb3] px-8 py-3 z-30 text-[#9C6644]">Close</button>
      </motion.div>
    </Backdrop>
  );
};


export default ModalPopup;