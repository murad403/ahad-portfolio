import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../constants';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 inline-block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">What my clients say about me</h2>
            <p className="text-lg text-white/60 mb-10 leading-relaxed">
              I've had the privilege of working with some amazing companies and individuals. Here's what they have to say about our collaboration.
            </p>
            <div className="flex gap-4">
              <button
                onClick={prev}
                className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={next}
                className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="relative h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <div className="glass-card p-10 h-full flex flex-col justify-between relative overflow-hidden">
                  <Quote className="absolute top-6 right-6 text-primary/10" size={120} />
                  
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                        <Star key={i} size={18} className="fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-xl md:text-2xl text-white/90 font-medium leading-relaxed mb-8 italic">
                      "{TESTIMONIALS[currentIndex].content}"
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <img
                      src={TESTIMONIALS[currentIndex].avatar}
                      alt={TESTIMONIALS[currentIndex].name}
                      className="w-14 h-14 rounded-full border-2 border-primary/30"
                    />
                    <div>
                      <div className="text-lg font-bold">{TESTIMONIALS[currentIndex].name}</div>
                      <div className="text-sm text-white/50">{TESTIMONIALS[currentIndex].role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
