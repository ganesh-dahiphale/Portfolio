import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Languages',
    skills: ['C++', 'Python', 'JavaScript', 'HTML/CSS', 'SQL']
  },
  {
    category: 'Frameworks & Libraries',
    skills: ['React', 'FastAPI', 'Node.js', 'Express', 'Flask', 'OpenCV']
  },
  {
    category: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'Docker', 'Linux', 'REST APIs']
  },
  {
    category: 'Databases & Core Concepts',
    skills: ['PostgreSQL', 'MongoDB', 'Data Structures & Algorithms', 'Object-Oriented Programming (OOP)']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-slate-900/50">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-cyan-400 font-mono text-xl md:text-2xl mr-2">03.</span> 
            Technical Arsenal
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Technologies and concepts I've worked with to build scalable and efficient solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillsData.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8"
            >
              <h3 className="text-xl font-semibold text-white mb-6 border-b border-slate-700 pb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-slate-900/80 text-cyan-100 border border-slate-700/80 hover:border-cyan-500/50 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
