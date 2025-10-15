import React from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

interface Project {
  name: string;
  description: string;
  longDescription: string;
  techStack: string;
  category: string;
  link: string;
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
  exit: { opacity: 0, y: 50, scale: 0.9, transition: { duration: 0.2 } },
};

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <motion.div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      onClick={onClose}
    >
      <motion.div
        className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-white/10 w-full max-w-3xl max-h-[90vh] overflow-y-auto relative p-6 sm:p-8 shadow-2xl flex flex-col"
        variants={modalVariants}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors z-10"
          aria-label="Close project details"
        >
          <X size={24} />
        </button>
        
        <div className="flex-shrink-0">
          <span className="text-xs font-semibold text-blue-300 bg-blue-900/40 px-3 py-1 rounded-full mb-4 inline-block">{project.category}</span>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-300">{project.name}</h2>
        </div>

        <div className="flex-grow overflow-y-auto pr-4 -mr-4 mb-6 scrollbar-thin scrollbar-thumb-slate-700/50 scrollbar-track-transparent">
          <p className="text-slate-300">{project.longDescription}</p>
        </div>

        <div className="flex-shrink-0 pt-6 border-t border-white/10">
          <h4 className="text-md font-semibold text-blue-300 mb-3">Tech Stack</h4>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.split(', ').map((tech, i) => (
              <span key={i} className="text-xs bg-slate-700/80 text-slate-300 px-2 py-1 rounded">{tech}</span>
            ))}
          </div>

          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group relative inline-flex items-center gap-2 px-6 py-3 text-white bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full transform transition-transform duration-300 hover:scale-105"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-md"></div>
            <ExternalLink size={18} className="relative" /> <span className="relative">View Project</span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;