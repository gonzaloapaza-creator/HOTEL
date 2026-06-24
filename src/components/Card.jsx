import React from 'react';

const Card = ({ title, description, icon, actionText, onAction, className = '' }) => {
  return (
    <div className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${className}`}>
      <div className="p-6">
        {/* Icono */}
        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-600 to-green-500 rounded-lg mb-4">
          <span className="text-2xl">{icon}</span>
        </div>

        {/* Contenido */}
        <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{description}</p>

        {/* Botón de acción */}
        {actionText && onAction && (
          <button
            onClick={onAction}
            className="w-full bg-gradient-to-r from-purple-600 to-green-500 hover:from-purple-700 hover:to-green-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 text-sm"
          >
            {actionText}
          </button>
        )}
      </div>
    </div>
  );
};

export default Card;
