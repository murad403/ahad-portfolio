import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { ArrowUpRight, X, ExternalLink, Github } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'UI/UX', 'Web', 'Branding'];
  const filteredProjects = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="work" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 inline-block">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold">Selected Works</h2>
          </div>

          <div className="flex gap-2 bg-white/5 p-1 rounded-full border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  filter === cat ? 'bg-primary text-white shadow-lg neon-glow' : 'text-white/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D14] via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white shadow-2xl scale-50 group-hover:scale-100 transition-transform duration-500">
                      <ArrowUpRight size={32} />
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">{project.category}</div>
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            ></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-6xl bg-[#0A111A] border border-white/10 rounded-[40px] overflow-hidden shadow-2xl z-10"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-3 bg-white/5 hover:bg-white/10 rounded-full text-white z-20 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 h-full max-h-[90vh] overflow-y-auto">
                {/* Left: Image */}
                <div className="p-4 lg:p-8">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover rounded-[32px]"
                  />
                </div>

                {/* Right: Content */}
                <div className="p-8 lg:p-12 flex flex-col">
                  <div className="mb-8">
                    <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 inline-block">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">{selectedProject.title}</h2>
                    <p className="text-lg text-white/70 leading-relaxed mb-8">
                      {selectedProject.description}
                    </p>

                    <div className="mb-8">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.stack.map((tech) => (
                          <span key={tech} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-4">
                    <a
                      href={selectedProject.liveUrl}
                      className="flex-1 min-w-[160px] px-8 py-4 bg-primary text-white rounded-full font-bold flex items-center justify-center gap-2 hover:neon-glow transition-all"
                    >
                      Live Preview <ExternalLink size={20} />
                    </a>
                    <a
                      href={selectedProject.caseStudyUrl}
                      className="flex-1 min-w-[160px] px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white/5 transition-all"
                    >
                      Case Study <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
