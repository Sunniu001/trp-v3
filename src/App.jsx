import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import InteractivePixelBackground from './components/InteractivePixelBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import ScrollRevealText from './components/ScrollRevealText';
import ServicePillars from './components/ServicePillars';
import BrandBanner from './components/BrandBanner';
import PortfolioGrid from './components/PortfolioGrid';
import MeetUsSection from './components/MeetUsSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState('dark'); // 'light' or 'dark'

  // Initialize Lenis Smooth Scroll mimicking montone.studio
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential deceleration
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 2.0,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    window.lenisInstance = lenis;

    // Custom JS Smooth Scroll Snapping Listener matching montone.studio's luxury alignment
    let isSnapping = false;
    let timeoutId = null;

    const handleScroll = () => {
      if (isSnapping) return;

      // Settle-based debounced snapping
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const sections = document.querySelectorAll('main > section, section.section, section');
        let closestSection = null;
        let minDistance = Infinity;

        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          const distance = Math.abs(rect.top);
          if (distance < minDistance) {
            minDistance = distance;
            closestSection = section;
          }
        });

        // Gently glide to alignment if the section is close (within 35% height) and not perfectly aligned
        if (closestSection && minDistance > 6 && minDistance < window.innerHeight * 0.35) {
          isSnapping = true;
          lenis.scrollTo(closestSection, {
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            onComplete: () => {
              setTimeout(() => {
                isSnapping = false;
              }, 150); // grace buffer
            }
          });
        }
      }, 200); // Wait for kinetic scroll settling
    };

    lenis.on('scroll', handleScroll);

    return () => {
      lenis.off('scroll', handleScroll);
      clearTimeout(timeoutId);
      lenis.destroy();
      window.lenisInstance = null;
    };
  }, []);

  // Apply global theme classes to body
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    } else {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  return (
    <>
      {/* 60fps Interactive Pixel Canvas Backdrop (disabled in light theme for readability, or styled with lower opacity) */}
      <InteractivePixelBackground theme={theme} />

      {/* Floating Glass Navbar matching montone.studio */}
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Container */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        {/* montone.studio exact typography-centric Hero Section */}
        <Hero setActiveSection={setActiveSection} theme={theme} />

        {/* High-Performance Pinned Scroll Reveal Typography Section */}
        <ScrollRevealText theme={theme} />

        {/* Filterable Portfolio Grid */}
        <PortfolioGrid theme={theme} />

        {/* Dynamic Services Tab-Switcher */}
        <ServicePillars theme={theme} />

        {/* Massive montone.studio Style Green Brand Banner */}
        <BrandBanner theme={theme} />

        {/* Premium Brutalist Meet Us Section */}
        <MeetUsSection theme={theme} />

        {/* Contact Form & Message Center */}
        <ContactForm theme={theme} />
      </main>

      {/* Glassmorphic Footer */}
      <Footer setActiveSection={setActiveSection} />
    </>
  );
}

export default App;
