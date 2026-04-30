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
              Hello! I'm Ganesh, a Computer Engineering student (2023–2027) with a deep passion for solving real-world engineering problems through code. My journey started with a curiosity for data and algorithms, which naturally led me to the world of <span className="text-cyan-400 font-medium">Artificial Intelligence and Machine Learning</span>.
            </p>
            <p>
              I am highly interested in building intelligent systems, training deep learning models, and optimizing data pipelines. I enjoy the challenge of taking complex datasets and turning them into scalable AI solutions. Currently, my focus is on deepfake detection and exploring advanced computer vision techniques.
            </p>
            <p>
              I'm a quick learner with a hands-on approach. When I'm not studying or training models, you'll likely find me participating in hackathons, tinkering with new ML frameworks, or reading up on the latest AI research.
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
                <h3 className="text-white font-semibold text-xl mb-2">Machine Learning</h3>
                <p className="text-slate-400 text-sm">Passionate about building predictive models, deep learning architectures, and intelligent algorithms.</p>
              </div>
            </div>
            
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex gap-4">
              <div className="mt-1 bg-blue-500/10 p-3 rounded-lg text-blue-400 h-fit">
                <Database size={24} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl mb-2">Data Engineering</h3>
                <p className="text-slate-400 text-sm">Strong foundation in processing large datasets and building robust data pipelines.</p>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex gap-4">
              <div className="mt-1 bg-purple-500/10 p-3 rounded-lg text-purple-400 h-fit">
                <Code2 size={24} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xl mb-2">Software Engineering</h3>
                <p className="text-slate-400 text-sm">Proficient in Python, C++, and integrating AI models into end-to-end web applications.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
