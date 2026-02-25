import React from 'react';
import { motion } from 'motion/react';
import { Download, CheckCircle2 } from 'lucide-react';

const About = () => {
  const skills = ['Figma', 'React', 'Tailwind', 'Motion', 'Node.js', 'TypeScript', 'Webflow', 'Adobe CC'];
  
  const bullets = [
    'Over 4 years of professional design experience.',
    'Focused on user-centric design and business goals.',
    'Expertise in creating scalable design systems.',
    'Passionate about clean code and performance.'
  ];

  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-white/10 p-2 bg-white/5">
              <img 
                src="https://picsum.photos/seed/designer/800/1000" 
                alt="About Me" 
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-primary/30 rounded-3xl -z-10"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 blur-3xl rounded-full -z-10"></div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 inline-block">About Me</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Crafting digital experiences with purpose and passion.
            </h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              I'm a multi-disciplinary designer and developer based in San Francisco. I specialize in building high-quality digital products that bridge the gap between aesthetics and functionality.
            </p>

            <div className="space-y-4 mb-10">
              {bullets.map((bullet, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary mt-1 shrink-0" size={20} />
                  <span className="text-white/80">{bullet}</span>
                </div>
              ))}
            </div>

            <div className="mb-10">
              <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">Core Skills</h4>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium hover:border-primary/50 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold hover:bg-primary hover:text-white hover:border-primary transition-all group"
            >
              Download Resume <Download size={20} className="group-hover:translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
