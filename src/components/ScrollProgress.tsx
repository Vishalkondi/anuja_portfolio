"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => setShow(v > 0.15));

  return (
    <>
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-em" aria-hidden="true" />
      <AnimatePresence>
        {show && (
          <motion.a href="#top" aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.5, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }}
            className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-em text-white shadow-lg">
            <ArrowUp size={20} />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
