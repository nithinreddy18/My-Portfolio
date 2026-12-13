"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      role: "AI Developer / Hiwi",
      company: "Goethe University (CVAI Lab), Frankfurt, Germany",
      period: "Nov 2026 – Present",
      highlights: [
        "Architected core Python and PyTorch modules for Net2Brain to map deep neural network representations to brain activity, reducing setup overhead by 20%.",
        "Integrated 3 vision and AI models into automated feature-extraction and benchmarking pipelines.",
        "Partnered with neuroscience researchers to enforce modular engineering and testing standards, boosting reproducibility."
      ]
    },
    {
      role: "Software Engineer / AI Engineer Intern",
      company: "Siemens",
      period: "Past",
      description: "Developed C# Modules and Architected RAG Pipelines and transformer-based models to automate internal knowledge retrieval, improving information access speed by 31% for engineering teams."
    },
    {
      role: "Data Engineer Intern",
      company: "Increff",
      period: "Past",
      description: "Designed and optimized ETL pipelines using Python and SQL for large-scale business datasets."
    }
  ];

  const education = [
    {
      degree: "Master's degree, Artificial Intelligence",
      institution: "Technische Universität Darmstadt",
      period: "2025 – 2027",
      grade: ""
    },
    {
      degree: "Bachelor's degree, Artificial Intelligence",
      institution: "REVA University",
      period: "2021 – 2025",
      grade: "Grade: 9"
    }
  ];

  return (
    <section id="experience" className="py-24 relative z-10 bg-transparent">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">

          {/* Experience Column */}
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-10"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Briefcase size={24} />
              </div>
              <h2 className="text-3xl font-heading font-bold text-slate-900">Experience</h2>
            </motion.div>

            <div className="relative border-l-2 border-slate-200 ml-6 pl-8 flex flex-col gap-10">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.2, type: "spring" }}
                  className="relative group"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-white border-4 border-slate-300 group-hover:border-primary transition-colors duration-300"></div>

                  <div className="flex flex-col gap-2 p-5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all duration-300">
                    <span className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
                      <Calendar size={14} /> {exp.period}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                    <h4 className="text-lg font-bold text-slate-600">{exp.company}</h4>
                    {exp.description && (
                      <p className="text-slate-500 mt-2 text-sm leading-relaxed font-medium">{exp.description}</p>
                    )}
                    {exp.highlights && (
                      <ul className="mt-2 space-y-2 text-slate-500 text-sm leading-relaxed font-medium">
                        {exp.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-10"
            >
              <div className="p-3 rounded-xl bg-accent/10 text-accent">
                <GraduationCap size={24} />
              </div>
              <h2 className="text-3xl font-heading font-bold text-slate-900">Education</h2>
            </motion.div>

            <div className="relative border-l-2 border-slate-200 ml-6 pl-8 flex flex-col gap-10">
              {education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.2, type: "spring" }}
                  className="relative group"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-white border-4 border-slate-300 group-hover:border-accent transition-colors duration-300"></div>

                  <div className="flex flex-col gap-2 p-5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all duration-300">
                    <span className="flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-wider">
                      <Calendar size={14} /> {edu.period}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                    <h4 className="text-lg font-bold text-slate-600">{edu.institution}</h4>
                    {edu.grade && (
                      <span className="inline-block mt-2 px-3 py-1 bg-slate-200 border border-slate-300 rounded-md text-sm font-bold text-slate-700 w-fit">
                        {edu.grade}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
