"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import emailjs from '@emailjs/browser';

export default function ContactSection() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'success', 'error'

  const contactMethods = [
    {
      title: "Email",
      value: "nithinreddy.malluri@gmail.com",
      icon: <Mail size={24} />,
      link: "mailto:nithinreddy.malluri@gmail.com",
      color: "hover:border-rose-500 hover:text-rose-500 hover:bg-rose-50"
    },
    {
      title: "LinkedIn",
      value: "Connect with me",
      icon: <FaLinkedin size={24} />,
      link: "https://www.linkedin.com/in/nithin-reddy-malluri-54198b272/",
      color: "hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50"
    },
    {
      title: "GitHub",
      value: "github.com/nithinreddy18",
      icon: <FaGithub size={24} />,
      link: "https://github.com/nithinreddy18",
      color: "hover:border-slate-800 hover:text-slate-900 hover:bg-slate-100"
    }
  ];

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_2qn224l";
    const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_y1c7uep";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "zd-HdxuWv24ExzcRh";

    emailjs.sendForm(serviceID, templateID, formRef.current, publicKey)
      .then((result) => {
          setSubmitStatus('success');
          setIsSubmitting(false);
          e.target.reset();
      }, (error) => {
          console.error(error.text);
          setSubmitStatus('error');
          setIsSubmitting(false);
      });
  };

  const formVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const inputVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section id="contact" className="py-24 relative z-10 overflow-hidden bg-transparent">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-12 h-px bg-primary"></div>
            <span className="text-primary font-bold tracking-wider uppercase text-sm flex items-center gap-2">
              <MessageSquare size={16} /> Get In Touch
            </span>
            <div className="w-12 h-px bg-primary"></div>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-heading font-bold text-slate-900 mb-8"
          >
            Let's build something <span className="text-gradient">incredible.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto mb-16 leading-relaxed font-medium"
          >
            I'm currently seeking a working student position in AI/ML engineering or applied research in Germany. I am open to relocation and eager to contribute to innovative teams.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Contact Methods */}
          <div className="w-full lg:w-1/3 flex flex-col gap-4">
            {contactMethods.map((method, idx) => (
              <motion.a
                key={idx}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + (idx * 0.1), type: "spring" }}
                whileHover={{ scale: 1.02 }}
                className={`group flex items-center p-6 rounded-2xl bg-white border border-slate-200 shadow-sm text-slate-600 ${method.color} transition-all duration-300`}
              >
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  {method.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">{method.title}</h3>
                  <p className="text-sm font-medium opacity-80">{method.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* EmailJS Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, type: "spring" }}
            className="w-full lg:w-2/3 bg-white shadow-xl shadow-slate-200/50 rounded-3xl p-8 md:p-10 border border-slate-100"
          >
            <h3 className="text-2xl font-bold font-heading text-slate-900 mb-8">Send a Message</h3>
            
            <motion.form 
              variants={formVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              ref={formRef} 
              onSubmit={sendEmail} 
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <motion.div variants={inputVariants} className="flex-1 flex flex-col gap-2">
                  <label htmlFor="user_name" className="text-sm font-bold text-slate-700">Your Name</label>
                  <input 
                    type="text" 
                    name="user_name" 
                    id="user_name"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                    placeholder="John Doe"
                  />
                </motion.div>
                <motion.div variants={inputVariants} className="flex-1 flex flex-col gap-2">
                  <label htmlFor="user_email" className="text-sm font-bold text-slate-700">Your Email</label>
                  <input 
                    type="email" 
                    name="user_email" 
                    id="user_email"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                    placeholder="john@example.com"
                  />
                </motion.div>
              </div>
              
              <motion.div variants={inputVariants} className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-bold text-slate-700">Message</label>
                <textarea 
                  name="message" 
                  id="message"
                  required
                  rows="5"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none shadow-sm"
                  placeholder="How can we work together?"
                ></textarea>
              </motion.div>

              <motion.div variants={inputVariants} className="flex items-center justify-between mt-4">
                <div>
                  {submitStatus === 'success' && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-emerald-600 text-sm font-bold">
                      <CheckCircle2 size={16} /> Message sent successfully!
                    </motion.span>
                  )}
                  {submitStatus === 'error' && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-rose-600 text-sm font-bold">
                      <AlertCircle size={16} /> Failed to send. Please use direct email.
                    </motion.span>
                  )}
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit" 
                  disabled={isSubmitting}
                  className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send size={18} className={isSubmitting ? "animate-pulse" : ""} />
                </motion.button>
              </motion.div>
            </motion.form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
