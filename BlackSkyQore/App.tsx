import React from 'react';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Team from './components/Sections/Team';
import LogoSlider from './components/Sections/LogoSlider';
import Ecosystem from './components/Sections/Ecosystem';
import Impact from './components/Sections/Impact';
import Vision from './components/Sections/Vision';
import Investors from './components/Sections/Investors';
import Contact from './components/Sections/Contact';
import InvestorDeckModal from './components/UI/InvestorDeckModal';
import CookieConsent from './components/UI/CookieConsent';
import ScrollToTop from './components/UI/ScrollToTop';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-bsq-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Team />
        <LogoSlider />
        <Ecosystem />
        <Impact />
        <Vision />
        <Investors />
        <Contact />
      </main>
      <Footer />
      <InvestorDeckModal />
      <CookieConsent />
      <ScrollToTop />
    </div>
  );
};

export default App;