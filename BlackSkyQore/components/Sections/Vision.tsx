import React from 'react';
import { Cpu, Globe, Zap, Layout, LucideIcon, ArrowRight } from 'lucide-react';
import SectionWrapper from '../UI/SectionWrapper';
import { VISION_PILLARS } from '../../constants';
import { getAssetUrl } from '../../utils/assets';

const iconMap: Record<string, LucideIcon> = {
  Cpu,
  Globe,
  Zap,
  Layout
};

const Vision: React.FC = () => {
  return (
    <section id="vision" className="relative py-20 md:py-24 bg-bsq-midnight text-white overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-bsq-midnight z-0" />
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-gradient-to-b md:bg-gradient-to-l from-bsq-blue/10 to-transparent opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header Content */}
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="text-sm font-bold tracking-widest text-bsq-blue uppercase mb-4">Long-Term Vision</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-8 leading-tight">
            A Global Hub for <br/>
            <span className="text-bsq-sky">World-Scale Movements</span>
          </h3>
          <p className="text-lg md:text-xl text-bsq-pearl/80 leading-relaxed font-light px-4">
            BSQ aims to become a global hub for world-scale technology movements, sustainability projects and human-centric solutions.
          </p>
        </div>

        {/* Roadmap Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {VISION_PILLARS.map((pillar, index) => {
            const Icon = iconMap[pillar.iconName];
            return (
              <div 
                key={index} 
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:bg-white/10 hover:border-bsq-violet/50 hover:shadow-glow"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-white/5 rounded-lg text-bsq-sky group-hover:text-white group-hover:bg-bsq-blue transition-colors">
                    <Icon className="w-7 h-7 md:w-8 md:h-8" />
                  </div>
                  <span className="px-3 py-1 bg-bsq-midnight rounded-full text-xs font-mono text-bsq-emerald border border-bsq-emerald/30">
                    Target: {pillar.year}
                  </span>
                </div>
                
                <h4 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-bsq-sky transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-bsq-pearl/70 leading-relaxed mb-6 text-sm md:text-base">
                  {pillar.description}
                </p>

                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-bsq-blue to-bsq-violet w-0 group-hover:w-full transition-all duration-1000 ease-out"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Decorative Bottom */}
        <div className="mt-16 md:mt-20 flex justify-center">
           <a href="#contact" className="inline-flex items-center gap-2 text-bsq-pearl hover:text-white transition-colors font-medium text-lg group">
             Join us in building the future
             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
           </a>
        </div>
      </div>
    </section>
  );
};

export default Vision;