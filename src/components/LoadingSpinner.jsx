import React from 'react';

/**
 * Componente de loading animado profesional
 */
const LoadingSpinner = ({ size = 'md', text = 'Cargando...', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <div className={`flex flex-col items-center justify-center space-y-2 ${className}`}>
      <div className="relative">
        <div className={`animate-spin rounded-full border-2 border-gray-300 border-t-purple-600 ${sizeClasses[size]}`} />
        <div className={`absolute inset-0 rounded-full border-2 border-transparent border-t-green-500 animate-spin ${sizeClasses[size]}`} 
             style={{ animationDelay: '0.15s', animationDirection: 'reverse' }} />
      </div>
      {text && (
        <p className="text-sm text-gray-600 animate-pulse">{text}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;
