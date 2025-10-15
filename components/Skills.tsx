import React from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, CodeXml, Paintbrush, Code, Server, Database, Cloud, Network, 
  GitMerge, Palette, MessageSquare, Briefcase 
} from 'lucide-react';
import TiltCard from './TiltCard';

interface SkillsProps {
  skills: string[];
  languages: string[];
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

const SkillBadge: React.FC<{ icon: React.ReactNode; name: string; index: number }> = ({ icon, name, index }) => (
  <TiltCard
    className="h-full"
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    }}
    transition={{ delay: index * 0.05 }}
  >
    <div className="flex flex-col items-center justify-center text-center p-6 h-full">
        <div className="text-blue-300 mb-3">{icon}</div>
        <span className="text-slate-300 font-medium text-sm leading-tight">{name}</span>
    </div>
  </TiltCard>
);

const Skills: React.FC<SkillsProps> = ({ skills, languages }) => {
  const skillData = [
    { name: "Flutter Application Development", category: "Mobile & Frontend", icon: <Smartphone size={32} /> },
    { name: "Android Application Development", category: "Mobile & Frontend", icon: <Smartphone size={32} /> },
    { name: "DART", category: "Mobile & Frontend", icon: <Code size={32} /> },
    { name: "KOTLIN", category: "Mobile & Frontend", icon: <Code size={32} /> },
    { name: "HTML", category: "Mobile & Frontend", icon: <CodeXml size={32} /> },
    { name: "CSS", category: "Mobile & Frontend", icon: <Paintbrush size={32} /> },
    { name: "JavaScript", category: "Mobile & Frontend", icon: <Code size={32} /> },
    
    { name: "Laravel Api Development", category: "Backend & Database", icon: <Server size={32} /> },
    { name: "PHP", category: "Backend & Database", icon: <Code size={32} /> },
    { name: "Python", category: "Backend & Database", icon: <Code size={32} /> },
    { name: "Firebase Integration", category: "Backend & Database", icon: <Cloud size={32} /> },
    { name: "REST API integration", category: "Backend & Database", icon: <Network size={32} /> },
    { name: "MYSQL", category: "Backend & Database", icon: <Database size={32} /> },

    { name: "State Management (GetX, Bloc)", category: "Core Competencies", icon: <GitMerge size={32} /> },
    { name: "UI/UX Implementation", category: "Core Competencies", icon: <Palette size={32} /> },
    { name: "English Communication", category: "Core Competencies", icon: <MessageSquare size={32} /> },
  ];
  
  const combinedSkills = [...skills, ...languages];

  const categorizedSkills = {
    "Mobile & Frontend": skillData.filter(s => s.category === "Mobile & Frontend" && combinedSkills.includes(s.name)),
    "Backend & Database": skillData.filter(s => s.category === "Backend & Database" && combinedSkills.includes(s.name)),
    "Core Competencies": skillData.filter(s => s.category === "Core Competencies" && combinedSkills.includes(s.name)),
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  return (
    <section id="skills" className="py-24">
      <SectionTitle
        subtitle="Technical Expertise"
        title="Skills & Technologies"
        description="A comprehensive toolkit of technologies and skills I use to build exceptional mobile applications."
      />
      <div className="space-y-16">
        {Object.entries(categorizedSkills).map(([category, skillsList]) => (
          skillsList.length > 0 && (
            <motion.div 
              key={category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={containerVariants}
            >
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-slate-200">
                <motion.div
                  animate={{ y: [-2, 2, -2] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Briefcase size={24} className="text-blue-400" /> 
                </motion.div>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-300">{category}</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {skillsList.map((skill, index) => (
                  <SkillBadge 
                    key={skill.name} 
                    icon={skill.icon} 
                    name={skill.name.replace(" (GetX, Bloc)", "")} 
                    index={index} 
                  />
                ))}
              </div>
            </motion.div>
          )
        ))}
      </div>
    </section>
  );
};

export default Skills;