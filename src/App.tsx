import React, { useState, useEffect, lazy, Suspense } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import Hero from './components/Hero';
import { usePreloadResources } from './hooks/usePreloadResources';

// Lazy load components that are below the fold
const About = lazy(() => import('./components/About'));
const Projects = lazy(() => import('./components/Projects'));
const Education = lazy(() => import('./components/Education'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  
  // Preload critical resources
  usePreloadResources();

  useEffect(() => {
    // Smooth scrolling for the entire page
    gsap.registerPlugin(ScrollTrigger);
    
    // Set up smooth scrolling with performance optimization
    const lenis = {
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    };

    // Optimize GSAP performance
    gsap.config({
      force3D: true,
      autoSleep: 60,
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      gsap.killTweensOf("*");
    };
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    
    // Fade in the main content
    gsap.from('main', {
      opacity: 0,
      duration: 1,
      ease: "power2.out"
    });
  };

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <main className="relative">
      <Header />
      <Hero />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-900"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div></div>}>
        <About />
        <Projects />
        <Education />
        <Contact />
        <Footer />
      </Suspense>
    </main>
  );
}

export default App;