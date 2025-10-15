import React, { useRef, MouseEvent } from 'react';
import { motion, MotionProps } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const TiltCard: React.FC<TiltCardProps & MotionProps> = ({ children, className, onClick, ...rest }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);

    const rotateX = -y * 10;
    const rotateY = x * 10;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`group relative bg-white/5 backdrop-blur-lg rounded-2xl transition-transform duration-300 ease-out border border-white/10 ${className || ''}`}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      {...rest}
    >
      <div 
        className="absolute inset-0 border border-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: '0 0 15px 5px rgba(66, 153, 225, 0.2)',
          transform: 'translateZ(-1px)'
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default TiltCard;
