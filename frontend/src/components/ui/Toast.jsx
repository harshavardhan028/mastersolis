import { useEffect } from 'react';

export const Toast = ({ message, type = 'info', onClose, duration = 6000 }) => {
  useEffect(() => {
    // Ensure minimum duration of 2 seconds for error messages
    const minDuration = type === 'error' ? Math.max(duration, 2000) : duration;
    
    if (minDuration) {
      const timer = setTimeout(onClose, minDuration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose, type]);

  const types = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500',
  };

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in">
      <div className={`${types[type]} text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3`}>
        <span>{message}</span>
        <button 
          onClick={onClose}
          className="text-white hover:text-gray-200 font-bold text-xl"
        >
          ×
        </button>
      </div>
    </div>
  );
};
