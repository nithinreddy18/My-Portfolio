"use client";

import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full border-t border-black/5 bg-slate-50/80 backdrop-blur-md py-12 mt-24">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start gap-2"
        >
          <a href="#" className="text-2xl font-heading font-bold tracking-tighter text-slate-900">
            Nithin Reddy Malluri<span className="text-primary">.</span>
          </a>
          <p className="text-slate-500 text-sm">
            AI Developer & Software Engineer based in Darmstadt, Germany.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex gap-4"
        >
          <a
            href="https://github.com/nithinreddy18"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 hover:text-primary transition-all duration-300 text-slate-600 shadow-sm border border-slate-200"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/nithin-reddy-malluri-54198b272/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 hover:text-primary transition-all duration-300 text-slate-600 shadow-sm border border-slate-200"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="mailto:nithinreddy.malluri@gmail.com"
            className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 hover:text-primary transition-all duration-300 text-slate-600 shadow-sm border border-slate-200"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="container mx-auto px-6 md:px-12 mt-12 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400"
      >
        <p>&copy; {currentYear} Nithin Reddy Malluri. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed and built with Next.js & Tailwind CSS.</p>
      </motion.div>
    </footer>
  );
}
