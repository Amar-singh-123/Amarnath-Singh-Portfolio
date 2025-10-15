import React from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import TiltCard from './TiltCard';
import { motion } from 'framer-motion';

interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
}

interface ExperienceProps {
  data: ExperienceItem[];
}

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

const Experience: React.FC<ExperienceProps> = ({ data }) => {
  return (
    <section id="experience" className="py-24">
      <SectionTitle
        subtitle="Professional Journey"
        title="Work Experience"
        description="My professional journey building innovative mobile applications and leading development teams."
      />
      <div className="relative max-w-5xl mx-auto mt-16 px-4">
        <div className="absolute top-0 h-full w-0.5 bg-blue-500/30 left-5 md:left-1/2 md:-translate-x-1/2">
        </div>

        <div className="space-y-16">
          {data.map((job, index) => {
            const isRightSide = index % 2 === 0;
            const cardVariants = {
              hidden: { opacity: 0, x: isRightSide ? 50 : -50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
            };
            const mobileCardVariants = {
              hidden: { opacity: 0, x: 20 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
            }
            
            return (
              <div key={index} className={`md:grid md:grid-cols-2 md:gap-12 items-start relative`}>
                <motion.div 
                    className="absolute left-5 md:left-1/2 top-8 -translate-x-1/2 z-10"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <div className="relative flex items-center justify-center w-12 h-12 animate-float">
                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400/50 opacity-75"></span>
                     <div className="relative w-12 h-12 rounded-full bg-slate-900 border-2 border-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <Briefcase className="text-blue-400" size={24} />
                     </div>
                  </div>
                </motion.div>
                
                <motion.div
                  className={`pl-16 md:pl-0 ${isRightSide ? 'md:col-start-2' : 'md:col-start-1'}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={window.innerWidth > 768 ? cardVariants : mobileCardVariants}
                >
                  <TiltCard className="w-full">
                    <div className={`p-8 ${!isRightSide ? 'md:text-right' : 'text-left'}`}>
                      <div className={`flex items-center flex-wrap gap-x-4 gap-y-2 text-sm text-slate-400 mb-4 ${!isRightSide ? 'md:justify-end' : 'justify-start'}`}>
                          <div className="flex items-center gap-2">
                              <Calendar size={16} />
                              <span>{job.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                              <MapPin size={16} />
                              <span>{job.location}</span>
                          </div>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-1">{job.role}</h3>
                      <p className="text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 mb-4">{job.company}</p>
                      
                      <p className="text-slate-300 leading-relaxed">{job.description}</p>
                    </div>
                  </TiltCard>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;