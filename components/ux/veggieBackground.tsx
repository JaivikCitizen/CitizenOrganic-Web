"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export default function VeggieBackground() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [0.3, 0.1, 0]);
  const x = useTransform(scrollYProgress, [0, 1], [-100, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [100, 300]);

  return (
    <div ref={ref} className="absolute inset-0 -z-10 overflow-hidden">
      <motion.img
        animate={{ opacity: 0.3, x: 0, y: 0 }}
        alt="Veggie Background"
        className="absolute bottom-0 left-0 w-[300px] md:w-[400px] pointer-events-none"
        src="/brocli.jpg"
        initial={{ opacity: 0, x: -200, y: 300 }}
        style={{ x, y, opacity }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
    </div>
  );
}
