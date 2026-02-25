import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 grid-bg opacity-20"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/5 blur-[100px] rounded-full translate-y-1/3 -translate-x-1/4"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-6">
            HELLO, I’M ALEX
          </span>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
            I design <span className="text-primary">high-converting</span> websites
          </h1>
          
          <div className="h-8 mb-8 overflow-hidden">
            <motion.div
              animate={{ y: [0, -32, -64, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col gap-2"
            >
              <span className="text-xl md:text-2xl text-white/60 font-medium">UI/UX Designer</span>
              <span className="text-xl md:text-2xl text-white/60 font-medium">Web Designer</span>
              <span className="text-xl md:text-2xl text-white/60 font-medium">Brand Designer</span>
            </motion.div>
          </div>

          <p className="text-lg text-white/70 max-w-lg mb-10 leading-relaxed">
            Helping startups and established brands build digital products that people love and use every day.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="#work"
              className="px-8 py-4 bg-primary text-white rounded-full font-bold flex items-center gap-2 hover:neon-glow transition-all"
            >
              View Work <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-bold hover:bg-white/5 transition-all"
            >
              Book a Call
            </a>
          </div>

          <div className="flex items-center gap-12">
            <div>
              <div className="text-3xl font-bold mb-1">80+</div>
              <div className="text-sm text-white/50 uppercase tracking-wider font-medium">Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">4+</div>
              <div className="text-sm text-white/50 uppercase tracking-wider font-medium">Years</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1 flex items-center gap-1">
                5.0 <Star size={20} className="fill-primary text-primary" />
              </div>
              <div className="text-sm text-white/50 uppercase tracking-wider font-medium">Rating</div>
            </div>
          </div>
        </motion.div>

        {/* Right Stacked Cards */}
        <div className="relative h-[500px] hidden lg:block">
          {/* Card 1: Featured Project */}
          <motion.div
            initial={{ opacity: 0, rotate: 0, x: 50 }}
            animate={{ opacity: 1, rotate: -6, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="absolute top-0 right-0 w-[380px] glass-card p-4 z-30 shadow-2xl"
          >
            <div className="relative rounded-xl overflow-hidden mb-4 aspect-video">
              <img src="https://picsum.photos/seed/hero1/400/250" alt="Project" className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 px-2 py-1 bg-black/50 backdrop-blur-md rounded text-[10px] font-bold uppercase">Featured</div>
            </div>
            <h3 className="font-bold mb-1">Nexus Dashboard</h3>
            <div className="flex gap-2">
              <span className="text-[10px] text-white/50 uppercase font-bold">UI/UX</span>
              <span className="text-[10px] text-white/50 uppercase font-bold">SaaS</span>
            </div>
          </motion.div>

          {/* Card 2: Design Process */}
          <motion.div
            initial={{ opacity: 0, rotate: 0, x: 100 }}
            animate={{ opacity: 1, rotate: 6, x: 40, y: 120 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute top-0 right-0 w-[340px] glass-card p-6 z-20 shadow-xl"
          >
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              Design Process
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold">01</div>
                <div className="text-sm font-medium">Discovery & Research</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold">02</div>
                <div className="text-sm font-medium">Wireframing & UI</div>
              </div>
              <div className="flex items-center gap-3 opacity-50">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold">03</div>
                <div className="text-sm font-medium">Launch & Support</div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Testimonial */}
          <motion.div
            initial={{ opacity: 0, rotate: 0, y: 200 }}
            animate={{ opacity: 1, rotate: -2, x: -60, y: 320 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute top-0 right-0 w-[300px] glass-card p-5 z-40 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-3">
              <img src="https://i.pravatar.cc/100?u=jane" className="w-10 h-10 rounded-full border border-primary/30" alt="Avatar" />
              <div>
                <div className="text-sm font-bold">Jane Cooper</div>
                <div className="text-[10px] text-white/50">CEO at TechFlow</div>
              </div>
            </div>
            <p className="text-xs text-white/80 italic leading-relaxed">
              "Working with Alex was a game changer for our product launch."
            </p>
          </motion.div>

          {/* Background streak */}
          <div className="absolute top-0 right-[-100px] w-[600px] h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent rotate-[-45deg] blur-sm"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
