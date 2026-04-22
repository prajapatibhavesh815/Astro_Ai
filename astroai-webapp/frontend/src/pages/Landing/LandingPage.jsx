import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import StarfieldCanvas from '../../components/common/StarfieldCanvas';
import HeroSection from '../../components/sections/HeroSection';
import MarqueeSection from '../../components/sections/MarqueeSection';
import FeaturesSection from '../../components/sections/FeaturesSection';
import ScreensSection from '../../components/sections/ScreensSection';
import DesignSection from '../../components/sections/DesignSection';
import ModelSection from '../../components/sections/ModelSection';
import TechStackSection from '../../components/sections/TechStackSection';
import ComponentsSection from '../../components/sections/ComponentsSection';
import Divider from '../../components/common/Divider';
import { useEffect } from 'react';

const LandingPage = () => {
  useEffect(() => {
    // Initialize reveal on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <StarfieldCanvas />
      
      {/* Scanlines effect */}
      <div className="scanlines" />
      
      <div className="app">
        <Navbar />
        <HeroSection />
        <MarqueeSection />
        <FeaturesSection />
        <Divider />
        <ScreensSection />
        <Divider />
        <DesignSection />
        <Divider />
        <ModelSection />
        <Divider />
        <TechStackSection />
        <Divider />
        <ComponentsSection />
        <Footer />
      </div>
    </>
  );
};

export default LandingPage;
