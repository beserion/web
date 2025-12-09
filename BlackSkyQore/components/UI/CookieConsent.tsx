import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('bsq_cookie_consent');
    if (!consent) {
      // Delay showing slightly to not overwhelm user immediately
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('bsq_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('bsq_cookie_consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-[60] p-4 md:p-6"
        >
          <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-6 flex flex-col md:flex-row items-center gap-6">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-full text-bsq-blue shrink-0">
              <Cookie className="w-6 h-6" />
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">We value your privacy</h4>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
                We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies in accordance with our Privacy Policy.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button 
                onClick={handleDecline}
                className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Decline
              </button>
              <button 
                onClick={handleAccept}
                className="px-6 py-2 text-sm font-bold text-white bg-bsq-blue hover:bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20 transition-all"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;