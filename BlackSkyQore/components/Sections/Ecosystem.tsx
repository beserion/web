import React from 'react';
import { Target, Globe, Video, BookOpen, LucideIcon, ArrowUpRight } from 'lucide-react';
import SectionWrapper from '../UI/SectionWrapper';
import { VERTICALS } from '../../constants';

const iconMap: Record<string, LucideIcon> = {
  Target,
  Globe,
  Video,
  BookOpen
};

const Ecosystem: React.FC = () => {
  return (
    <SectionWrapper id="verticals" className="bg-bsq-cloud dark:bg-[#090A11]">
      <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
        <h2 className="text-sm font-bold tracking-widest text-bsq-blue uppercase mb-3">Our Ecosystem</h2>
        <h3 className="text-3xl md:text-4xl font-display font-bold text-bsq-midnight dark:text-white mb-6">
          Integrated Verticals for Scalable Impact
        </h3>
        <p className="text-bsq-slate dark:text-bsq-pearl text-lg px-4">
          Our diversified portfolio spans key growth sectors, creating a resilient and interconnected value network.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {VERTICALS.map((vertical, index) => {
          const Icon = iconMap[vertical.iconName];
          return (
            <div 
              key={index}
              className="group p-6 md:p-8 bg-white dark:bg-white/5 backdrop-blur-sm rounded-xl shadow-sm hover:shadow-soft transition-all duration-300 border border-bsq-pearl dark:border-white/10 flex flex-col h-full relative overflow-hidden"
            >
              {/* Hover Top Border */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-bsq-blue to-bsq-violet scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-bsq-cloud dark:bg-bsq-blue/10 flex items-center justify-center mb-6 md:mb-8 group-hover:bg-bsq-blue group-hover:text-white transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg shadow-bsq-blue/20">
                <Icon className="w-6 h-6 md:w-7 md:h-7 text-bsq-blue dark:text-bsq-sky group-hover:text-white transition-colors" />
              </div>
              
              <h4 className="text-lg md:text-xl font-bold text-bsq-midnight dark:text-white mb-3 flex items-center justify-between">
                {vertical.name}
                <ArrowUpRight className="w-5 h-5 text-bsq-blue dark:text-bsq-sky opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
              </h4>
              
              <p className="text-bsq-slate dark:text-bsq-pearl/80 text-sm leading-relaxed flex-grow">
                {vertical.description}
              </p>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default Ecosystem;