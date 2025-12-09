import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SectionWrapper from '../UI/SectionWrapper';
import { INVESTOR_POINTS } from '../../constants';
import { getAssetUrl } from '../../utils/assets';

const Investors: React.FC = () => {
  const openInvestorDeck = () => {
    window.dispatchEvent(new Event('open-investor-deck'));
  };

  const investorImageUrl = getAssetUrl(
    'investors-meeting.jpg',
    'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
  );

  return (
    <SectionWrapper id="investors" className="bg-bsq-cloud dark:bg-[#090A11]">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="lg:w-1/2 order-2 lg:order-1 w-full">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-bsq-pearl dark:border-white/10 aspect-[16/9] lg:aspect-auto h-full">
             <img 
               src={investorImageUrl}
               alt="Investor Relations" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-bsq-midnight to-transparent opacity-90 flex items-end p-6 md:p-8">
               <blockquote className="text-white text-base md:text-lg font-medium leading-relaxed border-l-4 border-bsq-slate pl-4">
                 "Innovation distinguishes between a leader and a follower."
               </blockquote>
             </div>
          </div>
        </div>

        <div className="lg:w-1/2 order-1 lg:order-2 w-full">
          <h2 className="text-sm font-bold tracking-widest text-bsq-blue uppercase mb-3">For Investors</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-bsq-midnight dark:text-white mb-6 md:mb-8">
            Why Partner With BSQ?
          </h3>
          
          <div className="space-y-4 md:space-y-6 mb-8 md:mb-10">
            {INVESTOR_POINTS.map((point, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-white dark:bg-white/5 rounded-xl border border-bsq-pearl/50 dark:border-white/5">
                <CheckCircle2 className="w-5 h-5 text-bsq-emerald flex-shrink-0 mt-1" />
                <p className="text-base md:text-lg text-bsq-slate dark:text-bsq-pearl font-medium">{point.text}</p>
              </div>
            ))}
          </div>

          <button 
            onClick={openInvestorDeck}
            className="w-full sm:w-auto px-8 py-4 bg-bsq-midnight dark:bg-white text-white dark:text-bsq-midnight font-bold rounded-lg hover:bg-bsq-blue dark:hover:bg-bsq-pearl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
          >
            Request Investor Deck
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Investors;