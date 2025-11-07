import { motion } from 'framer-motion';
import { hoverLift, prefersReducedMotion } from '../../lib/motion';

export const Card = ({ children, className = '', hover = true, ...props }) => {
  const MotionDiv = prefersReducedMotion() ? 'div' : motion.div;
  
  const hoverAnimation = hover ? {
    ...hoverLift,
    boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.15)',
  } : undefined;

  return (
    <MotionDiv
      className={`bg-white rounded-lg shadow-md p-6 transition-all duration-200 ${className}`}
      whileHover={hover && !prefersReducedMotion() ? hoverAnimation : undefined}
      {...props}
    >
      {children}
    </MotionDiv>
  );
};
