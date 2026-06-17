import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, ChevronRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useSoundEffect } from '../hooks/useSoundEffect';
import { cn } from '../utils/cn';

const projectsData = [
  {
    id: 1,
    title: 'HealthEase',
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
    tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    description:
        'Healthcare platform for managing doctors, appointments, and patient interactions.',
    features: [
      'Doctor Management',
      'Appointment Booking',
      'Admin Dashboard'
    ],
  },
  {
    id: 2,
    title: 'Medical Store',
    category: 'E-Commerce',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    tags: ['Laravel', 'Stripe', 'MySQL'],
    description:
        'Online medical store with product catalog, shopping cart, and secure payment integration.',
    features: [
      'Product Management',
      'Shopping Cart',
      'Stripe Payments'
    ],
  },
  {
    id: 3,
    title: 'Doctor Appointment System',
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
    tags: ['Laravel', 'PHP', 'MySQL'],
    description:
        'Complete appointment booking system for doctors and patients.',
    features: [
      'Appointment Scheduling',
      'Patient Records',
      'Doctor Dashboard'
    ],
  },
  {
    id: 4,
    title: 'E-Commerce Website',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4',
    tags: ['PHP', 'MySQL', 'JavaScript'],
    description:
        'Online shopping platform with user authentication and product management.',
    features: [
      'User Authentication',
      'Product Search',
      'Order Management'
    ],
  }
];

const categories = ['All', 'Frontend', 'Full Stack', 'Dashboard', 'AI'];

const ProjectCard = ({ project, onClick, index }) => {
  const { playHover } = useSoundEffect();
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    setRotateX(yPct * 20);
    setRotateY(xPct * -20);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      onMouseEnter={playHover}
      className="group cursor-none perspective-1000"
    >
      <motion.div
        animate={{ rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 300, damping: 30, mass: 0.5 }}
        className="relative w-full h-[400px] rounded-3xl overflow-hidden glass-card border border-border bg-card transform-style-3d shadow-xl"
      >
        {/* Image */}
        <div className="absolute inset-0 w-full h-[60%] overflow-hidden">
          <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        </div>

        {/* Content */}
        <div className="absolute bottom-0 w-full h-[40%] p-6 flex flex-col justify-between bg-card/80 backdrop-blur-xl border-t border-border translate-z-10">
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-2xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                {project.category}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tags.map((tag, i) => (
                <span key={i} className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const { playClick, playHover } = useSoundEffect();

  const filteredProjects = projectsData.filter(p => filter === 'All' || p.category === filter);

  return (
    <section id="projects" className="relative w-full min-h-screen py-32 px-6 max-w-7xl mx-auto">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
            Featured  <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-md text-lg">
            A collection of projects demonstrating my skills in full stack web development, problem solving, and modern technologies.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { playClick(); setFilter(cat); }}
              onMouseEnter={playHover}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                filter === cat 
                  ? "bg-foreground text-background shadow-lg" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project, i) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={i} 
              onClick={(p) => { playClick(); setSelectedProject(p); }} 
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-background/80 backdrop-blur-xl"
            onClick={() => { playClick(); setSelectedProject(null); }}
          >
            <motion.div
              layoutId={`card-${selectedProject.id}`}
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
              <button
                onClick={() => { playClick(); setSelectedProject(null); }}
                onMouseEnter={playHover}
                className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors"
              >
                <X size={20} />
              </button>

              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col overflow-y-auto">
                <span className="text-primary font-medium text-sm tracking-wider uppercase mb-2">{selectedProject.category}</span>
                <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">{selectedProject.title}</h3>
                
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="mb-8">
                  <h4 className="text-lg font-semibold mb-3 flex items-center"><ChevronRight className="w-5 h-5 text-primary mr-1" /> Key Features</h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/50 mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex gap-4">
                  <a href="#" className="flex-1 flex items-center justify-center py-3 bg-foreground text-background rounded-xl font-medium hover:opacity-90 transition-opacity">
                    <ExternalLink size={18} className="mr-2" /> Live Demo
                  </a>
                  <a href="#" className="flex-1 flex items-center justify-center py-3 bg-muted text-foreground rounded-xl font-medium hover:bg-muted/80 transition-colors">
                    <FaGithub size={18} className="mr-2" /> Source
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
