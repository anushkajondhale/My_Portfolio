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
    // Cloud Platforms
    { name: 'AWS', color: 'from-orange-400 to-orange-600', category: 'Cloud' },
    { name: 'Azure', color: 'from-blue-400 to-blue-600', category: 'Cloud' },
    { name: 'GCP', color: 'from-green-400 to-blue-500', category: 'Cloud' },
    
    // Containerization & Orchestration
    { name: 'Docker', color: 'from-blue-400 to-blue-600', category: 'Container' },
    { name: 'Kubernetes', color: 'from-blue-500 to-purple-600', category: 'Container' },
    { name: 'OpenShift', color: 'from-red-500 to-red-600', category: 'Container' },
    
    // CI/CD Tools
    { name: 'Jenkins', color: 'from-blue-600 to-gray-700', category: 'CI/CD' },
    { name: 'GitLab CI', color: 'from-orange-500 to-red-500', category: 'CI/CD' },
    { name: 'GitHub Actions', color: 'from-gray-600 to-gray-800', category: 'CI/CD' },
    
    // Infrastructure as Code
    { name: 'Terraform', color: 'from-purple-400 to-purple-600', category: 'IaC' },
    { name: 'Ansible', color: 'from-red-400 to-red-600', category: 'IaC' },
    { name: 'CloudFormation', color: 'from-orange-400 to-yellow-500', category: 'IaC' },
    
    // Monitoring & Logging
    { name: 'Prometheus', color: 'from-orange-500 to-red-600', category: 'Monitoring' },
    { name: 'Grafana', color: 'from-orange-400 to-red-500', category: 'Monitoring' },
    { name: 'ELK Stack', color: 'from-yellow-400 to-green-500', category: 'Monitoring' },
    
    // Programming & Scripting
    { name: 'Python', color: 'from-yellow-400 to-blue-500', category: 'Programming' },
    { name: 'Bash', color: 'from-gray-600 to-gray-800', category: 'Programming' },
    { name: 'Git', color: 'from-orange-500 to-red-500', category: 'Programming' },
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
                  As a Cloud & DevOps Engineer, I specialize in designing and implementing scalable, secure, 
                  and efficient solutions using AWS and modern DevOps practices. My skills include 
                  containerization (Docker), orchestration (Kubernetes), and automation with tools like 
                  Ansible and Terraform.
                </p>
                <p className="text-white/80 leading-relaxed mb-4">
                  I excel at building robust CI/CD pipelines, implementing Infrastructure as Code, and 
                  optimizing cloud architectures for performance, reliability, and cost-efficiency. 
                  I'm deeply passionate about automation, cloud-native technologies, and fostering 
                  seamless software delivery.
                </p>
                <p className="text-white/80 leading-relaxed">
                  Beyond work, I enjoy exploring emerging DevOps trends, contributing to open-source 
                  projects, and sharing knowledge through technical writing. I believe in continuous 
                  learning and staying updated with the latest technologies in the cloud and DevOps ecosystem.
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white text-center">
                Tech Stack & Tools
              </h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                {techStack.map((tech, index) => (
                  <div
                    key={tech.name}
                    className="tech-logo group cursor-pointer"
                    title={`${tech.category}: ${tech.name}`}
                  >
                    <div className={`w-14 h-14 rounded-lg bg-gradient-to-r ${tech.color} p-0.5 hover:scale-110 transition-all duration-300`}>
                      <div className="w-full h-full bg-slate-800/90 rounded-lg flex items-center justify-center group-hover:bg-slate-800/70 transition-all duration-300">
                        <span className="text-white font-bold text-xs text-center leading-tight">
                          {tech.name}
                        </span>
                      </div>
                    </div>
                    <p className="text-white/70 text-xs text-center mt-1 group-hover:text-white transition-colors duration-300">
                      {tech.name}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Technology Categories Summary */}
              <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <h4 className="text-blue-400 font-semibold mb-1">Cloud Platforms</h4>
                  <p className="text-white/60 text-xs">AWS, Azure, GCP</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <h4 className="text-green-400 font-semibold mb-1">Containers</h4>
                  <p className="text-white/60 text-xs">Docker, Kubernetes</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <h4 className="text-purple-400 font-semibold mb-1">Infrastructure</h4>
                  <p className="text-white/60 text-xs">Terraform, Ansible</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <h4 className="text-orange-400 font-semibold mb-1">CI/CD</h4>
                  <p className="text-white/60 text-xs">Jenkins, GitLab CI</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <h4 className="text-red-400 font-semibold mb-1">Monitoring</h4>
                  <p className="text-white/60 text-xs">Prometheus, Grafana</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <h4 className="text-yellow-400 font-semibold mb-1">Scripting</h4>
                  <p className="text-white/60 text-xs">Python, Bash</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(About);