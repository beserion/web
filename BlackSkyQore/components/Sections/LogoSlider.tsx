import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

const PLACEHOLDER_LOGOS = [
  "https://img.logoipsum.com/296.svg", // Abstract Tech
  "https://img.logoipsum.com/297.svg", // Geometric
  "https://img.logoipsum.com/285.svg", // Modern
  "https://img.logoipsum.com/250.svg", // Corporate
  "https://img.logoipsum.com/288.svg", // Futuristic
  "https://img.logoipsum.com/284.svg", // Circle
];

const LogoSlider: React.FC = () => {
  const [logos, setLogos] = useState<string[]>([]);

  useEffect(() => {
    const fetchLogos = async () => {
      try {
        const { data, error } = await supabase.storage.from('logo-slider').list();
        
        if (error) {
          console.warn('Error fetching logos, using placeholders:', error.message);
          setLogos(PLACEHOLDER_LOGOS);
          return;
        }

        if (data && data.length > 0) {
          // Filter out system files like .emptyFolderPlaceholder
          const validFiles = data.filter(file => file.name !== '.emptyFolderPlaceholder' && !file.name.startsWith('.'));
          
          if (validFiles.length > 0) {
            const urls = validFiles.map(file => {
              const { data: urlData } = supabase.storage.from('logo-slider').getPublicUrl(file.name);
              return urlData.publicUrl;
            });
            setLogos(urls);
          } else {
            // Bucket exists but is empty of images
            setLogos(PLACEHOLDER_LOGOS);
          }
        } else {
          // No data returned
          setLogos(PLACEHOLDER_LOGOS);
        }
      } catch (err) {
        console.error('Unexpected error fetching logos:', err);
        setLogos(PLACEHOLDER_LOGOS);
      }
    };

    fetchLogos();
  }, []);

  if (logos.length === 0) return null;

  return (
    <div className="py-12 bg-bsq-cloud dark:bg-bsq-midnight border-y border-bsq-pearl dark:border-white/5 overflow-hidden relative">
      <div className="container mx-auto px-6 mb-8 text-center">
        <p className="text-sm font-bold tracking-widest text-bsq-slate/50 dark:text-bsq-pearl/30 uppercase">Trusted By Industry Leaders</p>
      </div>
      
      <div className="relative w-full overflow-hidden group/slider">
        {/* Gradients for smooth fade out at edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-bsq-cloud dark:from-bsq-midnight to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-bsq-cloud dark:from-bsq-midnight to-transparent z-10" />

        <div className="flex w-[200%] animate-scroll pause-on-hover">
          {/* First set of logos */}
          <div className="flex items-center justify-around w-1/2 shrink-0 gap-12 md:gap-20 px-8">
              {logos.map((src, i) => (
                  <img 
                    key={`l1-${i}`} 
                    src={src} 
                    className="h-8 md:h-12 w-auto object-contain opacity-40 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0" 
                    alt="Partner Logo" 
                  />
              ))}
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="flex items-center justify-around w-1/2 shrink-0 gap-12 md:gap-20 px-8">
              {logos.map((src, i) => (
                  <img 
                    key={`l2-${i}`} 
                    src={src} 
                    className="h-8 md:h-12 w-auto object-contain opacity-40 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0" 
                    alt="Partner Logo" 
                  />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoSlider;