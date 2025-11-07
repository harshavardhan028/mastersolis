/**
 * Motion & Animation Tokens
 * Centralized animation configuration for consistent, accessible motion design
 */

// Check if user prefers reduced motion
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Duration tokens (in seconds for framer-motion)
export const DURATION = {
  fast: 0.12,
  medium: 0.24,
  slow: 0.42,
  slower: 0.7,
};

// Easing curves
export const EASING = {
  softEnter: [0.16, 0.84, 0.44, 1],  // Soft entrance
  exit: [0.33, 0, 0.2, 1],             // Sharp exit
  spring: { type: 'spring', damping: 25, stiffness: 300 },
};

// Complete motion presets for common animations
export const MOTION = {
  fast: {
    duration: DURATION.fast,
    ease: EASING.softEnter,
  },
  medium: {
    duration: DURATION.medium,
    ease: EASING.softEnter,
  },
  slow: {
    duration: DURATION.slow,
    ease: EASING.softEnter,
  },
  slower: {
    duration: DURATION.slower,
    ease: EASING.softEnter,
  },
  spring: EASING.spring,
};

// Animation variants for common patterns
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export const fadeInUp = (distance = 12) => ({
  initial: { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: distance / 2 },
});

export const fadeInDown = (distance = 12) => ({
  initial: { opacity: 0, y: -distance },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -distance / 2 },
});

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
};

export const slideInRight = (distance = 20) => ({
  initial: { opacity: 0, x: distance },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: distance / 2 },
});

export const slideInLeft = (distance = 20) => ({
  initial: { opacity: 0, x: -distance },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -distance / 2 },
});

// Stagger children animation
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

// Hover/tap animations
export const hoverLift = {
  y: -6,
  scale: 1.01,
  transition: MOTION.medium,
};

export const hoverScale = {
  scale: 1.02,
  transition: MOTION.fast,
};

export const tapScale = {
  scale: 0.98,
  transition: { duration: DURATION.fast },
};

// Shake animation for errors
export const shake = {
  x: [0, -3, 3, -3, 3, 0],
  transition: {
    duration: 0.26,
    ease: 'easeInOut',
  },
};

// Pulse animation for attention
export const pulse = {
  scale: [1, 1.06, 1],
  transition: {
    duration: 1.6,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

// Glow animation (for CTAs)
export const glow = {
  boxShadow: [
    '0 0 0 0 rgba(59, 130, 246, 0)',
    '0 0 12px 2px rgba(59, 130, 246, 0.15)',
    '0 0 0 0 rgba(59, 130, 246, 0)',
  ],
  transition: {
    duration: 1.2,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

// Page transition variants
export const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: MOTION.medium,
};

// Modal/Drawer animations
export const modalOverlay = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: MOTION.fast,
};

export const modalContent = {
  initial: { opacity: 0, scale: 0.98, y: 8 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.98 },
  transition: MOTION.medium,
};

export const drawerSlide = (from = 'right') => {
  const directions = {
    right: { x: '100%' },
    left: { x: '-100%' },
    top: { y: '-100%' },
    bottom: { y: '100%' },
  };

  return {
    initial: { ...directions[from], opacity: 0 },
    animate: { x: 0, y: 0, opacity: 1 },
    exit: { ...directions[from], opacity: 0 },
    transition: MOTION.medium,
  };
};

// Toast animations
export const toastSlideIn = {
  initial: { opacity: 0, y: -20, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, scale: 0.9, transition: MOTION.fast },
  transition: { ...MOTION.medium, type: 'spring', damping: 20 },
};

// List item animations (for AnimatePresence)
export const listItem = {
  initial: { opacity: 0, height: 0, marginBottom: 0 },
  animate: {
    opacity: 1,
    height: 'auto',
    marginBottom: 16,
    transition: MOTION.medium,
  },
  exit: {
    opacity: 0,
    height: 0,
    marginBottom: 0,
    transition: MOTION.fast,
  },
};

// Utility: Get motion config based on user preference
export const getMotion = (motionVariant) => {
  if (prefersReducedMotion()) {
    // Return instant transitions for accessibility
    return {
      initial: motionVariant.animate || {},
      animate: motionVariant.animate || {},
      exit: motionVariant.animate || {},
      transition: { duration: 0 },
    };
  }
  return motionVariant;
};

// Utility: Conditional animation wrapper
export const withMotion = (Component, motionProps) => {
  return (props) => {
    if (prefersReducedMotion()) {
      return <Component {...props} />;
    }
    return <Component {...props} {...motionProps} />;
  };
};

export default {
  DURATION,
  EASING,
  MOTION,
  fadeIn,
  fadeInUp,
  fadeInDown,
  scaleIn,
  slideInRight,
  slideInLeft,
  staggerContainer,
  staggerItem,
  hoverLift,
  hoverScale,
  tapScale,
  shake,
  pulse,
  glow,
  pageTransition,
  modalOverlay,
  modalContent,
  drawerSlide,
  toastSlideIn,
  listItem,
  getMotion,
  prefersReducedMotion,
};
