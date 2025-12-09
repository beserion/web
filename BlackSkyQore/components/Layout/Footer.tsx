import React from 'react';
import { Linkedin, Twitter, Instagram } from 'lucide-react';
import { getAssetUrl } from '../../utils/assets';

const Footer: React.FC = () => {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // Footer is always dark theme, so we fetch the dark logo (white text)
  const logoUrl = getAssetUrl('logo-dark1.png', '/logo-dark1.png');

  return (
    <footer className="bg-bsq-midnight text-white py-16 border-t border-bsq-slate/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12">
          <div className="mb-8 md:mb-0 text-center md:text-left">
             <a href="#" onClick={scrollToTop} className="flex items-center justify-center md:justify-start gap-3 mb-4 group">
               <img 
                 src={logoUrl}
                 alt="BSQ Logo" 
                 className="w-8 h-8 object-contain"
               />
               <span className="font-display font-bold text-2xl tracking-tight text-white">
                  BSQ<span className="text-bsq-blue">.</span>
               </span>
             </a>
             <p className="text-bsq-pearl/60 text-sm max-w-xs leading-relaxed">
               Building the next generation of sustainable technology ecosystems.
             </p>
          </div>
          
          <div className="flex gap-6">
            <a href="https://www.linkedin.com/company/black-sky-qore-bsq" className="p-2 rounded-full bg-white/5 hover:bg-bsq-blue text-white transition-all"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-bsq-blue text-white transition-all"><Twitter className="w-5 h-5" /></a>
            <a href="https://www.instagram.com/blackskyqore" className="p-2 rounded-full bg-white/5 hover:bg-bsq-blue text-white transition-all"><Instagram className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-bsq-pearl/40">
          <p>&copy; {new Date().getFullYear()} BSQ Holding. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;