import { motion } from 'framer-motion';
import { hoverLift, prefersReducedMotion } from '../../lib/motion';

export const Card = ({ children, className = '', hover = true, variant = 'neumorphic', ...props }) => {
  const MotionDiv = prefersReducedMotion() ? 'div' : motion.div;
  
  // Neumorphic design with soft shadows
  const neumorphicStyle = 'bg-gray-100 rounded-[30px] shadow-[15px_15px_30px_#bebebe,-15px_-15px_30px_#ffffff]';
  
  // Enhanced hover effect for neumorphic cards
  const hoverAnimation = hover ? {
    y: -6,
    scale: 1.01,
    boxShadow: '20px 20px 40px #b0b0b0, -20px -20px 40px #ffffff',
  } : undefined;

  return (
    <MotionDiv
      className={`${neumorphicStyle} p-6 transition-all duration-200 ${className}`}
      whileHover={hover && !prefersReducedMotion() ? hoverAnimation : undefined}
      {...props}
    >
      {children}
    </MotionDiv>
  );
};
