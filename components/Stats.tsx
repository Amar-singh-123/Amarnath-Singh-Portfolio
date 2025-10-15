import React from 'react';
import TiltCard from './TiltCard';
import { motion } from 'framer-motion';

const statsData = [
  { value: "3+", label: "Years Experience", description: "Building innovative solutions" },
  { value: "10+", label: "Projects Built", description: "From concept to deployment" },
  { value: "8+", label: "Technologies", description: "Modern tech stack mastery" }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

const Stats: React.FC = () => {
  return (
    <section className="py-24">
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {statsData.map((stat, index) => (
          <TiltCard key={index} variants={itemVariants}>
            <div className="p-8 text-center">
              <h3 className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-blue-300 to-blue-400 mb-2">{stat.value}</h3>
              <p className="text-xl font-semibold text-white">{stat.label}</p>
              <p className="text-slate-400 mt-1">{stat.description}</p>
            </div>
          </TiltCard>
        ))}
      </motion.div>
    </section>
  );
};

export default Stats;
