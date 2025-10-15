import React from 'react';
import { Mail, Phone, Linkedin, FileText, Smartphone, Code, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  data: {
    name: string;
    title: string;
    email: string;
    phone: string;
    linkedin: string;
  }
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
};

const imageContainerVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 100, delay: 0.5 } },
}


const Hero: React.FC<HeroProps> = ({ data }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        <motion.div 
          className="space-y-6 text-center md:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent animate-background-pan" style={{ backgroundSize: '200% auto' }}>{data.name}</span>
          </motion.h1>

          <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl text-slate-300">{data.title}</motion.h2>
          <motion.p variants={itemVariants} className="text-slate-400">
            Passionate Flutter developer building innovative, scalable, and high-performance mobile applications with modern UI/UX design principles.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex items-center justify-center md:justify-start gap-4 flex-wrap">
            <a href={`mailto:${data.email}`} className="group relative flex items-center gap-2 px-6 py-3 text-white bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full transform transition-all duration-300 hover:scale-105">
               <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-md"></div>
               <Mail size={20} className="relative"/> <span className="relative">Get In Touch</span>
            </a>
            <button className="flex items-center gap-2 px-6 py-3 text-white bg-white/5 border border-white/20 rounded-full backdrop-blur-sm hover:bg-white/10 transform transition-all duration-300">
              <FileText size={20} /> View Resume
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="flex justify-center md:justify-start space-x-6 pt-4">
            <a href={`https://${data.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-300 transition-colors">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${data.email}`} className="text-slate-400 hover:text-blue-300 transition-colors">
              <Mail size={24} />
            </a>
            <a href={`tel:${data.phone}`} className="text-slate-400 hover:text-blue-300 transition-colors">
              <Phone size={24} />
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 mx-auto"
          variants={imageContainerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            className="absolute -inset-2 bg-gradient-to-br from-blue-600 via-cyan-400 to-indigo-600 rounded-full blur-2xl"
            animate={{ opacity: [0.5, 0.7, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          ></motion.div>
          
          <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '10s' }}>
             <motion.div 
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/20"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: 'spring' }}
              >
                  <Smartphone className="text-cyan-300" size={32}/>
              </motion.div>
          </div>
          <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '10s', animationDirection: 'reverse' }}>
             <motion.div 
                className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/2 w-16 h-16 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/20"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: 'spring' }}
              >
                  <Code className="text-blue-300" size={32}/>
              </motion.div>
          </div>

          <img
            src="https://lh3.googleusercontent.com/a/ACg8ocLLu8mIlR14THbihmTvEA9tZDbTxqvkjImzszel0laS_Y352dY=s792-c"
            alt="Amarnath Singh"
            className="relative w-full h-full rounded-full object-cover border-4 border-slate-900/50 shadow-2xl"
          />
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <div className="animate-bounce-y text-slate-500">
           <ArrowDown size={24} />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;