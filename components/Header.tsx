import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = ['Experience', 'Skills', 'Projects', 'Education', 'Contact'];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      let currentSection = '';
      navLinks.forEach(link => {
        const section = document.getElementById(link.toLowerCase());
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = link;
          }
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const scrollToSection = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/60 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Amarnath Singh</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navLinks.map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollToSection(link)}
                    className={`relative px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                      activeSection === link 
                        ? 'text-white' 
                        : 'text-slate-400 hover:text-blue-300'
                    }`}
                  >
                    {link}
                    {activeSection === link && (
                       <motion.div
                          className="absolute bottom-1.5 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-300"
                          layoutId="active-nav-underline"
                        />
                    )}
                  </button>
                ))}
              </div>
            </div>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="group relative hidden md:block px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full transform transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-md"></div>
              <span className="relative">Let's Talk</span>
            </a>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(true)} className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                <span className="sr-only">Open main menu</span>
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/80 backdrop-blur-lg z-[100] md:hidden"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-slate-900 shadow-xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Menu</h2>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10">
                  <span className="sr-only">Close menu</span>
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollToSection(link)}
                    className={`text-left text-lg p-3 rounded-md transition-colors duration-300 ${
                      activeSection === link 
                        ? 'text-white bg-blue-500/20' 
                        : 'text-slate-300 hover:bg-white/5 hover:text-blue-300'
                    }`}
                  >
                    {link}
                  </button>
                ))}
                <div className="border-t border-white/10 pt-4 mt-4">
                  <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="w-full text-center group relative flex items-center justify-center px-5 py-3 text-lg font-medium text-white bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full transform transition-all duration-300 hover:scale-105">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-md"></div>
                    <span className="relative">Let's Talk</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;