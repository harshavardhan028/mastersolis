import React from 'react';
import './Loader.css';

/**
 * Animated Loader Component
 * Displays a bouncing ball animation with bars
 * Can be used for loading states across the application
 */
export const Loader = ({ size = 'medium', className = '' }) => {
  const sizeClasses = {
    small: 'loader-small',
    medium: 'loader-medium',
    large: 'loader-large',
  };

  return (
    <div className={`loader-wrapper ${className}`}>
      <div className={`loader ${sizeClasses[size]}`}>
        <div className="loader__bar loader__bar-1" />
        <div className="loader__bar loader__bar-2" />
        <div className="loader__bar loader__bar-3" />
        <div className="loader__bar loader__bar-4" />
        <div className="loader__bar loader__bar-5" />
        <div className="loader__ball" />
      </div>
    </div>
  );
};

/**
 * Full Page Loader Overlay
 * Covers the entire page with a semi-transparent background
 */
export const LoaderOverlay = ({ message = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
      <Loader size="large" />
      {message && (
        <p className="mt-6 text-white text-lg font-medium animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
};

/**
 * Inline Loader
 * Small loader for buttons and inline elements
 */
export const InlineLoader = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <Loader size="small" />
    </div>
  );
};

/**
 * Card Loader
 * Loader for card-based content areas
 */
export const CardLoader = ({ message = 'Loading data...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader size="medium" />
      {message && (
        <p className="mt-4 text-gray-600 text-sm">{message}</p>
      )}
    </div>
  );
};

export default Loader;
