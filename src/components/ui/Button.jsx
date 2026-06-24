import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const Button = React.forwardRef(({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  ...props
}, ref) => {
  const baseClasses = 'relative inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-700 hover:to-secondary-600 text-white shadow-lg hover:shadow-xl focus:ring-primary-500 transform hover:scale-105 active:scale-95',
    secondary: 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 shadow-md hover:shadow-lg focus:ring-primary-500 transform hover:scale-105 active:scale-95',
    danger: 'bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white shadow-lg hover:shadow-xl focus:ring-accent-500 transform hover:scale-105 active:scale-95 animate-pulse',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-700 focus:ring-primary-500 transform hover:scale-105 active:scale-95',
    outline: 'bg-transparent hover:bg-primary-50 text-primary-600 border border-primary-300 hover:border-primary-400 focus:ring-primary-500 transform hover:scale-105 active:scale-95',
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl',
  };

  const buttonClasses = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  const renderIcon = (position) => {
    if (!icon) return null;
    const IconComponent = icon;
    const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : size === 'xl' ? 'w-7 h-7' : 'w-5 h-5';
    
    return (
      <IconComponent className={`${iconSize} ${position === 'left' ? 'mr-2' : 'ml-2'} transition-transform duration-200 group-hover:scale-110`} />
    );
  };

  return (
    <Motion.button
      ref={ref}
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={onClick}
      type={type}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      {...props}
    >
      {/* Background animation overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Loading spinner */}
      {loading && (
        <Motion.div
          className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Loader2 className="w-5 h-5 animate-spin" />
        </Motion.div>
      )}
      
      {/* Button content */}
      <span className="relative z-10 flex items-center">
        {iconPosition === 'left' && renderIcon('left')}
        {children}
        {iconPosition === 'right' && renderIcon('right')}
      </span>
      
      {/* Ripple effect on click */}
      <Motion.span
        className="absolute inset-0 rounded-xl bg-white/30"
        initial={{ scale: 0, opacity: 0 }}
        whileTap={{ scale: [0, 1], opacity: [0, 0.3, 0] }}
        transition={{ duration: 0.5 }}
      />
    </Motion.button>
  );
});

Button.displayName = 'Button';

export default Button;
