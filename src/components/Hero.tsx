import React, { useEffect, useRef, useCallback, memo } from 'react';
import { gsap } from 'gsap';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    })
    .from(subtitleRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.5")
    .from(ctaRef.current, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out"
    }, "-=0.3");

    // Floating animation for background elements
    gsap.to(".floating-element", {
      y: -20,
      duration: 3,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.5
    });
  }, []);

  const scrollToContact = useCallback(() => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 pattern-dots opacity-20"></div>
        
        {/* Floating Elements */}
        <div className="floating-element absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl"></div>
        <div className="floating-element absolute top-40 right-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl"></div>
        <div className="floating-element absolute bottom-20 left-20 w-24 h-24 bg-cyan-500/20 rounded-full blur-xl"></div>
        <div className="floating-element absolute bottom-40 right-10 w-16 h-16 bg-pink-500/20 rounded-full blur-xl"></div>
      </div>

      <div ref={heroRef} className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-blue-400 to-purple-600 p-1">
              <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                  AJ
                </div>
              </div>
            </div>
          </div>

          <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Anushka Jondhale
            </span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-semibold text-white/90 mb-4">
            DevOps Engineer
          </h2>

          <p ref={subtitleRef} className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-4xl">
            DevOps Engineer skilled in CI/CD automation, Docker, Kubernetes, and IaC (Terraform/Ansible). 
            Experienced with cloud platforms, monitoring tools, and security best practices to deliver 
            scalable, reliable, and high-availability systems.
          </p>

          <div ref={ctaRef} className="space-y-6">
            {/* Contact Info */}
            <div className="flex flex-wrap justify-center gap-6 text-white/70 mb-8">
              <div className="flex items-center space-x-2">
                <Mail size={18} />
                <span>jondhaleanushka1146@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={18} />
                <span>+91 8983580879</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={18} />
                <span>Pune, Maharashtra</span>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={scrollToContact}
              className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105"
            >
              <span className="flex items-center space-x-2">
                <span>Hire Me</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default memo(Hero);