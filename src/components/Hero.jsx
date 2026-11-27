import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import profilePhoto from '../assets/ganesh photo.jpg';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 md:px-12 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] -z-10" />

      <div className="max-w-6xl w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
        
        {/* Text Content */}
        <div className="flex-1 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-cyan-400 font-mono text-sm md:text-base mb-4 block">Hi, my name is</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight"
          >
            Ganesh Dahiphale.
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-400 mb-6 tracking-tight"
          >
            DevOps & Cloud Engineer.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed"
          >
            Aspiring DevOps and Cloud Engineer with a strong foundation in Python, Git, and modern web development workflows. 
            Experienced in architecting full-stack systems, building AI/ML inference pipelines, and engineering RESTful backend architectures with FastAPI and Flask.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#projects"
              className="group flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-8 py-4 rounded-lg transition-all duration-300"
            >
              View Projects
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 bg-transparent hover:bg-slate-800 text-white border border-slate-700 hover:border-slate-500 font-semibold px-8 py-4 rounded-lg transition-all duration-300"
            >
              <Mail size={20} />
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
          className="relative group"
        >
          {/* Decorative frame */}
          <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-full blur opacity-30 group-hover:opacity-70 transition duration-500"></div>
          
          {/* Image container */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-slate-700 overflow-hidden bg-slate-900">
            <img 
              src={profilePhoto} 
              alt="Ganesh Dahiphale" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
