import React from 'react';
import { motion as Motion } from 'framer-motion';

const Card = React.forwardRef(({
  children,
  className = '',
  variant = 'default',
  hover = true,
  glow = false,
  onClick,
  ...props
}, ref) => {
  const baseClasses = 'rounded-2xl transition-all duration-300';
  
  const variants = {
    default: 'bg-white shadow-card border border-gray-100',
    glass: 'bg-white/80 backdrop-blur-md border border-white/20 shadow-card',
    gradient: 'bg-gradient-to-br from-primary-50 to-secondary-50 border border-primary-100 shadow-card',
    dark: 'bg-gray-900 text-white shadow-card border border-gray-800',
  };

  const hoverClasses = hover ? 'hover:shadow-card-hover hover:-translate-y-1' : '';
  const glowClasses = glow ? 'hover:shadow-glow-lg' : '';

  const cardClasses = `${baseClasses} ${variants[variant]} ${hoverClasses} ${glowClasses} ${className}`;

  return (
    <Motion.div
      ref={ref}
      className={cardClasses}
      onClick={onClick}
      whileHover={hover ? { scale: 1.02, y: -4 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      {...props}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </Motion.div>
  );
});

Card.displayName = 'Card';

export default Card;
