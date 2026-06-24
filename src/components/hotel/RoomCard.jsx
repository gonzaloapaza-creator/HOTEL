import React, { useState, useCallback } from 'react';
import { motion as Motion } from 'framer-motion';
import { Heart, Star } from 'lucide-react';
import Card from '../ui/Card.jsx';
import ButtonV2 from '../ui/ButtonV2.jsx';

const RoomCard = ({ room, onBookRoom }) => {
  const [wishlist, setWishlist] = useState([]);
  const [isHovered, setIsHovered] = useState(false);

  const isInWishlist = wishlist.some(item => item.id === room?.id);

  const toggleWishlist = useCallback((e) => {
    e.stopPropagation();
    
    if (isInWishlist) {
      setWishlist(wishlist.filter(item => item.id !== room?.id));
    } else {
      setWishlist([...wishlist, room]);
    }
  }, [wishlist, isInWishlist, room]);

  const handleBookRoom = useCallback((e) => {
    e.stopPropagation();
    if (onBookRoom) {
      onBookRoom(room);
    }
  }, [onBookRoom, room]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <Card
      variant="default"
      hover={true}
      className="overflow-hidden group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={room?.image || '/habitacion_individual.webp'}
          alt={room?.name || 'Habitación'}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Wishlist Button */}
        <Motion.button
          onClick={toggleWishlist}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-200"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Heart
            className={`w-5 h-5 transition-colors duration-200 ${
              isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-600'
            }`}
          />
        </Motion.button>

        {/* Price Badge */}
        <div className="absolute bottom-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Bs {room?.price || 0}/noche
        </div>

        {/* Hover Overlay */}
        {isHovered && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"
          />
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Header */}
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {room?.name || 'Habitación'}
            </h3>
            <div className="flex items-center gap-1">
              {renderStars(4)} {/* Default 4 stars */}
              <span className="text-sm text-gray-500 ml-1">(4.5)</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {room?.description || 'Descripción no disponible'}
        </p>

        {/* Features */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {(room?.features || []).slice(0, 3).map((feature, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-xs rounded-full"
              >
                {feature}
              </span>
            ))}
            {(room?.features?.length || 0) > 3 && (
              <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                +{(room?.features?.length || 0) - 3} más
              </span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <ButtonV2
          variant="primary"
          onClick={handleBookRoom}
          className="w-full"
          glow
        >
          Reservar Ahora
        </ButtonV2>
      </div>
    </Card>
  );
};

export default RoomCard;
