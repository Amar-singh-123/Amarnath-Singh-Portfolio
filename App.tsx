import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { resumeData } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="bg-[#0A192F] text-[#CCD6F6] overflow-x-hidden antialiased">
      <motion.div 
        className="fixed top-0 left-0 w-full h-full z-0"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-[-20%] left-[-15%] w-[500px] h-[500px] bg-gradient-to-br from-blue-600/30 to-cyan-400/10 rounded-full filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-indigo-600/30 to-blue-500/10 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-15%] left-[10%] w-[450px] h-[450px] bg-gradient-to-br from-cyan-500/30 to-indigo-600/10 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-gradient-to-br from-blue-500/20 to-transparent rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-1000"></div>
      </motion.div>
      <style>{`
        body {
          font-family: 'Inter', sans-serif;
          color: #CCD6F6;
        }
        h1, h2, h3, h4 {
          color: #FFFFFF;
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(40px, -60px) scale(1.1); }
          66% { transform: translate(-30px, 30px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 10s infinite ease-in-out; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes background-pan {
          0% { background-position: 0% center; }
          100% { background-position: -200% center; }
        }
        .animate-background-pan {
          animation: background-pan 3s linear infinite;
        }
        @keyframes bounce-y {
          0%, 100% { transform: translateY(-25%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
          50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
        }
        .animate-bounce-y {
          animation: bounce-y 1.5s infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(-4px); }
          50% { transform: translateY(4px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
      
      <main className="relative z-10">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Hero data={resumeData} />
          <Stats />
          <Experience data={resumeData.experience} />
          <Skills skills={resumeData.skills} languages={resumeData.languages} />
          <Projects projects={resumeData.projects} />
          <Education data={resumeData.education} />
          <Contact data={resumeData} />
        </div>
      </main>
    </div>
  );
};

export default App;