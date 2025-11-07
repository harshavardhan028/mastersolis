import { motion } from 'framer-motion';
import { fadeInUp, MOTION, getMotion } from '../../../lib/motion';

/**
 * Reveal Component
 * Animates elements into view when they enter the viewport
 * Respects prefers-reduced-motion
 */
export const Reveal = ({
  children,
  delay = 0,
  distance = 12,
  duration = MOTION.medium.duration,
  once = true,
  className = '',
  ...props
}) => {
  const variant = fadeInUp(distance);
  
  return (
    <motion.div
      {...getMotion(variant)}
      transition={{
        duration,
        delay,
        ease: MOTION.medium.ease,
      }}
      viewport={{ once, margin: '-50px' }}
      whileInView="animate"
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Stagger Container
 * Wraps multiple children and staggers their animation
 */
export const StaggerContainer = ({
  children,
  staggerDelay = 0.08,
  className = '',
  ...props
}) => {
  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        staggerChildren: staggerDelay,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Stagger Item
 * Child component for StaggerContainer
 */
export const StaggerItem = ({ children, className = '', ...props }) => {
  const variant = fadeInUp(12);
  
  return (
    <motion.div
      {...getMotion(variant)}
      transition={MOTION.medium}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Fade In Component
 * Simple fade-in animation
 */
export const FadeIn = ({
  children,
  delay = 0,
  duration = MOTION.medium.duration,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Scale In Component
 * Scale and fade in animation
 */
export const ScaleIn = ({
  children,
  delay = 0,
  duration = MOTION.medium.duration,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration, delay, ease: MOTION.medium.ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
