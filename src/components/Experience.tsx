import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE } from '../constants';

const Experience = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Experience</h2>
          <p className="text-white/50">My professional journey through the design world.</p>
        </div>

        <div className="space-y-12">
          {EXPERIENCE.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l border-white/10 group"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-white/20 rounded-full group-hover:bg-primary group-hover:neon-glow transition-all"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{item.role}</h3>
                  <div className="text-white/50 font-medium">{item.company}</div>
                </div>
                <div className="px-3 py-1 bg-white/5 rounded-full text-xs font-bold text-primary border border-primary/20">
                  {item.period}
                </div>
              </div>

              <p className="text-white/60 mb-6 leading-relaxed">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-white/30 bg-white/5 px-2 py-1 rounded">
                    {tag}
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

export default Experience;
