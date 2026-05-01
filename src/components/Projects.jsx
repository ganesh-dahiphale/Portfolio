import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.1 5.1 0 0 0 19 4.34a5.2 5.2 0 0 0-.5-3.32s-1.3-.4-4.2 1.55a14.6 14.6 0 0 0-8 0c-2.9-1.95-4.2-1.55-4.2-1.55a5.2 5.2 0 0 0-.5 3.32A5.1 5.1 0 0 0 4 7.8c0 5.76 3.35 6.78 6.5 7.17a4.8 4.8 0 0 0-1 3.03V22"></path>
    <path d="M9 20c-5 1.5-5-2.5-7-3"></path>
  </svg>
);

const projects = [
  {
    title: 'Deepfake Detection System',
    description: 'An ongoing machine learning project to detect manipulated videos. The system performs frame extraction and face-based analysis, with a strong focus on building efficient preprocessing pipelines and optimizing performance.',
    tech: ['Python', 'Machine Learning', 'Computer Vision'],
    github: 'https://github.com/ganesh-dahiphale',
    featured: true,
  },
  {
    title: 'Mood Tunes – AI Playlist Generator',
    description: 'A web application that detects user mood and suggests music accordingly. Utilizes an API-style architecture to interface with frontend clients and intelligently curate playlists.',
    tech: ['Python', 'Flask', 'PyMongo', 'REST API'],
    github: 'https://github.com/ganesh-dahiphale',
    featured: true,
  },
  {
    title: 'Distributed System Implementation',
    description: 'Built a distributed system prototype demonstrating inter-node communication. Implemented message passing and synchronization, focusing heavily on scalability, coordination, and fault tolerance across the network.',
    tech: ['C++', 'Networking', 'Distributed Architecture'],
    github: 'https://github.com/ganesh-dahiphale',
    featured: true,
  }
];

const ProjectCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-8 hover:bg-slate-800/80 hover:border-cyan-500/30 transition-all duration-300 group flex flex-col h-full"
  >
    <div className="flex justify-between items-center mb-6">
      <div className="text-cyan-400 font-mono text-sm">Featured Project</div>
      <div className="flex gap-4">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
            <GithubIcon size={22} />
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
            <ExternalLink size={22} />
          </a>
        )}
      </div>
    </div>
    
    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
    
    <div className="text-slate-300 mb-8 leading-relaxed flex-grow">
      {project.description}
    </div>
    
    <ul className="flex flex-wrap gap-3 mt-auto">
      {project.tech.map((tech, i) => (
        <li key={i} className="text-slate-400 font-mono text-sm bg-slate-900/50 px-3 py-1 rounded-md">
          {tech}
        </li>
      ))}
    </ul>
  </motion.div>
);

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-12">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-4 mb-2">
            <span className="text-cyan-400 font-mono text-xl md:text-2xl">02.</span> Some Things I've Built
            <div className="h-[1px] bg-slate-700 flex-grow max-w-xs ml-4"></div>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
