import { motion } from 'framer-motion';
import { hoverScale, tapScale, prefersReducedMotion } from '../../lib/motion';
import { InlineLoader } from './Loader';

export const Button = ({ 
  children, 
  variant = 'primary', 
  type = 'button',
  onClick,
  disabled = false,
  loading = false,
  loadingText = 'Loading...',
  className = '',
  ...props 
}) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden';
  
  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 hover:shadow-lg',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-400',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
  };

  const MotionButton = prefersReducedMotion() ? 'button' : motion.button;

  return (
    <MotionButton
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      whileHover={!disabled && !loading ? hoverScale : undefined}
      whileTap={!disabled && !loading ? tapScale : undefined}
      {...props}
    >
      {loading ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center gap-3"
        >
          <InlineLoader />
          <span>{loadingText}</span>
        </motion.div>
      ) : (
        children
      )}
      
      {/* Subtle glow effect for primary buttons */}
      {variant === 'primary' && !disabled && !loading && !prefersReducedMotion() && (
        <motion.div
          className="absolute inset-0 rounded-lg"
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(59, 130, 246, 0)',
              '0 0 12px 2px rgba(59, 130, 246, 0.15)',
              '0 0 0 0 rgba(59, 130, 246, 0)',
            ],
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ pointerEvents: 'none' }}
        />
      )}
    </MotionButton>
  );
};
