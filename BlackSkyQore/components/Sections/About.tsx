import React from 'react';
import SectionWrapper from '../UI/SectionWrapper';
import { getAssetUrl } from '../../utils/assets';

const About: React.FC = () => {
  const aboutImageUrl = getAssetUrl(
    'about-team2.jpg',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
  );

  return (
    <SectionWrapper id="about" className="bg-white dark:bg-bsq-midnight">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="lg:w-1/2 order-2 lg:order-1">
          <h2 className="text-sm font-bold tracking-widest text-bsq-blue uppercase mb-4 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-bsq-blue"></span>
            Who We Are
          </h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-bsq-midnight dark:text-white mb-6 md:mb-8 leading-tight">
            Architects of the <br /> <span className="text-bsq-violet">New Economy</span>
          </h3>
          <p className="text-lg text-bsq-slate dark:text-bsq-pearl leading-relaxed mb-6">
            BSQ is a multi-disciplinary innovation company operating in technology, sustainability, education, entrepreneurship, and digital transformation sectors.
          </p>
          <p className="text-lg text-bsq-slate dark:text-bsq-pearl leading-relaxed">
            We don't just invest in the future; we build the systems that enhance human potential and create measurable real-world impact. From gamified self-development to global reforestation, our ecosystem is designed for scale.
          </p>
        </div>
        
        <div className="lg:w-1/2 relative order-1 lg:order-2 w-full">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-bsq-pearl dark:border-white/10 aspect-[4/3] md:aspect-auto">
            <img 
              src={aboutImageUrl}
              alt="Team Collaboration" 
              className="w-full h-full object-cover"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-bsq-midnight/20 mix-blend-multiply" />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 w-full h-full border-2 border-bsq-pearl dark:border-bsq-slate/30 rounded-2xl -z-10" />
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;