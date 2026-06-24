import React, { useState, useMemo, useRef, useEffect } from 'react';
import { api } from '../../services/api';
import ErrorMessage from '../ErrorMessage.jsx';
import { getFallbackNotice, getFriendlyErrorMessage } from '../../utils/errorMessages';

const SimpleGallery = ({ isDarkMode }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState('todos');
  const [imageIndex, setImageIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  // Cargar imágenes desde el backend
  useEffect(() => {
    const loadGallery = async () => {
      try {
        setLoading(true);
        const result = await api.getGallery();
        const mappedImages = (result.data || result.images || result).map((img, index) => ({
          id: img.id || index + 1,
          src: img.url || img.imagen_url || img.src || img.image || '/hotel-oasis-resort.jpg',
          title: img.titulo || img.title || img.description || 'Imagen',
          category: img.categoria || img.category || 'general'
        }));
        
        if (mappedImages.length > 0) {
          setGalleryImages(mappedImages);
        } else {
          // Fallback si no hay imágenes en el backend
          setGalleryImages(getDefaultImages());
        }
        setError(null);
      } catch (err) {
        console.error('Error cargando galería:', err);
        setError(getFriendlyErrorMessage(err, 'No se pudieron cargar las imágenes. Recarga la página o intenta nuevamente.'));
        setGalleryImages(getDefaultImages());
      } finally {
        setLoading(false);
      }
    };

    loadGallery();
  }, []);

  const getDefaultImages = () => [
    // Habitaciones
    { id: 1, src: '/habitacion_individual.webp', title: 'Habitacion Estandar', category: 'habitaciones' },
    { id: 2, src: '/Habitacion_doble.jpg', title: 'Habitacion Doble Superior', category: 'habitaciones' },
    { id: 3, src: '/habitacion_lujo.jfif', title: 'Habitacion Doble Deluxe', category: 'habitaciones' },
    { id: 4, src: '/habitacion_basica.jfif', title: 'Habitacion Familiar', category: 'habitaciones' },
    { id: 5, src: '/Suite_Junior.png', title: 'Suite Junior', category: 'habitaciones' },
    { id: 6, src: '/sala_lujo.jfif', title: 'Suite Ejecutiva', category: 'habitaciones' },
    { id: 7, src: '/suite_presidencial.jpg', title: 'Suite Presidencial', category: 'habitaciones' },
    { id: 8, src: '/habitacion_individual_.jpg', title: 'Detalle Habitacion Individual', category: 'habitaciones' },
    { id: 9, src: '/habitacion_individual.jfif', title: 'Cama Individual Confort', category: 'habitaciones' },

    // Gastronomia
    { id: 14, src: '/comedor.jfif', title: 'Restaurante Gourmet', category: 'gastronomia' },
    { id: 15, src: '/Brunch Dominical.jfif', title: 'Brunch Dominical', category: 'gastronomia' },
    { id: 16, src: '/vinos.jfif', title: 'Cata de Vinos', category: 'gastronomia' },
    { id: 17, src: '/comida.jfif', title: 'Cocina Internacional', category: 'gastronomia' },

    // Servicios e Instalaciones
    { id: 18, src: '/spa.jfif', title: 'Spa & Wellness', category: 'servicios' },
    { id: 19, src: '/piscina.jfif', title: 'Piscina Infinity', category: 'servicios' },
    { id: 20, src: '/salon_bar.jfif', title: 'Salon Bar & Lounge', category: 'servicios' },
    { id: 21, src: '/yoga.jpg', title: 'Sesion de Yoga', category: 'servicios' },
    { id: 22, src: '/cine.jpg', title: 'Cine al Aire Libre', category: 'servicios' },
    { id: 23, src: '/jazz.jfif', title: 'Noche de Jazz en Vivo', category: 'servicios' },
    { id: 24, src: '/boutique_hotel.jfif', title: 'Tienda Boutique', category: 'servicios' },
    { id: 25, src: '/piscina_.jfif', title: 'Area de Piscina', category: 'servicios' },
    { id: 26, src: '/infantil.jpeg', title: 'Kids Club', category: 'servicios' },
    { id: 27, src: '/sala_reuniones.jpg', title: 'Business Center', category: 'servicios' },

    // Exterior y Vistas
    { id: 28, src: '/hotel-oasis-resort.jpg', title: 'Fachada Hotel Oasis Resort', category: 'exterior' },
    { id: 29, src: '/hotel_oasis_2.png', title: 'Vista Aerea del Hotel', category: 'exterior' },
    { id: 30, src: '/hotel_oasis_3.png', title: 'Jardines del Hotel', category: 'exterior' },
    { id: 31, src: '/hotel_oasis_4.png', title: 'Entrada Principal', category: 'exterior' },
    { id: 32, src: '/hotel_oasis_5.png', title: 'Vista Nocturna', category: 'exterior' },
    { id: 33, src: '/Hotel_Oasis_Resort.png', title: 'Hotel Oasis Resort Panoramica', category: 'exterior' }
  ];

  const categories = [
    { key: 'todos', label: 'Todos' },
    { key: 'habitaciones', label: 'Habitaciones' },
    { key: 'gastronomia', label: 'Gastronomia' },
    { key: 'servicios', label: 'Servicios' },
    { key: 'exterior', label: 'Exterior' }
  ];

  const filteredImages = useMemo(() => {
    if (activeFilter === 'todos') return galleryImages;
    return galleryImages.filter(img => img.category === activeFilter);
  }, [activeFilter, galleryImages]);

  const checkScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    checkScrollButtons();
    const el = scrollRef.current;
    if (el) {
      el.scrollLeft = 0;
      setTimeout(checkScrollButtons, 100);
    }
  }, [activeFilter]);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 280;
    const scrollAmount = direction === 'left' ? -cardWidth * 2 : cardWidth * 2;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    setTimeout(checkScrollButtons, 350);
  };

  const openImageModal = (image) => {
    const idx = filteredImages.findIndex(i => i.id === image.id);
    setImageIndex(idx);
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const newIndex = (imageIndex + direction + filteredImages.length) % filteredImages.length;
    setImageIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <section id="gallery" className="gallery-section" style={{ padding: '4rem 2rem', backgroundImage: isDarkMode ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 className="gallery-title" style={{
            fontSize: 'clamp(1.8rem, 5vw, 3rem)', fontWeight: 'bold', marginBottom: '1rem',
            color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            Galeria
          </h2>
          <p style={{
            fontSize: '1.1rem', color: '#e0e7ff',
            maxWidth: '700px', margin: '0 auto', lineHeight: '1.6'
          }}>
            Explora cada rincon de Hotel Oasis Resort. {galleryImages.length} imagenes de nuestras instalaciones, habitaciones y servicios.
          </p>
        </div>

        {error && !loading && (
          <div style={{ marginBottom: '2rem' }}>
            <ErrorMessage
              error={`${error} ${getFallbackNotice('galería')}`}
              title="Problema al cargar galería"
              onRetry={() => window.location.reload()}
            />
          </div>
        )}

        {/* Category Filters */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: '0.5rem',
          marginBottom: '2.5rem', flexWrap: 'wrap'
        }}>
          {categories.map(cat => (
            <button key={cat.key} onClick={() => setActiveFilter(cat.key)} style={{
              padding: '0.5rem 1rem', borderRadius: '2rem',
              border: 'none', cursor: 'pointer', fontSize: 'clamp(0.75rem, 2vw, 0.9rem)', fontWeight: '600',
              transition: 'all 0.3s ease',
              backgroundColor: activeFilter === cat.key ? 'white' : 'rgba(255,255,255,0.15)',
              color: activeFilter === cat.key ? '#667eea' : 'white',
              backdropFilter: 'blur(10px)'
            }}>
              {cat.label}
              {activeFilter === cat.key && (
                <span style={{ marginLeft: '0.4rem', fontSize: '0.8rem', opacity: 0.7 }}>
                  ({filteredImages.length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Horizontal Scroll Carousel */}
        <div style={{ position: 'relative' }}>
          {/* Left Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              style={{
                position: 'absolute', left: '-0.5rem', top: '50%', transform: 'translateY(-50%)',
                zIndex: 10, width: '48px', height: '48px', borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.95)', border: 'none',
                boxShadow: '0 4px 20px rgba(0,0,0,0.25)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', color: '#374151', transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(-50%)'; }}
            >
              &#8249;
            </button>
          )}

          {/* Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              style={{
                position: 'absolute', right: '-0.5rem', top: '50%', transform: 'translateY(-50%)',
                zIndex: 10, width: '48px', height: '48px', borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.95)', border: 'none',
                boxShadow: '0 4px 20px rgba(0,0,0,0.25)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', color: '#374151', transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(-50%)'; }}
            >
              &#8250;
            </button>
          )}

          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            onScroll={checkScrollButtons}
            style={{
              display: 'flex',
              gap: '1rem',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              scrollBehavior: 'smooth',
              paddingBottom: '0.5rem',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {filteredImages.map((image) => (
              <div
                key={image.id}
                onClick={() => openImageModal(image)}
                className="gallery-card"
                style={{
                  flex: '0 0 260px',
                  height: '200px',
                  scrollSnapAlign: 'start',
                  borderRadius: '1rem',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  position: 'relative',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.03)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.4)';
                  e.currentTarget.querySelector('.gallery-overlay').style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.25)';
                  e.currentTarget.querySelector('.gallery-overlay').style.opacity = '0';
                }}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover', display: 'block'
                  }}
                />
                <div className="gallery-overlay" style={{
                  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                  backgroundImage: 'linear-gradient(transparent 30%, rgba(0,0,0,0.8) 100%)',
                  opacity: 0, transition: 'opacity 0.3s ease',
                  display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                  padding: '1rem'
                }}>
                  <h4 style={{ color: 'white', fontSize: '0.95rem', fontWeight: 'bold', margin: 0 }}>
                    {image.title}
                  </h4>
                  <span style={{
                    color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem',
                    textTransform: 'capitalize', marginTop: '0.2rem'
                  }}>
                    {image.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image count */}
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
            Mostrando {filteredImages.length} de {galleryImages.length} imagenes
          </span>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={closeModal}
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.92)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem'
          }}
        >
          <div onClick={(e) => e.stopPropagation()} className="gallery-lightbox" style={{
            maxWidth: '900px', width: '100%', position: 'relative'
          }}>
            {/* Close */}
            <button onClick={closeModal} style={{
              position: 'absolute', top: '-2.5rem', right: '0',
              backgroundColor: 'transparent', border: 'none',
              fontSize: '2rem', cursor: 'pointer', color: 'white', zIndex: 2
            }}>X</button>

            {/* Nav prev */}
            <button className="lightbox-nav lightbox-prev" onClick={() => navigateImage(-1)} style={{
              position: 'absolute', left: '-3rem', top: '50%', transform: 'translateY(-50%)',
              backgroundColor: 'rgba(255,255,255,0.15)', border: 'none',
              color: 'white', fontSize: '1.5rem', cursor: 'pointer',
              width: '2.5rem', height: '2.5rem', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(10px)', transition: 'all 0.2s ease'
            }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)'}
               onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'}>
              &#8249;
            </button>

            {/* Nav next */}
            <button className="lightbox-nav lightbox-next" onClick={() => navigateImage(1)} style={{
              position: 'absolute', right: '-3rem', top: '50%', transform: 'translateY(-50%)',
              backgroundColor: 'rgba(255,255,255,0.15)', border: 'none',
              color: 'white', fontSize: '1.5rem', cursor: 'pointer',
              width: '2.5rem', height: '2.5rem', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(10px)', transition: 'all 0.2s ease'
            }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)'}
               onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'}>
              &#8250;
            </button>

            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              style={{
                width: '100%', height: 'auto', maxHeight: '78vh',
                objectFit: 'contain', borderRadius: '0.75rem', display: 'block'
              }}
            />

            <div style={{ textAlign: 'center', marginTop: '1rem', color: 'white' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.3rem', fontWeight: 'bold' }}>
                {selectedImage.title}
              </h3>
              <p style={{ opacity: 0.6, textTransform: 'capitalize', fontSize: '0.9rem' }}>
                {selectedImage.category} -- {imageIndex + 1} / {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hide scrollbar CSS */}
      <style>{`
        #gallery div::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
};

export default SimpleGallery;
