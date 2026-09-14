"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import { projectsData } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative z-10 bg-transparent">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-accent"></div>
            <span className="text-accent font-bold tracking-wider uppercase text-sm">Selected Works</span>
            <div className="w-12 h-px bg-accent"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 text-center">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", bounce: 0.3 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-accent/30 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transform"
                />
                
                {/* Tech Tags */}
                <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 3).map((tech, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-bold bg-white/90 backdrop-blur-md text-slate-800 rounded-full border border-slate-200 shadow-sm">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="px-3 py-1 text-xs font-bold bg-white/90 backdrop-blur-md text-slate-800 rounded-full border border-slate-200 shadow-sm">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8 pt-6 relative z-20 flex flex-col grow justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold font-heading text-slate-900 mb-3 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 font-medium">
                    {project.shortDescription}
                  </p>
                </div>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaGithub size={18} />
                    <span>Source Code</span>
                  </a>
                  
                  <Link
                    href={`/projects/${project.id}`}
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 border border-slate-200 text-slate-700 group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300 shadow-sm"
                  >
                    <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
