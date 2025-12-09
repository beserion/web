import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '../UI/ThemeToggle';
import { NAV_ITEMS } from '../../constants';
import { getAssetUrl } from '../../utils/assets';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Get distinct logos for light and dark modes
  const logoLightUrl = getAssetUrl('logo-light.png', '/logo-light.png');
  const logoDarkUrl = getAssetUrl('logo-dark1.png', '/logo-dark.png');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openInvestorDeck = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new Event('open-investor-deck'));
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const offset = 80; // Fixed header height approx
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    
    setIsMobileMenuOpen(false);
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-bsq-cloud/90 dark:bg-bsq-midnight/90 backdrop-blur-md shadow-sm border-b border-bsq-pearl/50 dark:border-bsq-slate/20'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" onClick={scrollToTop} className="flex items-center gap-3 group">
          {/* Light Mode Logo (Hidden in Dark Mode) */}
          <img 
            src={logoLightUrl}
            alt="BSQ Logo" 
            className="w-9 h-9 object-contain block dark:hidden transition-opacity duration-300"
          />
          {/* Dark Mode Logo (Hidden in Light Mode) */}
          <img 
            src={logoDarkUrl}
            alt="BSQ Logo" 
            className="w-9 h-9 object-contain hidden dark:block transition-opacity duration-300"
          />
          <span className="font-display font-bold text-xl tracking-tight text-bsq-midnight dark:text-white">
            BSQ<span className="text-bsq-blue">.</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-sm font-medium text-bsq-slate dark:text-bsq-pearl hover:text-bsq-blue dark:hover:text-bsq-sky transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pl-4 border-l border-bsq-pearl dark:border-bsq-slate/30 flex items-center gap-4">
             <ThemeToggle />
             <button
              onClick={openInvestorDeck}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-bsq-blue hover:bg-blue-600 rounded-lg transition-all duration-300 shadow-lg shadow-bsq-blue/20 hover:shadow-bsq-blue/30"
            >
              Investor Deck
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-bsq-midnight dark:text-white focus:outline-none p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-bsq-cloud dark:bg-bsq-midnight border-b border-bsq-pearl dark:border-bsq-slate/20 shadow-xl py-6 flex flex-col items-center gap-6 animate-in slide-in-from-top-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-lg font-medium text-bsq-midnight dark:text-bsq-cloud hover:text-bsq-blue transition-colors py-2"
            >
              {item.label}
            </a>
          ))}
          <div className="w-full px-6 pt-4 border-t border-bsq-pearl dark:border-bsq-slate/20">
            <button
               onClick={openInvestorDeck}
               className="w-full px-6 py-4 text-base font-semibold text-white bg-bsq-blue active:bg-blue-700 rounded-lg shadow-md transition-colors"
            >
              Investor Deck
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;