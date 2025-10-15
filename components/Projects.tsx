import React, { useState, useMemo } from 'react';
import TiltCard from './TiltCard';
import ProjectModal from './ProjectModal';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, ShoppingCart, Gamepad2, Building, GraduationCap, 
  TrendingUp, HeartPulse, UtensilsCrossed, Network as IoTIcon, Rocket 
} from 'lucide-react';

interface Project {
  name: string;
  description: string;
  longDescription: string;
  techStack: string;
  category: string;
  link: string;
}

interface ProjectsProps {
  projects: Project[];
}

const getCategoryIcon = (category: string) => {
  const iconProps = { className: "w-24 h-24 text-blue-500/10 group-hover:text-blue-500/20 transition-colors duration-300", strokeWidth: 1 };
  
  const iconContainer = (icon: React.ReactNode) => (
    <motion.div
      animate={{ 
        rotate: [0, 5, -5, 0],
        x: [0, 10, -10, 0]
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      {icon}
    </motion.div>
  )

  switch (category) {
    case 'Marketplace': return iconContainer(<Gamepad2 {...iconProps} />);
    case 'E-commerce': return iconContainer(<ShoppingCart {...iconProps} />);
    case 'Hospitality': return iconContainer(<Building {...iconProps} />);
    case 'Education': return iconContainer(<GraduationCap {...iconProps} />);
    case 'FinTech': return iconContainer(<TrendingUp {...iconProps} />);
    case 'IoT': return iconContainer(<IoTIcon {...iconProps} />);
    case 'Healthcare': return iconContainer(<HeartPulse {...iconProps} />);
    case 'Food Tech': return iconContainer(<UtensilsCrossed {...iconProps} />);
    default: return iconContainer(<Rocket {...iconProps} />);
  }
};


const SectionTitle: React.FC<{ subtitle: string; title: string; description: string }> = ({ subtitle, title, description }) => (
  <motion.div 
    className="text-center mb-16"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.5 }}
  >
    <span className="text-sm font-bold text-blue-300 border border-blue-400/30 bg-blue-900/20 px-4 py-2 rounded-full tracking-wider">{subtitle}</span>
    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-6">
      <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-300">{title}</span>
    </h2>
    <p className="max-w-3xl mx-auto text-slate-400 mt-4 text-lg">{description}</p>
  </motion.div>
);

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const categories = useMemo(() => ['All', ...Array.from(new Set(projects.map(p => p.category)))], [projects]);

  const filteredProjects = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100 }
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
  };

  return (
    <section id="projects" className="py-24">
      <SectionTitle
        subtitle="Portfolio Showcase"
        title="Featured Projects"
        description="A collection of innovative mobile applications I've built, showcasing diverse technologies and creative solutions."
      />

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 border ${
              activeFilter === category 
                ? 'bg-gradient-to-tr from-blue-500 to-cyan-400 text-white border-transparent' 
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <TiltCard 
              key={project.name} 
              variants={itemVariants} 
              exit="exit" 
              layout
              className="flex flex-col cursor-pointer overflow-hidden"
              onClick={() => setSelectedProject(project)}
            >
               <div className="absolute inset-0 flex items-center justify-center">
                  {getCategoryIcon(project.category)}
               </div>
              <div className="relative p-6 h-full flex flex-col bg-slate-900/60 backdrop-blur-sm">
                <span className="text-xs font-semibold text-blue-300 bg-blue-900/40 px-3 py-1 rounded-full self-start mb-4 z-10">{project.category}</span>
                <h3 className="text-xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 z-10">{project.name}</h3>
                <p className="text-slate-400 text-sm flex-grow mb-4 z-10">{project.description}</p>
                <div className="z-10 mt-auto">
                  <h4 className="text-sm font-semibold text-blue-300 mb-2">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.split(', ').map((tech, i) => (
                      <span key={i} className="text-xs bg-slate-700/80 text-slate-300 px-2 py-1 rounded">{tech}</span>
                    ))}
                  </div>
                </div>
                 <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-6">
                    <div className="flex items-center gap-2 text-blue-300 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <span className="text-sm font-semibold">View Details</span>
                        <ArrowRight size={16} />
                    </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;