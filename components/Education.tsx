import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Building, MapPin, Percent } from 'lucide-react';
import TiltCard from './TiltCard';

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  percentage?: string;
}

interface EducationProps {
  data: EducationItem[];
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

const Education: React.FC<EducationProps> = ({ data }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <section id="education" className="py-24">
      <SectionTitle
        subtitle="Academic Background"
        title="My Education"
        description="A summary of my academic qualifications, certifications, and educational journey."
      />
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {data.map((edu, index) => (
          <TiltCard key={index} variants={itemVariants}>
            <div className="p-8 h-full flex flex-col">
              <div className="flex-grow">
                <div className="flex items-center gap-4 mb-3">
                    <div className="p-2 bg-slate-900/50 border border-white/10 rounded-lg">
                        <GraduationCap className="text-blue-400" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                </div>
                <div className="pl-12">
                    <div className="flex items-center gap-3 text-slate-400 text-sm mb-2">
                        <Building size={16} />
                        <span>{edu.institution}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400 text-sm">
                        <MapPin size={16} />
                        <span>{edu.location}</span>
                    </div>
                </div>
              </div>
              {edu.percentage && (
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3 text-blue-300 font-semibold text-sm">
                  <Percent size={18} />
                  <span>Scored {edu.percentage}</span>
                </div>
              )}
            </div>
          </TiltCard>
        ))}
      </motion.div>
    </section>
  );
};

export default Education;