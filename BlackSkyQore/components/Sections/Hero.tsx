import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { getAssetUrl } from '../../utils/assets';

const Hero: React.FC = () => {
  const openInvestorDeck = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new Event('open-investor-deck'));
  };

  const scrollToVision = (e: React.MouseEvent) => {
    e.preventDefault();
    const section = document.getElementById('vision');
    if (section) {
      const yOffset = -80; 
      const y = section.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const heroImageUrl = getAssetUrl(
    'dunya1.png', 
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop'
  );

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-bsq-cloud dark:bg-bsq-midnight">
      {/* Modern Gradient Mesh Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-bsq-blue/10 dark:bg-bsq-blue/15 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen opacity-70" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-bsq-violet/10 dark:bg-bsq-violet/15 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen opacity-70" />
        <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-bsq-sky/30 dark:bg-bsq-blue/5 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        <div className="flex-1 text-center md:text-left pt-6 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white dark:bg-white/5 border border-bsq-pearl dark:border-white/10 text-bsq-blue dark:text-bsq-sky text-xs font-bold tracking-widest uppercase mb-6 md:mb-8 shadow-sm backdrop-blur-sm">
              Global Innovation Ecosystem
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 text-bsq-midnight dark:text-white"
          >
            Future-Driven <br />
            <span className="text-gradient">Impact.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-bsq-slate dark:text-bsq-pearl mb-8 md:mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed font-light"
          >
            BSQ is the parent company building the next generation of scalable, sustainable, and human-centric technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
          >
            <a 
              href="#vision" 
              onClick={scrollToVision}
              className="w-full sm:w-auto px-8 py-4 bg-bsq-blue hover:bg-blue-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2 group shadow-lg shadow-bsq-blue/20"
            >
              Explore Our Vision
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <button 
              onClick={openInvestorDeck} 
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-bsq-pearl dark:border-bsq-slate/50 text-bsq-midnight dark:text-white hover:border-bsq-midnight dark:hover:border-white font-medium rounded-lg transition-all flex items-center justify-center gap-2"
            >
              Investor Deck
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Visual Element - Modern Card Composition */}
        <motion.div 
          className="flex-1 relative w-full h-[300px] md:h-[600px] mt-8 md:mt-0"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
             <div className="absolute inset-0 bg-gradient-to-tr from-bsq-blue/5 to-bsq-violet/5 rounded-3xl border border-bsq-pearl dark:border-white/5 backdrop-blur-sm overflow-hidden">
                {/* Abstract shape */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(27,89,255,0.08),transparent_70%)]" />
                <img 
                  src={heroImageUrl}
                  alt="Globe Network"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] md:w-[110%] h-[100%] md:h-[110%] object-contain mix-blend-multiply dark:mix-blend-overlay opacity-80"
                />
             </div>
             
             {/* Floating Stats Card - Hidden on very small screens to save space */}
             <motion.div 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 1, duration: 0.8 }}
               className="hidden sm:block absolute bottom-6 md:bottom-10 right-6 md:-left-10 bg-white dark:bg-bsq-midnight/80 backdrop-blur-md p-4 md:p-6 rounded-xl shadow-soft border border-bsq-pearl/50 dark:border-bsq-slate/30"
             >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-bsq-emerald/10 flex items-center justify-center text-bsq-emerald">
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs text-bsq-slate uppercase tracking-wider font-semibold">Growth Metric</p>
                    <p className="text-xl md:text-2xl font-bold text-bsq-midnight dark:text-white">+138% <span className="text-sm font-normal text-bsq-emerald">CarbonLive</span></p>
                  </div>
                </div>
             </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;