import React, { useEffect, useRef, memo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useOptimizedInView } from '../hooks/useOptimizedInView';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useOptimizedInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const techStack = [
    { name: 'AWS', color: 'from-orange-400 to-orange-600' },
    { name: 'Docker', color: 'from-blue-400 to-blue-600' },
    { name: 'Kubernetes', color: 'from-blue-500 to-purple-600' },
    { name: 'Terraform', color: 'from-purple-400 to-purple-600' },
    { name: 'Jenkins', color: 'from-red-400 to-red-600' },
    { name: 'Python', color: 'from-yellow-400 to-blue-500' },
    { name: 'Linux', color: 'from-gray-600 to-gray-800' },
    { name: 'Git', color: 'from-orange-500 to-red-500' },
  ];

  useEffect(() => {
    if (inView) {
      const tl = gsap.timeline();
      
      tl.from('.about-content', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      })
      .from('.tech-logo', {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(1.7)",
        stagger: 0.1
      }, "-=0.5");

      // Floating animation for tech logos
      gsap.to('.tech-logo', {
        y: -10,
        duration: 2,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.2
      });
    }
  }, [inView]);

  return (
    <section id="about" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="absolute inset-0 pattern-circles"></div>
      </div>

      <div ref={sectionRef} className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="about-content space-y-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Passionate Cloud & DevOps Engineer
                </h3>
                <p className="text-white/80 leading-relaxed mb-4">
                  With over 5 years of experience in cloud infrastructure and DevOps practices, 
                  I specialize in designing and implementing scalable, secure, and cost-effective 
                  solutions on AWS. My expertise spans across containerization, orchestration, 
                  and automation.
                </p>
                <p className="text-white/80 leading-relaxed mb-4">
                  I'm passionate about building robust CI/CD pipelines, implementing Infrastructure 
                  as Code, and optimizing cloud architectures for performance and reliability. 
                  I believe in the power of automation to transform how teams deliver software.
                </p>
                <p className="text-white/80 leading-relaxed">
                  When I'm not architecting cloud solutions, you'll find me contributing to 
                  open-source projects, writing technical blogs, or exploring the latest 
                  cloud-native technologies.
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white text-center">
                Tech Stack & Tools
              </h3>
              <div className="grid grid-cols-4 gap-6">
                {techStack.map((tech, index) => (
                  <div
                    key={tech.name}
                    className="tech-logo group cursor-pointer"
                  >
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${tech.color} p-0.5 hover:scale-110 transition-all duration-300`}>
                      <div className="w-full h-full bg-slate-800/90 rounded-xl flex items-center justify-center group-hover:bg-slate-800/70 transition-all duration-300">
                        <span className="text-white font-bold text-xs">
                          {tech.name}
                        </span>
                      </div>
                    </div>
                    <p className="text-white/70 text-sm text-center mt-2 group-hover:text-white transition-colors duration-300">
                      {tech.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(About);