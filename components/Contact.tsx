import React, { useRef, MouseEvent } from 'react';
import { Mail, Phone, Linkedin, ArrowUp, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ContactProps {
  data: {
    email: string;
    phone: string;
    linkedin: string;
    name: string;
  }
}

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: 'spring',
      stiffness: 100,
      staggerChildren: 0.2 
    } 
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const ContactLink: React.FC<{ href: string; icon: React.ReactNode; title: string; detail: string; }> = ({ href, icon, title, detail }) => (
    <motion.a 
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link relative block p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
        variants={itemVariants}
    >
        <div className="flex items-center gap-5 transition-transform duration-300 group-hover/link:translate-x-1">
            <div className="text-blue-300 bg-slate-900/50 p-3 rounded-lg border border-white/10">
                {icon}
            </div>
            <div>
                <h4 className="font-semibold text-white">{title}</h4>
                <p className="text-sm text-slate-400">{detail}</p>
            </div>
            <ArrowRight size={20} className="absolute top-1/2 -translate-y-1/2 right-6 text-slate-500 opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300" />
        </div>
    </motion.a>
);


const Contact: React.FC<ContactProps> = ({ data }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);

    const rotateX = -y * 8;
    const rotateY = x * 8;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  return (
    <footer id="contact" className="py-24">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
        className="group relative bg-white/5 backdrop-blur-lg rounded-2xl transition-transform duration-300 ease-out border border-white/10 p-6 sm:p-8 md:p-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div 
          className="absolute inset-0 border border-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            boxShadow: '0 0 25px 5px rgba(66, 153, 225, 0.2)',
            transform: 'translateZ(-1px)'
          }}
        />
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                Let's <motion.span 
                    className="bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-300"
                    style={{ backgroundSize: '200% 100%' }}
                    animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                    transition={{ duration: 5, ease: "linear", repeat: Infinity }}
                >
                    Work Together
                </motion.span>
                </h2>
                <p className="text-slate-400 mt-4 max-w-md">
                    I'm currently available for freelance projects and open to discussing new opportunities. If you have a project in mind, a question, or just want to connect, my inbox is always open.
                </p>
            </motion.div>
            
            <div className="space-y-4">
                <ContactLink 
                    href={`mailto:${data.email}`}
                    icon={<Mail size={24} />}
                    title="Email"
                    detail={data.email}
                />
                <ContactLink 
                    href={`tel:${data.phone}`}
                    icon={<Phone size={24} />}
                    title="Phone"
                    detail={data.phone}
                />
                <ContactLink 
                    href={`https://${data.linkedin}`}
                    icon={<Linkedin size={24} />}
                    title="LinkedIn"
                    detail="linkedin.com/in/amarnath-singh"
                />
            </div>
        </div>
      </motion.div>

      <div className="text-center mt-16">
        <div className="flex justify-center mb-6">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3 text-sm font-semibold text-slate-400 hover:text-blue-300 transition-colors duration-300"
          >
            <span className="bg-white/5 p-3 rounded-full group-hover:bg-white/10 transition-all duration-300 border border-white/10">
                <ArrowUp size={16} />
            </span>
            Back to Top
          </button>
        </div>
        
        <p className="text-sm text-slate-500">&copy; {new Date().getFullYear()} {data.name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Contact;