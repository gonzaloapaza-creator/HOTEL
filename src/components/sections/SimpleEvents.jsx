import React, { useState, useRef, useEffect } from 'react';
import { api } from '../../services/api';
import EventCalendar from './EventCalendar.jsx';
import ErrorMessage from '../ErrorMessage.jsx';
import { getFallbackNotice, getFriendlyErrorMessage } from '../../utils/errorMessages';
import { sanitizeLetters, sanitizePhone, sanitizeText, validateEmail, validateName, validatePhone, validateRequired, validateText } from '../../utils/formValidation';
import { useAuth } from '../../contexts/AuthContext.jsx';

const SimpleEvents = ({ isDarkMode }) => {
  const { isAuthenticated } = useAuth();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [eventDetails, setEventDetails] = useState(null);
  const [detailsEvent, setDetailsEvent] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  // Cargar eventos desde el backend
  useEffect(() => {
    const loadEvents = async () => {
      try {
        setLoading(true);
        const result = await api.getEvents();
        const fallbackImages = ['/jazz.jfif', '/vinos.jfif', '/piscina.jfif', '/yoga.jpg', '/jazz.jfif', '/vinos.jfif'];
        const mappedEvents = (result.data || result).map((event, index) => {
          const fechaRaw = event.fecha_inicio || event.fecha || event.date || null;
          const date = fechaRaw ? fechaRaw.split('T')[0] : new Date().toISOString().split('T')[0];
          const time = fechaRaw && fechaRaw.includes('T')
            ? fechaRaw.split('T')[1].substring(0, 5)
            : (event.hora || event.time || '20:00');
          return {
            id: event.id || index + 1,
            title: event.nombre || event.titulo || event.title || 'Evento',
            description: event.descripcion || event.description || '',
            image: event.imagen_url || event.image || fallbackImages[index % fallbackImages.length],
            date,
            time,
            endTime: event.fecha_fin && event.fecha_fin.includes('T') ? event.fecha_fin.split('T')[1].substring(0, 5) : (event.hora_fin || event.endTime || null),
            location: event.ubicacion || event.location || 'Hotel Oasis Resort',
            category: event.categoria || event.category || 'general',
            price: event.precio_entrada ? `Bs ${event.precio_entrada}` : (event.precio || event.price || 'Consultar'),
            capacity: event.capacidad_maxima || event.capacidad || event.capacity || 'Por confirmar',
            availableSpots: event.cupos_disponibles || event.cupo_disponible || event.availableSpots || null,
            isAvailable: !['inactivo', 'cancelado', 'agotado', 'no disponible'].includes(String(event.estado || event.status || '').toLowerCase()) && Number(event.cupos_disponibles || event.cupo_disponible || 1) > 0
          };
        });
        setEvents(mappedEvents);
        setError(null);
      } catch (err) {
        console.error('Error cargando eventos:', err);
        setError(getFriendlyErrorMessage(err, 'No se pudieron cargar los eventos. Recarga la página o intenta nuevamente.'));
        // Fallback a datos estáticos
        setEvents([
          {
            id: 1,
            title: "Noche de Jazz",
            description: "Una noche mágica con el mejor jazz en vivo",
            image: "/jazz.jfif",
            date: "2024-12-15",
            time: "20:00",
            location: "Lounge & Bar - Piso 15",
            category: "musica",
            price: "Bs 150 / persona",
            capacity: "80 personas",
            availableSpots: 24,
            isAvailable: true
          },
          {
            id: 2,
            title: "Cata de Vinos",
            description: "Experiencia sensorial con los mejores vinos del mundo",
            image: "/vinos.jfif",
            date: "2024-12-20",
            time: "18:30",
            location: "Restaurante Gourmet - Terraza Panorámica",
            category: "gastronomia",
            price: "Bs 200 / persona",
            capacity: "30 personas",
            availableSpots: 0,
            isAvailable: false
          },
          {
            id: 3,
            title: "Fiesta en la Piscina",
            description: "La pool party más exclusiva de la temporada",
            image: "/piscina.jfif",
            date: "2024-12-25",
            time: "21:00",
            location: "Piscina Infinity",
            category: "fiesta",
            price: "Bs 120 / persona",
            capacity: "200 personas",
            availableSpots: 75,
            isAvailable: true
          },
          {
            id: 4,
            title: "Yoga al Amanecer",
            description: "Conexión mente-cuerpo en un paraíso natural",
            image: "/yoga.jpg",
            date: "2024-12-10",
            time: "06:30",
            location: "Spa & Wellness - Terraza Zen",
            category: "bienestar",
            price: "Bs 80 / persona",
            capacity: "25 personas",
            availableSpots: 10,
            isAvailable: true
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = 380;
      scrollRef.current.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
    }
  };

  const handleBooking = (event) => {
    setSelectedEvent(event);
    setShowBookingForm(true);
  };

  const closeBookingForm = () => {
    setShowBookingForm(false);
    setSelectedEvent(null);
  };

  const showEventDetails = (event) => {
    const details = getEventDetails(event.id);
    setEventDetails({
      ...details,
      schedule: event.endTime ? `${event.time} - ${event.endTime}` : details.schedule,
      capacity: event.capacity || details.capacity,
      availableSpots: event.availableSpots,
      isAvailable: event.isAvailable
    });
    setDetailsEvent(event);
    setShowDetailsModal(true);
  };

  const closeEventDetails = () => {
    setShowDetailsModal(false);
    setEventDetails(null);
    setDetailsEvent(null);
  };

  const getEventDetails = (eventId) => {
    const eventDetailsMap = {
      1: {
        title: "Noche de Jazz",
        description: "Una noche mágica con el mejor jazz en vivo",
        details: [
          " Cuarteto de jazz profesional con saxofón, piano, contrabajo y batería",
          " Selección exclusiva de vinos y coctelería artesanal",
          " Menú degustación de mariscos frescos y tapas gourmet",
          " Sesión de micrófono abierto para los asistentes",
          " Duración: 4 horas (20:00 - 00:00)",
          " Código de vestimenta: Elegante deportivo",
          " Sorteo de una botella de champagne premium entre los asistentes"
        ],
        schedule: "20:00 - 00:00",
        location: "Lounge & Bar - Piso 15",
        capacity: "80 personas",
        includes: ["Entrada VIP", "2 bebidas seleccionadas", "Tapas de bienvenida", "Estacionamiento validado"]
      },
      2: {
        title: "Cata de Vinos",
        description: "Experiencia sensorial con los mejores vinos del mundo",
        details: [
          " Degustación de 12 vinos premium de diferentes regiones",
          " Maridaje con quesos artesanales y embutidos gourmet",
          " Sommelier certificado con 15 años de experiencia",
          " Notas de cata personalizadas para cada participante",
          " Certificado de participación en cata de vinos",
          " 15% de descuento en compra de botellas esa noche",
          " Cena de 3 platos maridados con los vinos"
        ],
        schedule: "18:30 - 22:30",
        location: "Restaurante Gourmet - Terraza Panorámica",
        capacity: "30 personas",
        includes: ["Kit de cata", "Guía de vinos", "Cena completa", "Certificado"]
      },
      3: {
        title: "Fiesta en la Piscina",
        description: "La pool party más exclusiva de la temporada",
        details: [
          " DJ internacional con música house, tropical y dance",
          " Bar ilimitado con cócteles tropicales premium",
          " Show de luces y efectos acuáticos",
          " Fotógrafo profesional para capturar los mejores momentos",
          " Área VIP con camas y servicio exclusivo",
          " Regalos sorpresa y sorteo de fin de semana gratis",
          " Buffet de comida internacional y postres tropicales"
        ],
        schedule: "21:00 - 04:00",
        location: "Piscina Infinity",
        capacity: "200 personas",
        includes: ["Entrada VIP", "Bar ilimitado", "Buffet completo", "Locker"]
      },
      4: {
        title: "Yoga al Amanecer",
        description: "Conexión mente-cuerpo en un paraíso natural",
        details: [
          " Clase de yoga dirigida por instructor certificado",
          " Vista espectacular al amanecer sobre el océano",
          " Jugos detox y breakfast saludable post-yoga",
          " Meditación guiada y ejercicios de respiración",
          " Aromaterapia con aceites esenciales naturales",
          " Obsequio de mat de yoga personalizado",
          " Guía de meditación para llevar a casa"
        ],
        schedule: "06:30 - 08:30",
        location: "Spa & Wellness - Terraza Zen",
        capacity: "25 personas",
        includes: ["Mat de yoga", "Jugo detox", "Breakfast", "Towel"]
      },
      5: {
        title: "Noche de Cine",
        description: "Clásicos del cine bajo las estrellas",
        details: [
          " Proyección de clásicos dorados del cine en formato 4K",
          " Palomitas gourmet con diferentes sabores y condimentos",
          " Bar de cócteles temáticos inspirados en las películas",
          " Butacas cómodas con mantas y almohadas",
          " Presentación de cada película por crítico de cine",
          " Aplicación interactiva para votar la próxima película",
          " Sorteo de colección de películas clásicas"
        ],
        schedule: "20:00 - 23:30",
        location: "Terraza Principal - Rooftop Garden",
        capacity: "60 personas",
        includes: ["Butaca VIP", "Palomitas ilimitadas", "2 bebidas", "Manta"]
      },
      6: {
        title: "Brunch Dominical",
        description: "Experiencia gastronómica familiar con entretenimiento",
        details: [
          " Buffet con más de 50 platos internacionales",
          " Música en vivo con trío acústico",
          " Estación de arte y manualidades para niños",
          " Estación de mimosa y bloody mary ilimitados",
          " Show de magia para niños a las 13:00",
          " Cabina de fotos con accesorios divertidos",
          " Sorteo de cena para dos personas en restaurante gourmet"
        ],
        schedule: "11:00 - 15:00",
        location: "Restaurante Gourmet - Salón Principal",
        capacity: "120 personas",
        includes: ["Buffet completo", "Bebidas ilimitadas", "Actividades infantiles", "Estacionamiento"]
      }
    };
    
    return eventDetailsMap[eventId] || {
      title: "Evento",
      description: "Detalles del evento",
      details: ["Información del evento"],
      schedule: "Por confirmar",
      location: "Por confirmar",
      capacity: "Por confirmar",
      includes: ["Incluye"]
    };
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('es-ES', options);
  };

  return (
    <section id="events" className="events-section" style={{ padding: '4rem 2rem', backgroundImage: isDarkMode ? 'linear-gradient(135deg, #1a1a2e 0%, #2d1b3d 100%)' : 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title" style={{ 
            fontSize: 'clamp(1.8rem, 5vw, 3rem)', 
            fontWeight: 'bold',
            marginBottom: '1rem',
            backgroundImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Eventos Especiales
          </h2>
          <p style={{ 
            fontSize: '1.2rem', 
            color: isDarkMode ? '#d1d5db' : '#4a5568',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Descubre nuestras experiencias exclusivas y eventos temticos diseados para crear recuerdos inolvidables.
          </p>
        </div>

        {error && !loading && (
          <div style={{ marginBottom: '2rem' }}>
            <ErrorMessage
              error={`${error} ${getFallbackNotice('eventos')}`}
              title="Problema al cargar eventos"
              onRetry={() => window.location.reload()}
            />
          </div>
        )}

        {/* Horizontal scroll carousel */}
        <div style={{ position: 'relative' }}>
          {/* Nav arrows */}
          <button onClick={() => scroll(-1)} style={{
            position: 'absolute', left: '-1rem', top: '50%', transform: 'translateY(-50%)',
            zIndex: 10, width: '2.5rem', height: '2.5rem', borderRadius: '50%',
            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
            border: 'none', color: isDarkMode ? '#fff' : '#1f2937', fontSize: '1.2rem',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(8px)', transition: 'all 0.2s ease',
            boxShadow: '0 2px 10px rgba(0,0,0,0.15)'
          }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = isDarkMode ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.2)'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = isDarkMode ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)'}
          >&lt;</button>

          <button onClick={() => scroll(1)} style={{
            position: 'absolute', right: '-1rem', top: '50%', transform: 'translateY(-50%)',
            zIndex: 10, width: '2.5rem', height: '2.5rem', borderRadius: '50%',
            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
            border: 'none', color: isDarkMode ? '#fff' : '#1f2937', fontSize: '1.2rem',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(8px)', transition: 'all 0.2s ease',
            boxShadow: '0 2px 10px rgba(0,0,0,0.15)'
          }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = isDarkMode ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.2)'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = isDarkMode ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)'}
          >&gt;</button>

          <div ref={scrollRef} style={{
            display: 'flex', gap: '1.5rem',
            overflowX: 'auto', scrollSnapType: 'x mandatory',
            paddingBottom: '1rem', scrollbarWidth: 'thin',
            scrollbarColor: isDarkMode ? '#4b5563 transparent' : '#cbd5e0 transparent',
            WebkitOverflowScrolling: 'touch'
          }}>
            {events.map((event) => (
              <div key={event.id} className="event-card" style={{
                flex: '0 0 300px', scrollSnapAlign: 'start',
                backgroundColor: isDarkMode ? '#2d3748' : 'white',
                borderRadius: '1.25rem', overflow: 'hidden',
                boxShadow: isDarkMode ? '0 8px 25px rgba(0,0,0,0.3)' : '0 8px 25px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                position: 'relative'
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 35px rgba(0,0,0,0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = isDarkMode ? '0 8px 25px rgba(0,0,0,0.3)' : '0 8px 25px rgba(0,0,0,0.1)'; }}
              >
                <div style={{
                  height: '200px',
                  backgroundImage: `url(${event.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'relative'
                }}>
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: 'linear-gradient(transparent 30%, rgba(0,0,0,0.75) 100%)'
                  }} />
                  <div style={{
                    position: 'absolute', top: '0.75rem', right: '0.75rem',
                    backgroundColor: 'rgba(250, 112, 154, 0.9)',
                    padding: '0.35rem 0.85rem', borderRadius: '2rem',
                    fontSize: '0.85rem', fontWeight: 'bold', color: 'white'
                  }}>
                    {event.price}
                  </div>
                  <div style={{
                    position: 'absolute', top: '0.75rem', left: '0.75rem',
                    backgroundColor: event.isAvailable ? 'rgba(34, 197, 94, 0.95)' : 'rgba(239, 68, 68, 0.95)',
                    padding: '0.35rem 0.85rem', borderRadius: '2rem',
                    fontSize: '0.8rem', fontWeight: 'bold', color: 'white'
                  }}>
                    {event.isAvailable ? 'Disponible' : 'No disponible'}
                  </div>
                  <div style={{
                    position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem', color: 'white'
                  }}>
                    <div style={{ fontSize: '0.85rem', opacity: 0.9, marginBottom: '0.25rem' }}>
                      {event.location}
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>
                      {formatDate(event.date)}
                    </div>
                    <div style={{ fontSize: '0.9rem', marginTop: '0.15rem', opacity: 0.9 }}>
                      {event.time}
                    </div>
                  </div>
                </div>

                <div style={{ padding: '1.25rem' }}>
                  <h3 style={{
                    fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '0.75rem',
                    color: isDarkMode ? '#f3f4f6' : '#2d3748'
                  }}>
                    {event.title}
                  </h3>
                  <p style={{
                    color: isDarkMode ? '#d1d5db' : '#4a5568',
                    lineHeight: '1.5', marginBottom: '1.25rem',
                    fontSize: '0.9rem',
                    display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                  }}>
                    {event.description}
                  </p>

                  <div style={{
                    display: 'grid',
                    gap: '0.45rem',
                    marginBottom: '1.25rem',
                    padding: '0.8rem',
                    backgroundColor: isDarkMode ? '#374151' : '#f9fafb',
                    borderRadius: '0.75rem',
                    fontSize: '0.82rem',
                    color: isDarkMode ? '#d1d5db' : '#4b5563'
                  }}>
                    <span><strong>Horario:</strong> {event.endTime ? `${event.time} - ${event.endTime}` : event.time}</span>
                    <span><strong>Cupo:</strong> {event.availableSpots !== null ? `${event.availableSpots} disponibles` : event.capacity}</span>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button
                      onClick={() => showEventDetails(event)}
                      style={{
                        flex: 1, padding: '0.65rem',
                        backgroundColor: 'transparent',
                        color: isDarkMode ? '#d1d5db' : '#4a5568',
                        border: `2px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`,
                        borderRadius: '0.5rem', fontSize: '0.85rem', fontWeight: '600',
                        cursor: 'pointer', transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#fa709a'; e.currentTarget.style.color = '#fa709a'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = isDarkMode ? '#4b5563' : '#e2e8f0'; e.currentTarget.style.color = isDarkMode ? '#d1d5db' : '#4a5568'; }}
                    >
                      Mas Info
                    </button>
                    <button
                      onClick={() => handleBooking(event)}
                      disabled={!event.isAvailable}
                      style={{
                        flex: 1, padding: '0.65rem',
                        backgroundImage: event.isAvailable ? 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' : 'none',
                        backgroundColor: event.isAvailable ? undefined : '#9ca3af',
                        color: 'white', border: 'none',
                        borderRadius: '0.5rem', fontSize: '0.85rem', fontWeight: '600',
                        cursor: event.isAvailable ? 'pointer' : 'not-allowed', transition: 'all 0.2s ease'
                      }}
                    >
                      {event.isAvailable ? 'Reservar' : 'Sin cupo'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll hint */}
          <div style={{ textAlign: 'center', marginTop: '0.75rem' }}>
            <span style={{ fontSize: '0.8rem', color: isDarkMode ? '#9ca3af' : '#6b7280', opacity: 0.7 }}>
              Desliza para ver mas eventos
            </span>
          </div>
        </div>

        {/* Calendario de Eventos */}
        <div style={{ marginTop: '4rem' }}>
          <EventCalendar events={events} isDarkMode={isDarkMode} />
        </div>
      </div>

      {/* Event Details Modal */}
      {showDetailsModal && eventDetails && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }}>
          <div className="event-detail-modal" style={{
            backgroundColor: isDarkMode ? '#1e293b' : 'white',
            borderRadius: '1.5rem',
            padding: '1.5rem',
            maxWidth: '700px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative'
          }}>
            <button
              onClick={closeEventDetails}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                backgroundColor: 'transparent',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: isDarkMode ? '#9ca3af' : '#6b7280',
                padding: '0.5rem'
              }}
            >
              X
            </button>

            <h3 style={{
              fontSize: '1.8rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              color: isDarkMode ? '#f3f4f6' : '#1f2937'
            }}>
              {eventDetails.title}
            </h3>

            <p style={{
              fontSize: '1.1rem',
              color: isDarkMode ? '#d1d5db' : '#6b7280',
              marginBottom: '1.5rem',
              lineHeight: '1.6'
            }}>
              {eventDetails.description}
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
              gap: '1rem',
              marginBottom: '2rem',
              padding: '1rem',
              backgroundColor: isDarkMode ? '#374151' : '#f9fafb',
              borderRadius: '1rem'
            }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '0.5rem' }}>
                   Horario
                </h4>
                <p style={{ fontSize: '1rem', color: isDarkMode ? '#f3f4f6' : '#1f2937', fontWeight: '500' }}>
                  {eventDetails.schedule}
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '0.5rem' }}>
                   Ubicacion
                </h4>
                <p style={{ fontSize: '1rem', color: isDarkMode ? '#f3f4f6' : '#1f2937', fontWeight: '500' }}>
                  {eventDetails.location}
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '0.5rem' }}>
                   Capacidad
                </h4>
                <p style={{ fontSize: '1rem', color: isDarkMode ? '#f3f4f6' : '#1f2937', fontWeight: '500' }}>
                  {eventDetails.capacity}
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '0.5rem' }}>
                   Disponibilidad
                </h4>
                <p style={{ fontSize: '1rem', color: eventDetails.isAvailable ? '#22c55e' : '#ef4444', fontWeight: '700' }}>
                  {eventDetails.isAvailable ? (eventDetails.availableSpots !== null ? `${eventDetails.availableSpots} cupos disponibles` : 'Disponible') : 'No disponible'}
                </p>
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: isDarkMode ? '#f3f4f6' : '#1f2937', marginBottom: '1rem' }}>
                 Detalles del Evento
              </h4>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}>
                {eventDetails.details.map((detail, index) => (
                  <li key={index} style={{
                    padding: '0.75rem',
                    marginBottom: '0.5rem',
                    backgroundColor: isDarkMode ? '#374151' : '#f9fafb',
                    borderRadius: '0.5rem',
                    fontSize: '0.95rem',
                    color: isDarkMode ? '#d1d5db' : '#374151',
                    borderLeft: '3px solid #fa709a'
                  }}>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: isDarkMode ? '#f3f4f6' : '#1f2937', marginBottom: '1rem' }}>
                 Que Incluye?
              </h4>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}>
                {eventDetails.includes.map((item, index) => (
                  <span key={index} style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: 'rgba(250, 112, 154, 0.1)',
                    color: '#fa709a',
                    borderRadius: '2rem',
                    fontSize: '0.85rem',
                    fontWeight: '500'
                  }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'flex-end'
            }}>
              <button
                onClick={closeEventDetails}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: 'transparent',
                  color: isDarkMode ? '#d1d5db' : '#6b7280',
                  border: `2px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`,
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                Cerrar
              </button>
              <button
                onClick={() => {
                  closeEventDetails();
                  if (detailsEvent) handleBooking(detailsEvent);
                }}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(250, 112, 154, 0.3)'
                }}
              >
                Reservar Ahora
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Event Booking Form Modal */}
      {showBookingForm && selectedEvent && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }}>
          <div className="event-booking-modal" style={{
            backgroundColor: isDarkMode ? '#1e293b' : 'white',
            borderRadius: '1.5rem',
            padding: '1.5rem',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative'
          }}>
            <button
              onClick={closeBookingForm}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                backgroundColor: 'transparent',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: isDarkMode ? '#9ca3af' : '#718096'
              }}
            >
              X
            </button>

            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h3 style={{ 
                fontSize: '2rem', 
                fontWeight: 'bold',
                marginBottom: '0.5rem',
                backgroundImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Reservar Evento
              </h3>
              <p style={{ color: isDarkMode ? '#d1d5db' : '#4a5568', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                {selectedEvent.title}
              </p>
              <p style={{ color: isDarkMode ? '#9ca3af' : '#718096', fontSize: '1rem' }}>
                {formatDate(selectedEvent.date)} - {selectedEvent.time}
              </p>
              <p style={{ color: '#d53f8c', fontSize: '1.2rem', fontWeight: 'bold' }}>
                {selectedEvent.price}
              </p>
            </div>

            <EventBookingForm event={selectedEvent} onClose={closeBookingForm} isDarkMode={isDarkMode} />
          </div>
        </div>
      )}
    </section>
  );
};

// Event Booking Form Component
const EventBookingForm = ({ event, onClose, isDarkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '1',
    specialRequests: '',
    dietaryRestrictions: '',
    accommodation: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (field, value) => {
    const sanitizers = {
      name: sanitizeLetters,
      phone: sanitizePhone,
      specialRequests: sanitizeText,
      dietaryRestrictions: sanitizeText
    };
    const sanitize = sanitizers[field] || ((input) => input);
    setFormData(prev => ({
      ...prev,
      [field]: typeof value === 'string' ? sanitize(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setSubmitMessage('Para registrarte a un evento debes iniciar sesión o crear una cuenta de cliente.');
      return;
    }
    if (!validateRequired(formData.name) || !validateRequired(formData.email) || !validateRequired(formData.phone)) {
      setSubmitMessage('Por favor completa todos los campos obligatorios.');
      return;
    }
    if (!validateName(formData.name)) {
      setSubmitMessage('El nombre solo debe contener letras y espacios.');
      return;
    }
    if (!validateEmail(formData.email)) {
      setSubmitMessage('Ingresa un correo electrónico válido.');
      return;
    }
    if (!validatePhone(formData.phone)) {
      setSubmitMessage('Ingresa un teléfono válido.');
      return;
    }
    if (formData.dietaryRestrictions && !validateText(formData.dietaryRestrictions)) {
      setSubmitMessage('Las restricciones alimentarias solo deben contener letras, números y signos válidos.');
      return;
    }
    if (formData.specialRequests && !validateText(formData.specialRequests)) {
      setSubmitMessage('Las solicitudes especiales solo deben contener letras, números y signos válidos.');
      return;
    }
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSubmitMessage('Reserva de evento confirmada! Te enviaremos un email con los detalles.');
    setIsSubmitting(false);
    
    // Save to localStorage
    const eventBooking = {
      id: Date.now(),
      event: event.title,
      eventDate: event.date,
      eventTime: event.time,
      ...formData,
      timestamp: new Date().toISOString()
    };
    
    const existingBookings = JSON.parse(localStorage.getItem('event-bookings') || '[]');
    localStorage.setItem('event-bookings', JSON.stringify([...existingBookings, eventBooking]));
    
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  if (submitMessage) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h4 style={{ color: isDarkMode ? '#6ee7b7' : '#22543d', fontSize: '1.5rem', marginBottom: '1rem' }}>
          Reserva Confirmada!
        </h4>
        <p style={{ color: isDarkMode ? '#d1d5db' : '#4a5568' }}>{submitMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#4a5568', fontWeight: '500' }}>
            Nombre Completo
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: `2px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`,
              borderRadius: '0.5rem',
              fontSize: '1rem',
              backgroundColor: isDarkMode ? '#374151' : '#ffffff',
              color: isDarkMode ? '#f3f4f6' : '#1f2937',
              boxSizing: 'border-box'
            }}
            placeholder="Tu nombre"
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#4a5568', fontWeight: '500' }}>
            Email
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: `2px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`,
              borderRadius: '0.5rem',
              fontSize: '1rem',
              backgroundColor: isDarkMode ? '#374151' : '#ffffff',
              color: isDarkMode ? '#f3f4f6' : '#1f2937',
              boxSizing: 'border-box'
            }}
            placeholder="tu@email.com"
          />
        </div>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#4a5568', fontWeight: '500' }}>
          Telefono
        </label>
        <input
          type="tel"
          required
          value={formData.phone}
          onChange={(e) => handleInputChange('phone', e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            border: `2px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`,
            borderRadius: '0.5rem',
            fontSize: '1rem',
            backgroundColor: isDarkMode ? '#374151' : '#ffffff',
            color: isDarkMode ? '#f3f4f6' : '#1f2937',
            boxSizing: 'border-box'
          }}
          placeholder="+591 7 1234567"
        />
      </div>

      <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#4a5568', fontWeight: '500' }}>
            Numero de Invitados
          </label>
          <select
            value={formData.guests}
            onChange={(e) => handleInputChange('guests', e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: `2px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`,
              borderRadius: '0.5rem',
              fontSize: '1rem',
              backgroundColor: isDarkMode ? '#374151' : '#ffffff',
              color: isDarkMode ? '#f3f4f6' : '#1f2937'
            }}
          >
            <option value="1">1 Persona</option>
            <option value="2">2 Personas</option>
            <option value="3">3 Personas</option>
            <option value="4">4 Personas</option>
            <option value="5">5 Personas</option>
            <option value="6+">6+ Personas</option>
          </select>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#4a5568', fontWeight: '500' }}>
          </label>
          <label style={{ display: 'flex', alignItems: 'center', marginTop: '1.5rem', color: isDarkMode ? '#d1d5db' : '#4a5568' }}>
            <input
              type="checkbox"
              checked={formData.accommodation}
              onChange={(e) => handleInputChange('accommodation', e.target.checked)}
              style={{ marginRight: '0.5rem' }}
            />
            Necesito alojamiento
          </label>
        </div>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#4a5568', fontWeight: '500' }}>
          Restricciones Alimentarias
        </label>
        <textarea
          value={formData.dietaryRestrictions}
          onChange={(e) => handleInputChange('dietaryRestrictions', e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            border: `2px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`,
            borderRadius: '0.5rem',
            fontSize: '1rem',
            minHeight: '80px',
            resize: 'vertical',
            backgroundColor: isDarkMode ? '#374151' : '#ffffff',
            color: isDarkMode ? '#f3f4f6' : '#1f2937',
            boxSizing: 'border-box',
            fontFamily: 'inherit'
          }}
          placeholder="Alergias o preferencias alimentarias (vegetariano, vegano, sin gluten, etc.)"
        />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#4a5568', fontWeight: '500' }}>
          Solicitudes Especiales
        </label>
        <textarea
          value={formData.specialRequests}
          onChange={(e) => handleInputChange('specialRequests', e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            border: `2px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`,
            borderRadius: '0.5rem',
            fontSize: '1rem',
            minHeight: '100px',
            resize: 'vertical',
            backgroundColor: isDarkMode ? '#374151' : '#ffffff',
            color: isDarkMode ? '#f3f4f6' : '#1f2937',
            boxSizing: 'border-box',
            fontFamily: 'inherit'
          }}
          placeholder="Alguna solicitud especial para tu asistencia al evento?"
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button
          type="button"
          onClick={onClose}
          style={{
            flex: 1,
            padding: '1rem',
            backgroundColor: 'transparent',
            color: isDarkMode ? '#d1d5db' : '#4a5568',
            border: `2px solid ${isDarkMode ? '#4b5563' : '#e2e8f0'}`,
            borderRadius: '0.5rem',
            fontSize: '1rem',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          Cancelar
        </button>
        
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            flex: 2,
            padding: '1rem',
            backgroundImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            opacity: isSubmitting ? 0.7 : 1
          }}
        >
          {isSubmitting ? 'Procesando...' : 'Confirmar Reserva'}
        </button>
      </div>
    </form>
  );
};

export default SimpleEvents;
