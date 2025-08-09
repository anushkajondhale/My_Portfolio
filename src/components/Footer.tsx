import React, { useEffect, memo } from 'react';
import { gsap } from 'gsap';
import { Heart, Code } from 'lucide-react';

const Footer: React.FC = () => {
  useEffect(() => {
    // Floating animation for background elements
    gsap.to('.footer-float', {
      y: -15,
      duration: 3,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.5
    });
  }, []);

  return (
    <footer className="relative py-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900">
        <div className="absolute inset-0 pattern-circles"></div>
        
        {/* Floating Elements */}
        <div className="footer-float absolute top-4 left-10 w-16 h-16 bg-blue-500/10 rounded-full blur-xl"></div>
        <div className="footer-float absolute top-8 right-20 w-20 h-20 bg-purple-500/10 rounded-full blur-xl"></div>
        <div className="footer-float absolute bottom-4 left-20 w-12 h-12 bg-cyan-500/10 rounded-full blur-xl"></div>
        <div className="footer-float absolute bottom-8 right-10 w-24 h-24 bg-pink-500/10 rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo/Brand */}
          <div className="mb-8">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Anushka Jondhale
            </h3>
            <p className="text-white/60 mt-2">
              Building scalable cloud infrastructure with DevOps excellence
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between text-white/60">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <span>© 2024 Anushka Jondhale. All rights reserved.</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <span>Made with</span>
              <Heart size={16} className="text-red-400 animate-pulse" />
              <span>and</span>
              <Code size={16} className="text-blue-400" />
              <span>by a passionate DevOps Engineer</span>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-white/40 text-sm">
              This portfolio showcases my expertise in cloud infrastructure, DevOps practices, and automation. 
              Ready to collaborate on your next project? Let's build something amazing together.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);