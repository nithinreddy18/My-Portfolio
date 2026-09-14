"use client";

import { motion } from "framer-motion";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "LLM & Agentic AI",
      skills: ["RAG", "LangChain", "Semantic Search", "Prompt Engineering", "Multimodal Agents", "Chatbots"]
    },
    {
      title: "Machine Learning & AI",
      skills: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "Hugging Face", "NLP", "Computer Vision", "MediaPipe", "OpenCV"]
    },
    {
      title: "Backend & Data Engineering",
      skills: ["FastAPI", "REST APIs", "MySQL", "Oracle DB", "ETL Pipelines", "Pandas", "Polars", "NumPy"]
    },
    {
      title: "Languages & Frameworks",
      skills: ["Python", "Java", "C#", "SQL", "Angular", "React (Basic)"]
    },
    {
      title: "Cloud & Developer Tools",
      skills: ["Docker", "Git", "GCP", "Azure Data Factory", "Power BI", "N8N"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200, damping: 15 } }
  };

  return (
    <section id="skills" className="py-24 relative z-10 bg-transparent">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-primary"></div>
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Capabilities</span>
            <div className="w-12 h-px bg-primary"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 text-center">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1, type: "spring" }}
              whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(79,70,229,0.15)" }}
              className="glass-card p-8 rounded-2xl bg-white border border-slate-200 hover:border-primary/30 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6 font-heading">{category.title}</h3>
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {category.skills.map((skill, sIdx) => (
                  <motion.span
                    variants={itemVariants}
                    whileHover={{ scale: 1.1, backgroundColor: "var(--color-primary)", color: "white" }}
                    key={sIdx}
                    className="px-3 py-1.5 text-sm font-medium rounded-md bg-slate-100 text-slate-700 border border-slate-200 transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
