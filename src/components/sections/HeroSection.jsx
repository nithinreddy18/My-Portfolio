"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center"
      >
        
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white/80 shadow-sm backdrop-blur-md mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5 uppercase tracking-wide">
            <MapPin size={14} className="text-primary" /> Darmstadt, Germany &bull; Open to Relocation
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tight text-slate-900 mb-6 leading-tight"
        >
          Hi, I'm Nithin <br className="hidden md:block" />
          <span className="text-gradient">AI & Software Engineer.</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="max-w-2xl text-lg md:text-xl text-slate-500 mb-10 leading-relaxed font-medium"
        >
          I build production-grade AI systems, agentic workflows, and robust software architectures. Seeking a working student role to push the boundaries of Applied AI.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="group flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-hover shadow-lg shadow-primary/30 transition-colors duration-300"
          >
            Explore My Work
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/Nithin_reddy_Malluri-Resume-Software_engineer.pdf"
            download="Nithin_reddy_Malluri-Resume-Software_engineer.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 bg-white px-8 py-4 rounded-full font-semibold text-slate-700 hover:text-slate-900 shadow-md border border-slate-200 hover:border-slate-300 transition-colors duration-300"
          >
            Download CV
            <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
          </motion.a>
        </motion.div>
        
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-primary to-transparent"
        ></motion.div>
      </motion.div>
    </section>
  );
}
