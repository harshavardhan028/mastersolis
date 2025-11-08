import './AnimatedBackground.css';

/**
 * Animated Background Component
 * Provides a subtle animated gradient background for pages
 * Uses CSS animations for performance (no WebGL required)
 */
export const AnimatedBackground = ({ 
  variant = 'light-blue-grey',
  className = '' 
}) => {
  return (
    <div className={`animated-background ${variant} ${className}`}>
      <div className="animated-background__layer1"></div>
      <div className="animated-background__layer2"></div>
      <div className="animated-background__layer3"></div>
      <div className="animated-background__pattern"></div>
    </div>
  );
};

export default AnimatedBackground;
