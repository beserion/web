import React from 'react';
import SectionWrapper from '../UI/SectionWrapper';
import { STATS } from '../../constants';

const Impact: React.FC = () => {
  return (
    <SectionWrapper id="impact" className="bg-white dark:bg-bsq-midnight border-y border-bsq-pearl/30 dark:border-white/5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
        {STATS.map((stat, index) => (
          <div key={index} className="text-center relative">
            <div className="text-4xl md:text-6xl font-display font-bold text-bsq-midnight dark:text-white mb-3 tracking-tight">
              {stat.value}
            </div>
            <div className="text-sm font-semibold text-bsq-emerald uppercase tracking-wider flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-bsq-emerald" />
              {stat.label}
            </div>
            {index !== STATS.length - 1 && (
              <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-bsq-pearl dark:bg-bsq-slate/20" />
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Impact;