'use client'

import { useState, useEffect } from 'react';
import { X, ArrowUpRight, Mail, Phone } from 'lucide-react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const projects = [
    { 
      id: 1, 
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=90",
      title: "Modern Luxury Villa",
      location: "Jakarta",
      category: "ARCHITECTURE",
      year: "2024"
    },
    { 
      id: 2, 
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=90",
      title: "Contemporary Living",
      location: "Bali",
      category: "INTERIOR",
      year: "2024"
    },
    { 
      id: 3, 
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=90",
      title: "Minimalist Residence",
      location: "Bandung",
      category: "ARCHITECTURE",
      year: "2023"
    },
    { 
      id: 4, 
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=90",
      title: "Executive Office",
      location: "Jakarta",
      category: "INTERIOR",
      year: "2023"
    },
    { 
      id: 5, 
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=90",
      title: "Tropical House",
      location: "Bali",
      category: "ARCHITECTURE",
      year: "2024"
    },
    { 
      id: 6, 
      image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600&q=90",
      title: "Luxury Bathroom",
      location: "Surabaya",
      category: "INTERIOR",
      year: "2023"
    },
    { 
      id: 7, 
      image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=1600&q=90",
      title: "Urban Apartment",
      location: "Jakarta",
      category: "INTERIOR",
      year: "2024"
    },
    { 
      id: 8, 
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=90",
      title: "Glass House",
      location: "Bogor",
      category: "ARCHITECTURE",
      year: "2023"
    },
    { 
      id: 9, 
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=90",
      title: "Scandinavian Interior",
      location: "Jakarta",
      category: "INTERIOR",
      year: "2024"
    },
    { 
      id: 10, 
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=90",
      title: "Contemporary Villa",
      location: "Bali",
      category: "ARCHITECTURE",
      year: "2023"
    },
    { 
      id: 11, 
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=90",
      title: "Modern Kitchen",
      location: "Bandung",
      category: "INTERIOR",
      year: "2024"
    },
    { 
      id: 12, 
      image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1600&q=90",
      title: "Mountain Retreat",
      location: "Bogor",
      category: "ARCHITECTURE",
      year: "2023"
    },
    { 
      id: 13, 
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=90",
      title: "Eco Residence",
      location: "Bandung",
      category: "ARCHITECTURE",
      year: "2024"
    },
    { 
      id: 14, 
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&q=90",
      title: "Minimalist Bedroom",
      location: "Jakarta",
      category: "INTERIOR",
      year: "2024"
    },
    { 
      id: 15, 
      image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1600&q=90",
      title: "Industrial Loft",
      location: "Surabaya",
      category: "INTERIOR",
      year: "2023"
    },
    { 
      id: 16, 
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600&q=90",
      title: "Beach House",
      location: "Bali",
      category: "ARCHITECTURE",
      year: "2024"
    },
    { 
      id: 17, 
      image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1600&q=90",
      title: "Studio Apartment",
      location: "Jakarta",
      category: "INTERIOR",
      year: "2023"
    },
    { 
      id: 18, 
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=90",
      title: "Zen Garden House",
      location: "Bogor",
      category: "ARCHITECTURE",
      year: "2024"
    },
    { 
      id: 19, 
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=90",
      title: "Penthouse Suite",
      location: "Jakarta",
      category: "INTERIOR",
      year: "2024"
    },
    { 
      id: 20, 
      image: "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=1600&q=90",
      title: "Hillside Villa",
      location: "Bandung",
      category: "ARCHITECTURE",
      year: "2023"
    },
    { 
      id: 21, 
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=90",
      title: "Master Suite",
      location: "Bali",
      category: "INTERIOR",
      year: "2024"
    },
    { 
      id: 22, 
      image: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=1600&q=90",
      title: "Urban Townhouse",
      location: "Surabaya",
      category: "ARCHITECTURE",
      year: "2023"
    },
    { 
      id: 23, 
      image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=1600&q=90",
      title: "Designer Kitchen",
      location: "Jakarta",
      category: "INTERIOR",
      year: "2024"
    },
    { 
      id: 24, 
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=90",
      title: "Lake House",
      location: "Bogor",
      category: "ARCHITECTURE",
      year: "2023"
    }
  ];

  const filteredProjects = activeFilter === 'ALL' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="bg-stone-50 text-stone-900 min-h-screen relative overflow-x-hidden">
      {/* Navigation with glassmorphism */}
      <nav 
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-1000 border-b border-transparent"
        style={{
          backgroundColor: scrollY > 50 ? 'rgba(250, 250, 250, 0.7)' : 'transparent',
          backdropFilter: scrollY > 50 ? 'blur(20px) saturate(180%)' : 'none',
          borderBottomColor: scrollY > 50 ? 'rgba(120, 113, 108, 0.1)' : 'transparent'
        }}
      >
        <div className="max-w-[1800px] mx-auto px-8 lg:px-20 py-6 flex justify-between items-center">
          <a 
            href="#" 
            className="text-xs tracking-[0.35em] font-light relative group"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            ARKI-LAB
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-stone-900 transition-all duration-500 group-hover:w-full" />
          </a>
          
          <div className="flex gap-12 items-center text-[10px] tracking-[0.3em] font-light">
            <a 
              href="#work" 
              className="hidden lg:block hover:opacity-40 transition-all duration-500 relative group"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              WORK
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-stone-900 transition-all duration-500 group-hover:w-full" />
            </a>
            <a 
              href="#contact" 
              className="hover:opacity-40 transition-all duration-500 relative group"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              CONTACT
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-stone-900 transition-all duration-500 group-hover:w-full" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero with Parallax */}
      <section className="min-h-screen flex items-center justify-center px-8 lg:px-20 pt-24 pb-20 relative">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-stone-100/30 to-stone-50 opacity-50" />
        
        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <div 
            className="text-center mb-20"
            style={{
              opacity: 1 - scrollY / 800,
              transform: `translateY(${scrollY * 0.3}px)`
            }}
          >
            <div className="overflow-hidden mb-6">
              <div 
                className="animate-slideUp"
                style={{ animationDelay: '0.2s' }}
              >
                <p className="text-[10px] tracking-[0.4em] text-stone-400 mb-4 font-light">EST. 2014</p>
              </div>
            </div>
            
            <div className="overflow-hidden mb-4">
              <h1 
                className="text-[clamp(2rem,5vw,4rem)] font-extralight tracking-[-0.03em] leading-[0.9] animate-slideUp"
                style={{ animationDelay: '0.4s' }}
              >
                : ARCHITECTURE & INTERIOR
              </h1>
            </div>
            
            <div className="overflow-hidden">
              <div 
                className="animate-slideUp"
                style={{ animationDelay: '0.6s' }}
              >
                <div className="w-12 h-[0.5px] bg-stone-300 mx-auto mb-8 mt-8" />
                <p className="text-stone-500 text-xs tracking-[0.2em] max-w-2xl mx-auto leading-relaxed font-light">
                  Formed in 2014, Studio Arki-lab is an architecture & interior, design & build studio with wide and varied experiences. We believe the success of a project to be attributed to the strength of the firm's design vision, a collaborative approach and responsiveness to both client and place.
                </p>
              </div>
            </div>
          </div>

          {/* Featured Image with enhanced hover */}
          <div 
            className="relative h-[65vh] overflow-hidden group rounded-sm cursor-pointer shadow-2xl shadow-stone-300/50"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            onClick={() => setSelectedProject(projects[0])}
          >
            <img 
              src={projects[0].image}
              alt={projects[0].title}
              className="w-full h-full object-cover transition-all duration-[2000ms] ease-out group-hover:scale-[1.03]"
              style={{ filter: 'grayscale(0.2) contrast(1.05)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-all duration-1000" />
            <div className="absolute bottom-10 left-10 right-10 text-white opacity-0 group-hover:opacity-100 transition-all duration-1000 transform translate-y-6 group-hover:translate-y-0">
              <p className="text-[9px] tracking-[0.35em] mb-2 font-light">{projects[0].category} · {projects[0].location}</p>
              <h3 className="text-2xl font-extralight tracking-tight">{projects[0].title}</h3>
            </div>
            
            {/* Corner accent */}
            <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-white/0 group-hover:border-white/30 transition-all duration-1000" />
          </div>
        </div>
      </section>

      {/* Portfolio Grid with stagger animation */}
      <section id="work" className="py-32 px-8 lg:px-20 bg-white relative">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-20 text-center">
            <h2 className="text-4xl font-extralight mb-3 tracking-tight">Selected Works</h2>
            <p className="text-[10px] tracking-[0.3em] text-stone-400 mb-12">PORTFOLIO</p>
            
            <div className="flex justify-center gap-12 text-[10px] tracking-[0.3em] font-light">
              {['ALL', 'ARCHITECTURE', 'INTERIOR'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className={`pb-2 transition-all duration-700 relative ${
                    activeFilter === filter 
                      ? 'text-stone-900' 
                      : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  {filter}
                  <span 
                    className={`absolute bottom-0 left-0 h-[1px] bg-stone-900 transition-all duration-700 ${
                      activeFilter === filter ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Bento Grid - No Empty Space Layout */}
          <div className="grid grid-cols-12 gap-3 auto-rows-[200px]">
            {filteredProjects.map((project, index) => {
              // Pattern yang benar-benar TIDAK ADA SPACE KOSONG
              const patterns = [
                'col-span-12 md:col-span-4 row-span-2',  // 0
                'col-span-12 md:col-span-4 row-span-2',  // 1
                'col-span-12 md:col-span-4 row-span-2',  // 2
                'col-span-12 md:col-span-8 row-span-2',  // 3
                'col-span-12 md:col-span-4 row-span-2',  // 4
                'col-span-12 md:col-span-6 row-span-2',  // 5
                'col-span-12 md:col-span-6 row-span-2',  // 6
                'col-span-12 md:col-span-4 row-span-2',  // 7
                'col-span-12 md:col-span-4 row-span-2',  // 8
                'col-span-12 md:col-span-4 row-span-2',  // 9
                'col-span-12 md:col-span-8 row-span-2',  // 10
                'col-span-12 md:col-span-4 row-span-2',  // 11
                'col-span-12 md:col-span-5 row-span-2',  // 12
                'col-span-12 md:col-span-7 row-span-2',  // 13
                'col-span-12 md:col-span-6 row-span-2',  // 14
                'col-span-12 md:col-span-6 row-span-2',  // 15
                'col-span-12 md:col-span-4 row-span-2',  // 16
                'col-span-12 md:col-span-4 row-span-2',  // 17
                'col-span-12 md:col-span-4 row-span-2',  // 18
                'col-span-12 md:col-span-7 row-span-2',  // 19
                'col-span-12 md:col-span-5 row-span-2',  // 20
                'col-span-12 md:col-span-6 row-span-2',  // 21
                'col-span-12 md:col-span-6 row-span-2',  // 22
                'col-span-12 md:col-span-12 row-span-2', // 23
              ];
              
              return (
                <div 
                  key={project.id}
                  className={`group relative overflow-hidden bg-stone-100 rounded-sm cursor-pointer shadow-lg shadow-stone-200/50 hover:shadow-2xl hover:shadow-stone-300/80 transition-all duration-700 hover:-translate-y-1 ${patterns[index % patterns.length]}`}
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${index * 0.08}s both`
                  }}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  onClick={() => setSelectedProject(project)}
                >
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-[2000ms] ease-out group-hover:scale-110 group-hover:rotate-1"
                    style={{ filter: 'grayscale(0.2) contrast(1.1) brightness(0.95)' }}
                  />
                  
                  {/* Multi-layer gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/10 to-black/30 opacity-0 group-hover:opacity-100 transition-all duration-1000" />
                  
                  {/* Content with enhanced animation */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-8 group-hover:translate-y-0">
                    <div className="transform transition-all duration-700 delay-75">
                      <p className="text-[8px] tracking-[0.4em] text-white/90 mb-3 font-light uppercase">
                        {project.category} · {project.location} · {project.year}
                      </p>
                      <h3 className="text-xl md:text-2xl font-extralight tracking-tight text-white mb-2 leading-tight">
                        {project.title}
                      </h3>
                      <div className="w-12 h-[0.5px] bg-white/50" />
                    </div>
                  </div>
                  
                  {/* Enhanced icon */}
                  <div className="absolute top-6 right-6 w-10 h-10 border border-white/0 group-hover:border-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 backdrop-blur-md bg-white/10 group-hover:scale-110">
                    <ArrowUpRight size={16} className="text-white transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500" />
                  </div>
                  
                  {/* Corner accents - all corners */}
                  <div className="absolute top-0 left-0 w-20 h-20 border-t border-l border-white/0 group-hover:border-white/20 transition-all duration-1000" />
                  <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-white/0 group-hover:border-white/20 transition-all duration-1000 delay-100" />
                  
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1500" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact - Ultra Minimalist */}
      <section id="contact" className="py-24 px-8 lg:px-20 bg-gradient-to-b from-white to-stone-50 relative">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-stone-200 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-stone-100 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-[900px] mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extralight mb-3 tracking-tight">Let's Collaborate</h2>
            <div className="w-12 h-[0.5px] bg-stone-300 mx-auto mb-4" />
            <p className="text-[9px] tracking-[0.35em] text-stone-400">GET IN TOUCH</p>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
            <a 
              href="mailto:admin@arki-lab.com"
              className="group flex items-center gap-4 px-8 py-4 bg-white/50 backdrop-blur-sm border border-stone-200/50 rounded-sm hover:border-stone-900/20 hover:bg-white transition-all duration-700 shadow-sm hover:shadow-md"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Mail size={16} className="text-stone-400 group-hover:text-stone-900 transition-colors duration-500" />
              <div className="flex flex-col">
                <span className="text-[9px] tracking-[0.3em] text-stone-400 mb-1">EMAIL</span>
                <span className="text-sm font-light text-stone-700">admin@arki-lab.com</span>
              </div>
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-1 group-hover:translate-y-0 text-stone-900" />
            </a>
            
            <a 
              href="tel:+628189764949"
              className="group flex items-center gap-4 px-8 py-4 bg-white/50 backdrop-blur-sm border border-stone-200/50 rounded-sm hover:border-stone-900/20 hover:bg-white transition-all duration-700 shadow-sm hover:shadow-md"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Phone size={16} className="text-stone-400 group-hover:text-stone-900 transition-colors duration-500" />
              <div className="flex flex-col">
                <span className="text-[9px] tracking-[0.3em] text-stone-400 mb-1">PHONE</span>
                <span className="text-sm font-light text-stone-700">+62 818 97 6494</span>
              </div>
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-1 group-hover:translate-y-0 text-stone-900" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 lg:px-20 border-t border-stone-200 bg-white">
        <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs tracking-[0.35em] font-light">ARKI-LAB</div>
          <div className="text-[10px] tracking-[0.25em] text-stone-400 font-light">
            © 2025 ALL RIGHTS RESERVED
          </div>
        </div>
      </footer>

      {/* Modal with better animation */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 bg-black/96 backdrop-blur-3xl flex items-center justify-center p-8 animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <button 
            className="absolute top-8 right-8 w-12 h-12 border border-white/20 hover:border-white hover:rotate-180 transition-all duration-700 flex items-center justify-center group rounded-full backdrop-blur-sm bg-white/5"
            onClick={() => setSelectedProject(null)}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <X size={20} className="text-white group-hover:scale-110 transition-transform duration-500" />
          </button>
          
          <div className="max-w-[1200px] w-full animate-zoomIn">
            <div className="mb-8 text-center">
              <p className="text-[10px] tracking-[0.35em] text-white/60 mb-4 font-light">
                {selectedProject.category} · {selectedProject.location} · {selectedProject.year}
              </p>
              <h3 className="text-3xl font-extralight tracking-tight text-white mb-2">{selectedProject.title}</h3>
              <div className="w-12 h-[0.5px] bg-white/30 mx-auto" />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm shadow-2xl">
              <img 
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
                style={{ filter: 'grayscale(0.1) contrast(1.05)' }}
              />
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(60px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-slideUp {
          animation: slideUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
        
        .animate-zoomIn {
          animation: zoomIn 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        * {
          cursor: auto !important;
        }
      `}</style>
    </div>
  );
}