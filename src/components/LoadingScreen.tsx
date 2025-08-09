import React, { useEffect, useState, memo } from 'react';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 500);
      }
    });

    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    // Logo animation
    tl.from('.loading-logo', {
      scale: 0,
      opacity: 0,
      duration: 1,
      ease: "back.out(1.7)"
    })
    .from('.loading-text', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.5")
    .from('.progress-bar', {
      scaleX: 0,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.3");

    // Floating elements animation
    gsap.to('.loading-float', {
      y: -20,
      duration: 2,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.3
    });

    return () => {
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-20"></div>
      
      {/* Floating Elements */}
      <div className="loading-float absolute top-20 left-20 w-16 h-16 bg-blue-500/20 rounded-full blur-xl"></div>
      <div className="loading-float absolute top-40 right-20 w-24 h-24 bg-purple-500/20 rounded-full blur-xl"></div>
      <div className="loading-float absolute bottom-20 left-10 w-20 h-20 bg-cyan-500/20 rounded-full blur-xl"></div>
      <div className="loading-float absolute bottom-40 right-10 w-12 h-12 bg-pink-500/20 rounded-full blur-xl"></div>

      <div className="text-center relative z-10">
        {/* Logo */}
        <div className="loading-logo mb-8">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-blue-400 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                AJ
              </div>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="loading-text mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-2">
            Anushka Jondhale
          </h1>
          <p className="text-white/70">Loading portfolio...</p>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar w-64 mx-auto">
          <div className="w-full bg-white/10 rounded-full h-2 mb-4">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${Math.min(progress, 100)}%` }}
            ></div>
          </div>
          <p className="text-white/60 text-sm">
            {Math.round(Math.min(progress, 100))}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default memo(LoadingScreen);