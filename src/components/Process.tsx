import React from 'react';
import { motion } from 'motion/react';
import { Search, PenTool, Rocket } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      id: '01',
      title: 'Discover',
      description: 'In-depth research and strategy to understand your goals and users.',
      icon: Search,
      deliverables: ['Audit', 'Strategy', 'User Personas'],
    },
    {
      id: '02',
      title: 'Design',
      description: 'Creating wireframes and high-fidelity UI that aligns with your brand.',
      icon: PenTool,
      deliverables: ['Wireframes', 'UI Design', 'Prototype'],
    },
    {
      id: '03',
      title: 'Launch',
      description: 'Final handoff and support to ensure a smooth transition to development.',
      icon: Rocket,
      deliverables: ['Assets', 'Documentation', 'Support'],
    },
  ];

  return (
    <section className="py-24 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How it works</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            A streamlined process designed to deliver exceptional results from concept to launch.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative z-10 text-center"
              >
                <div className="w-20 h-20 bg-[#070D14] border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 group hover:border-primary hover:neon-glow transition-all duration-500">
                  <step.icon size={32} className="text-white group-hover:text-primary transition-colors" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-[#070D14]">
                    {step.id}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-white/60 mb-6 px-4">{step.description}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {step.deliverables.map((item) => (
                    <span key={item} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white/40">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
