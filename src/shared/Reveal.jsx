"use client";

import React, { useEffect, useRef } from "react";
import { useAnimation, useInView, motion } from "framer-motion";

const Reveal = ({ children, delay, className }) => {
  const controller = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });
  useEffect(() => {
    if (inView) {
      controller.start("visible");
    }
  }, [inView]);

  return (
    <motion.div
      className={className}
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: 75 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.8, delay: delay }}
      initial="hidden"
      animate={controller}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
