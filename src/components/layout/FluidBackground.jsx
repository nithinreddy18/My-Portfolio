"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function FluidBackground() {
  const bgRef = useRef(null);
  const { scrollY } = useScroll();
  
  // Use Framer Motion's springs for ultra-smooth, hardware-accelerated movement instead of raw CSS background-position
  const y1 = useSpring(useTransform(scrollY, [0, 5000], [0, 800]), { stiffness: 50, damping: 20 });
  const y2 = useSpring(useTransform(scrollY, [0, 5000], [0, -500]), { stiffness: 50, damping: 20 });
  const y3 = useSpring(useTransform(scrollY, [0, 5000], [0, 600]), { stiffness: 50, damping: 20 });
  const y4 = useSpring(useTransform(scrollY, [0, 5000], [0, -400]), { stiffness: 50, damping: 20 });

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-slate-50 pointer-events-none">
      {/* 
        Heavy blur layer that creates the fluid mesh. 
        Using discrete animated divs with Framer Motion transforms is much more performant
        than recalculating CSS background-positions on scroll.
      */}
      <div className="absolute inset-[-50%] w-[200%] h-[200%] filter blur-[100px] opacity-70">
        
        {/* Blob 1 - Indigo */}
        <motion.div 
          style={{ y: y1 }}
          animate={{ 
            x: [0, 50, -30, 0], 
            scale: [1, 1.1, 0.9, 1] 
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-indigo-200/80 mix-blend-multiply"
        />

        {/* Blob 2 - Violet */}
        <motion.div 
          style={{ y: y2 }}
          animate={{ 
            x: [0, -40, 50, 0], 
            scale: [1, 0.9, 1.1, 1] 
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[30%] right-[20%] w-[50vw] h-[50vw] rounded-full bg-violet-200/80 mix-blend-multiply"
        />

        {/* Blob 3 - Blue */}
        <motion.div 
          style={{ y: y3 }}
          animate={{ 
            x: [0, 60, -20, 0], 
            scale: [1, 1.05, 0.95, 1] 
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[20%] left-[30%] w-[45vw] h-[45vw] rounded-full bg-blue-200/80 mix-blend-multiply"
        />

        {/* Blob 4 - Orange/Peach */}
        <motion.div 
          style={{ y: y4 }}
          animate={{ 
            x: [0, -30, 40, 0], 
            scale: [1, 1.15, 0.85, 1] 
          }}
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-[30%] right-[30%] w-[35vw] h-[35vw] rounded-full bg-orange-100/70 mix-blend-multiply"
        />

      </div>
    </div>
  );
}
