import React, { useEffect, memo } from 'react';
import { gsap } from 'gsap';
import { useOptimizedInView } from '../hooks/useOptimizedInView';
import { GraduationCap, Award, ExternalLink, Calendar } from 'lucide-react';

const Education: React.FC = () => {
  const { ref, inView } = useOptimizedInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const education = [
    {
      degree: "M.Tech (Masters of Technology)",
      institution: "MKSSS's Cummins College of Engineering for Women, Pune",
      year: "2024-Present",
      description: "Pursuing advanced studies in technology with focus on emerging technologies, research methodologies, and specialized engineering applications.",
      status: "Pursuing"
    },
    {
      degree: "B.E. in Electronics and Telecommunication",
      institution: "Bharati Vidyapeeth's College of Engineering for Women, Pune",
      year: "2020-2024",
      description: "Comprehensive study of electronics, telecommunications, signal processing, and embedded systems with practical applications in modern technology.",
      status: "Completed"
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Gramin Polytechnic Vishunpuri, Nanded",
      year: "2017-2020",
      description: "Foundation studies in computer engineering, programming fundamentals, database systems, and software development principles.",
      status: "Completed"
    }
  ];

  const certifications = [
    {
      name: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2024",
      credentialId: "Pursuing",
      link: "#"
    },
    {
      name: "Docker Fundamentals",
      issuer: "Docker Inc.",
      year: "2024",
      credentialId: "Self-Study",
      link: "#"
    },
    {
      name: "Kubernetes Basics",
      issuer: "Cloud Native Computing Foundation",
      year: "2024",
      credentialId: "In Progress",
      link: "#"
    },
    {
      name: "DevOps Foundation",
      issuer: "DevOps Institute",
      year: "2024",
      credentialId: "Learning Path",
      link: "#"
    }
  ];

  useEffect(() => {
    if (inView) {
      const tl = gsap.timeline();
      
      tl.from('.education-card', {
        x: -100,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.2
      })
      .from('.cert-card', {
        x: 100,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1
      }, "-=0.4");
    }
  }, [inView]);

  return (
    <section id="education" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
        <div className="absolute inset-0 pattern-circles"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Education & Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <div className="flex items-center mb-8">
                <GraduationCap className="text-blue-400 mr-3" size={32} />
                <h3 className="text-2xl font-bold text-white">Education</h3>
              </div>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div
                    key={index}
                    className="education-card bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-white mb-2">
                          {edu.degree}
                        </h4>
                        <p className="text-blue-400 font-semibold">
                          {edu.institution}
                        </p>
                      </div>
                      <div className="flex items-center text-white/60">
                        <Calendar size={16} className="mr-2" />
                        <span>{edu.year}</span>
                      </div>
                    </div>
                    <p className="text-white/70 mb-3">
                      {edu.description}
                    </p>
                    <div className={`text-sm font-semibold ${edu.status === 'Pursuing' ? 'text-blue-400' : 'text-green-400'}`}>
                      Status: {edu.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center mb-8">
                <Award className="text-purple-400 mr-3" size={32} />
                <h3 className="text-2xl font-bold text-white">Certifications</h3>
              </div>

              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="cert-card bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all duration-300 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors duration-300">
                          {cert.name}
                        </h4>
                        <p className="text-white/60 text-sm mb-1">
                          {cert.issuer}
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-white/50">
                          <span>Issued: {cert.year}</span>
                          <span>ID: {cert.credentialId}</span>
                        </div>
                      </div>
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-4 p-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300"
                      >
                        <ExternalLink size={16} className="text-blue-400" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl border border-blue-500/20">
                <p className="text-white/80 text-sm">
                  <strong>Note:</strong> Currently pursuing professional certifications in cloud computing and DevOps technologies 
                  to complement my academic background and enhance my technical expertise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Education);