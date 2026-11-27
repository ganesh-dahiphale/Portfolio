import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Database, Code2 } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-slate-900/50">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-4 mb-2">
            <span className="text-cyan-400 font-mono text-xl md:text-2xl">01.</span> About Me
            <div className="h-[1px] bg-slate-700 flex-grow max-w-xs ml-4"></div>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 space-y-6 text-lg leading-relaxed"
          >
            <p>
              Hello! I'm Ganesh, an aspiring <span className="text-cyan-400 font-medium">DevOps and Cloud Engineer</span> pursuing a B.Tech in Computer Engineering at Vidyalankar Institute of Technology (VIT), Mumbai (2023–2027, CGPA: 8.3 till 5th sem), with a strong foundation in Python, Git, and modern web development workflows.
            </p>
            <p>
              I am experienced in architecting full-stack systems, building AI/ML inference pipelines, and engineering RESTful backend architectures with FastAPI and Flask. My focus is on automation, CI/CD, cloud infrastructure, containerization, and scalable deployment.
            </p>
            <p>
              Previously, I worked as a Web Development Intern at Autonova AI LLP (May 2026 – July 2026), contributing to the AI Creatives Portfolio and primary web platform with React, JavaScript, and HTML/CSS. I have also completed certifications in CDAC Cloud Computing, Mathematical Foundations of CS (CIS 1600), and TCSiON Career Edge.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid gap-6"
          >
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex gap-4">
              <div className="mt-1 bg-cyan-500/10 p-3 rounded-lg text-cyan-400 h-fit">
                <BrainCircuit size={24} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl mb-2">AI/ML Inference Pipelines</h3>
                <p className="text-slate-400 text-sm">Building reproducible ML workflows, video preprocessing pipelines, and NLP-driven intelligence engines.</p>
              </div>
            </div>
            
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex gap-4">
              <div className="mt-1 bg-blue-500/10 p-3 rounded-lg text-blue-400 h-fit">
                <Database size={24} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl mb-2">Cloud, DevOps & Databases</h3>
                <p className="text-slate-400 text-sm">Focused on automation, CI/CD, Docker containerization, Linux, and persistence with PostgreSQL and MongoDB.</p>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex gap-4">
              <div className="mt-1 bg-purple-500/10 p-3 rounded-lg text-purple-400 h-fit">
                <Code2 size={24} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl mb-2">Full-Stack & REST APIs</h3>
                <p className="text-slate-400 text-sm">Architecting responsive React interfaces and high-throughput asynchronous RESTful backends with FastAPI and Flask.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
