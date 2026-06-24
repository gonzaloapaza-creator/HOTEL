import React, { useState, useEffect } from 'react';

const SimpleHero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const heroImages = React.useMemo(() => [
    "/Hotel_Oasis_Resort.png",
    "/hotel_oasis_2.png", 
    "/hotel_oasis_3.png",
    "/hotel_oasis_4.png",
    "/hotel_oasis_5.png"
  ], []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Cambiar imagen cada 5 segundos

    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {heroImages.map((src, index) => (
        <div key={index} style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `url(${src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: index === currentImageIndex ? 1 : 0,
          transition: 'opacity 1s ease-in-out',
          zIndex: 0
        }} />
      ))}
      {/* Overlay para mejorar legibilidad */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5))',
        zIndex: 1
      }} />
      
      {/* Indicadores del carousel */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '0.5rem',
        zIndex: 2
      }}>
        {heroImages.map((_, index) => (
          <div
            key={index}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: index === currentImageIndex ? '#fa709a' : 'rgba(255, 255, 255, 0.5)',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
            onClick={() => setCurrentImageIndex(index)}
          />
        ))}
      </div>
      
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '2rem',
        textAlign: 'center',
        width: '100%',
        zIndex: 1,
        position: 'relative'
      }}>
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 8vw, 5rem)', 
          fontWeight: '800',
          marginBottom: '1rem',
          backgroundImage: 'linear-gradient(135deg, #ffffff 0%, #fbbf24 50%, #f59e0b 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
          letterSpacing: '-0.02em'
        }}>
          Oasis Resort
        </h1>
        <h2 style={{ 
          fontSize: 'clamp(1.5rem, 4vw, 3rem)', 
          marginBottom: '2rem',
          color: 'rgba(255, 255, 255, 0.95)',
          fontWeight: '300',
          textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
          letterSpacing: '0.02em'
        }}>
          Tu Escape Perfecto
        </h2>
        <p style={{ 
          fontSize: 'clamp(1rem, 2vw, 1.4rem)', 
          marginBottom: '3rem',
          color: 'rgba(255, 255, 255, 0.9)',
          maxWidth: '800px',
          margin: '0 auto 3rem auto',
          lineHeight: '1.7',
          textShadow: '0 1px 5px rgba(0, 0, 0, 0.3)',
          fontWeight: '400'
        }}>
          Descubre un paraíso donde el lujo se encuentra con la naturaleza. 
          Vive experiencias inolvidables en nuestro resort boutique.
        </p>
      </div>
    </section>
  );
};

export default SimpleHero;
