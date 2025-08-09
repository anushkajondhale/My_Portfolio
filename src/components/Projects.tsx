import React, { useEffect, memo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useOptimizedInView } from '../hooks/useOptimizedInView';
import { ExternalLink, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Projects: React.FC = () => {
  const { ref, inView } = useOptimizedInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const projects = [
    {
      title: "Ansible Cluster in Docker & Kubernetes",
      description: "Created an Ansible Cluster in Docker Container & Kubernetes Pod environment. Setup Ansible Master and Nodes manually in Docker containers and inside a Kubernetes Pod environment for automation testing.",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Ansible", "Docker", "Kubernetes", "DevOps", "Automation"],
      github: "https://github.com/anushkajondhale/Ansible-Cluster-",
      demo: "https://github.com/anushkajondhale/Ansible-Cluster-"
    },
    {
      title: "Machine Learning Project",
      description: "Comprehensive machine learning project demonstrating data analysis, model training, and deployment using Python. Includes data preprocessing, feature engineering, and model evaluation.",
      image: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Python", "Machine Learning", "Data Analysis", "Jupyter", "Scikit-learn"],
      github: "https://github.com/anushkajondhale/ML_Project",
      demo: "https://github.com/anushkajondhale/ML_Project"
    },
    {
      title: "Emotion Detection Deep Learning Project",
      description: "Deep learning project for emotion detection using neural networks. Built with TensorFlow/Keras for real-time emotion recognition from facial expressions with high accuracy.",
      image: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Deep Learning", "TensorFlow", "Computer Vision", "Jupyter", "Neural Networks"],
      github: "https://github.com/anushkajondhale/Emotion_detection_DLproject",
      demo: "https://github.com/anushkajondhale/Emotion_detection_DLproject"
    },
    {
      title: "Contact Manager Web Application",
      description: "Full-stack web application for contact management with responsive design. Features include contact CRUD operations, search functionality, and modern web technologies.",
      image: "https://images.pexels.com/photos/1181678/pexels-photo-1181678.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["HTML", "CSS", "JavaScript", "Web Development", "Frontend"],
      github: "https://github.com/anushkajondhale/contact-manager-project",
      demo: "https://github.com/anushkajondhale/contact-manager-project"
    }
  ];

  useEffect(() => {
    if (inView) {
      gsap.from('.project-card', {
        y: 100,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.2
      });
    }
  }, [inView]);

  return (
    <section id="projects" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="absolute inset-0 pattern-large-circles"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto rounded-full"></div>
            <p className="text-white/70 mt-6 text-lg max-w-2xl mx-auto">
              Here are some of my recent DevOps and cloud infrastructure projects that showcase my expertise in building scalable, secure, and efficient solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="project-card group bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-white/70 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 text-sm rounded-full border border-blue-500/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors duration-300"
                    >
                      <Github size={18} />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors duration-300"
                    >
                      <ExternalLink size={18} />
                      <span>Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Projects);