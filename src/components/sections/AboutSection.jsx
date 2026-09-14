"use client";

import { motion } from "framer-motion";
import { Terminal, Database, Brain, Code2 } from "lucide-react";

export default function AboutSection() {
  const cards = [
    {
      title: "AI & Machine Learning",
      description: "M.Sc. student at TU Darmstadt specializing in Deep Learning and Agentic Workflows.",
      icon: <Brain className="text-primary" size={24} />
    },
    {
      title: "Enterprise Experience",
      description: "Software engineering background at Siemens and Increff optimizing large-scale pipelines.",
      icon: <Database className="text-accent" size={24} />
    },
    {
      title: "End-to-End Development",
      description: "Building production-grade systems with PyTorch, FastAPI, Docker, and LangChain.",
      icon: <Terminal className="text-emerald-500" size={24} />
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="w-full md:w-1/2 flex flex-col gap-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px bg-primary"></div>
              <span className="text-primary font-bold tracking-wider uppercase text-sm">About Me</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 leading-tight">
              Bridging the gap between <span className="text-gradient">research</span> and <span className="text-gradient">production</span>.
            </h2>
            
            <div className="text-slate-600 text-lg leading-relaxed flex flex-col gap-4 font-medium">
              <p>
                I am an M.Sc. student in Artificial Intelligence and Machine Learning at TU Darmstadt, with solid industry experience in Large Language Models, Agentic Workflows, and Data Engineering.
              </p>
              <p>
                My background includes enterprise software development at <strong className="text-slate-900">Siemens</strong> and <strong className="text-slate-900">Increff</strong>, where I optimized large-scale data pipelines and deployed production-grade RAG systems. I've built multiple end-to-end ML/LLM projects using PyTorch, LangChain, FastAPI, Docker, SQL, and robust vector databases.
              </p>
              <motion.p 
                whileHover={{ scale: 1.02 }}
                className="text-slate-800 font-bold p-5 bg-primary/5 rounded-xl border-l-4 border-l-primary mt-2"
              >
                Currently seeking a working student role in AI/ML engineering or applied research in Germany to continue building impactful AI solutions.
              </motion.p>
            </div>
          </motion.div>

          {/* Feature Cards Grid */}
          <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-4 mt-0 sm:mt-12">
              {cards.slice(0, 2).map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.2, type: "spring" }}
                  whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
                  className="glass-card p-6 rounded-2xl bg-white transition-all duration-300 border border-slate-100"
                >
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-4 border border-slate-100 shadow-sm">
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{card.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">{card.description}</p>
                </motion.div>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
                whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
                className="glass-card p-6 rounded-2xl bg-white transition-all duration-300 border border-slate-100"
              >
                <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-4 border border-slate-100 shadow-sm">
                  {cards[2].icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{cards[2].title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{cards[2].description}</p>
              </motion.div>
              
              {/* Decorative block */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="hidden sm:flex h-48 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10 items-center justify-center relative overflow-hidden shadow-inner"
              >
                <Code2 size={64} className="text-primary/20" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
              </motion.div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
