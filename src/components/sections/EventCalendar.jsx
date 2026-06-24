import React, { useState, useMemo } from 'react';

const EventCalendar = ({ events, isDarkMode }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Obtener el mes y año actual
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // Obtener el primer día del mes
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const firstDayOfWeek = firstDayOfMonth.getDay();

  // Generar los días del mes
  const daysInMonth = lastDayOfMonth.getDate();
  const calendarDays = [];

  // Días vacíos antes del primer día del mes
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarDays.push(null);
  }

  // Días del mes
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  // Parsear fecha como local (evita desfase de zona horaria UTC-4)
  const parseLocalDate = (dateStr) => {
    if (!dateStr) return new Date();
    // "2024-12-15" → "2024/12/15" → JS lo trata como hora local, no UTC
    return new Date(String(dateStr).replace(/-/g, '/'));
  };

  // Filtrar eventos del mes actual
  const eventsInMonth = useMemo(() => {
    return events.filter(event => {
      const eventDate = parseLocalDate(event.date);
      return eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear;
    });
  }, [events, currentMonth, currentYear]);

  // Obtener eventos para un día específico
  const getEventsForDay = (day) => {
    if (!day) return [];
    return eventsInMonth.filter(event => {
      const eventDate = parseLocalDate(event.date);
      return eventDate.getDate() === day;
    });
  };

  // Navegación de mes
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1));
  };

  // Formatear nombre del mes
  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                     'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  return (
    <div style={{
      backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
      borderRadius: '1rem',
      padding: 'clamp(1rem, 3vw, 2rem)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      maxWidth: 'clamp(300px, 90vw, 800px)',
      margin: '0 auto',
      overflow: 'hidden'
    }}>
      {/* Header del calendario */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 'clamp(1rem, 3vw, 2rem)',
        paddingBottom: 'clamp(0.5rem, 2vw, 1rem)',
        borderBottom: `2px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
        flexWrap: 'wrap',
        gap: '0.5rem'
      }}>
        <button
          onClick={goToPreviousMonth}
          style={{
            backgroundColor: isDarkMode ? '#374151' : '#f3f4f6',
            color: isDarkMode ? '#ffffff' : '#1f2937',
            border: 'none',
            borderRadius: '0.5rem',
            padding: 'clamp(0.4rem, 2vw, 0.5rem)',
            cursor: 'pointer',
            fontSize: 'clamp(0.8rem, 2.5vw, 1rem)',
            fontWeight: '500',
            transition: 'all 0.3s ease',
            flex: '1',
            minWidth: '80px'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = isDarkMode ? '#4b5563' : '#e5e7eb';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = isDarkMode ? '#374151' : '#f3f4f6';
          }}
        >
          Anterior
        </button>
        
        <h2 style={{
          fontSize: 'clamp(1.2rem, 4vw, 1.5rem)',
          fontWeight: 'bold',
          color: isDarkMode ? '#ffffff' : '#1f2937',
          margin: 0,
          textAlign: 'center',
          flex: '2',
          minWidth: '0'
        }}>
          {monthNames[currentMonth]} {currentYear}
        </h2>
        
        <button
          onClick={goToNextMonth}
          style={{
            backgroundColor: isDarkMode ? '#374151' : '#f3f4f6',
            color: isDarkMode ? '#ffffff' : '#1f2937',
            border: 'none',
            borderRadius: '0.5rem',
            padding: 'clamp(0.4rem, 2vw, 0.5rem)',
            cursor: 'pointer',
            fontSize: 'clamp(0.8rem, 2.5vw, 1rem)',
            fontWeight: '500',
            transition: 'all 0.3s ease',
            flex: '1',
            minWidth: '80px'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = isDarkMode ? '#4b5563' : '#e5e7eb';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = isDarkMode ? '#374151' : '#f3f4f6';
          }}
        >
          Siguiente
        </button>
      </div>

      {/* Días de la semana */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: '0.25rem',
        marginBottom: '1rem',
        fontSize: 'clamp(0.7rem, 2vw, 0.9rem)'
      }}>
        {['D', 'L', 'M', 'X', 'J', 'V', 'S'].map(day => (
          <div key={day} style={{
            textAlign: 'center',
            fontWeight: 'bold',
            color: isDarkMode ? '#9ca3af' : '#6b7280',
            padding: '0.25rem'
          }}>
            {day}
          </div>
        ))}
      </div>

      {/* Días del mes */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: '0.25rem',
        fontSize: 'clamp(0.8rem, 2.5vw, 1rem)'
      }}>
        {calendarDays.map((day, index) => {
          const dayEvents = getEventsForDay(day);
          const hasEvents = dayEvents.length > 0;
          
          return (
            <div
              key={index}
              onClick={() => hasEvents && setSelectedEvent(dayEvents[0])}
              style={{
                minHeight: 'clamp(40px, 8vw, 60px)',
                backgroundColor: day ? (isDarkMode ? '#374151' : '#f9fafb') : 'transparent',
                border: day ? `1px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}` : 'none',
                borderRadius: '0.25rem',
                padding: 'clamp(0.25rem, 1.5vw, 0.5rem)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: hasEvents ? 'pointer' : 'default',
                transition: 'all 0.3s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                if (hasEvents) {
                  e.target.style.backgroundColor = isDarkMode ? '#4b5563' : '#f3f4f6';
                  e.target.style.transform = 'scale(1.05)';
                }
              }}
              onMouseLeave={(e) => {
                if (hasEvents) {
                  e.target.style.backgroundColor = isDarkMode ? '#374151' : '#f9fafb';
                  e.target.style.transform = 'scale(1)';
                }
              }}
            >
              {day && (
                <>
                  <div style={{
                    fontSize: 'clamp(0.9rem, 3vw, 1.1rem)',
                    fontWeight: '500',
                    color: isDarkMode ? '#ffffff' : '#1f2937',
                    marginBottom: '0.25rem'
                  }}>
                    {day}
                  </div>
                  {hasEvents && (
                    <div style={{
                      width: 'clamp(6px, 2vw, 8px)',
                      height: 'clamp(6px, 2vw, 8px)',
                      backgroundColor: '#fa709a',
                      borderRadius: '50%',
                      position: 'absolute',
                      top: '0.25rem',
                      right: '0.25rem'
                    }} />
                  )}
                  <div style={{
                    fontSize: 'clamp(0.6rem, 2vw, 0.7rem)',
                    color: '#fa709a',
                    textAlign: 'center',
                    marginTop: '0.25rem',
                    fontWeight: 'bold'
                  }}>
                    {hasEvents && `${dayEvents.length} evento${dayEvents.length > 1 ? 's' : ''}`}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Eventos del mes */}
      <div style={{
        marginTop: '2rem',
        paddingTop: '1rem',
        borderTop: `2px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`
      }}>
        <h3 style={{
          fontSize: '1.2rem',
          fontWeight: 'bold',
          color: isDarkMode ? '#ffffff' : '#1f2937',
          marginBottom: '1rem'
        }}>
          Eventos del Mes
        </h3>
        <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', paddingBottom: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', minWidth: 'max-content' }}>
          {eventsInMonth.length > 0 ? (
            eventsInMonth.map(event => (
              <div
                key={event.id}
                onClick={() => setSelectedEvent(event)}
                style={{
                  width: '280px', flexShrink: 0,
                  backgroundColor: isDarkMode ? '#374151' : '#f9fafb',
                  border: `1px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`,
                  borderRadius: '0.5rem',
                  padding: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = isDarkMode ? '#4b5563' : '#f3f4f6';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = isDarkMode ? '#374151' : '#f9fafb';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'start',
                  marginBottom: '0.5rem'
                }}>
                  <h4 style={{
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    color: isDarkMode ? '#ffffff' : '#1f2937',
                    margin: 0
                  }}>
                    {event.title}
                  </h4>
                  <div style={{
                    backgroundColor: '#fa709a',
                    color: 'white',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '0.25rem',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>
                    {event.price}
                  </div>
                </div>
                <p style={{
                  fontSize: '0.9rem',
                  color: isDarkMode ? '#d1d5db' : '#6b7280',
                  margin: '0.25rem 0'
                }}>
                  {event.description}
                </p>
                <div style={{
                  display: 'flex',
                  gap: '1rem',
                  fontSize: '0.8rem',
                  color: isDarkMode ? '#9ca3af' : '#6b7280'
                }}>
                  <span>Fecha: {parseLocalDate(event.date).toLocaleDateString('es-BO')}</span>
                  <span>Hora: {event.time}</span>
                  <span>Lugar: {event.location}</span>
                </div>
              </div>
            ))
          ) : (
            <p style={{
              textAlign: 'center',
              color: isDarkMode ? '#9ca3af' : '#6b7280',
              fontStyle: 'italic'
            }}>
              No hay eventos programados para este mes
            </p>
          )}
        </div>
        </div>
      </div>

      {/* Modal de detalles del evento */}
      {selectedEvent && (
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
          <div style={{
            backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
            borderRadius: '1rem',
            padding: '2rem',
            maxWidth: '500px',
            width: '100%',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: isDarkMode ? '#ffffff' : '#1f2937',
                margin: 0
              }}>
                {selectedEvent.title}
              </h3>
              <button
                onClick={() => setSelectedEvent(null)}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  color: isDarkMode ? '#ffffff' : '#1f2937'
                }}
              >
                ×
              </button>
            </div>
            
            <div style={{
              backgroundColor: isDarkMode ? '#374151' : '#f9fafb',
              borderRadius: '0.5rem',
              padding: '1rem',
              marginBottom: '1rem'
            }}>
              <p style={{
                fontSize: '1rem',
                color: isDarkMode ? '#ffffff' : '#1f2937',
                margin: '0 0 1rem 0'
              }}>
                {selectedEvent.description}
              </p>
              <div style={{
                display: 'grid',
                gap: '0.5rem',
                fontSize: '0.9rem'
              }}>
                <div style={{ color: isDarkMode ? '#d1d5db' : '#6b7280' }}>
                  <strong>Fecha:</strong> {parseLocalDate(selectedEvent.date).toLocaleDateString('es-BO', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
                <div style={{ color: isDarkMode ? '#d1d5db' : '#6b7280' }}>
                  <strong>Hora:</strong> {selectedEvent.time}
                </div>
                <div style={{ color: isDarkMode ? '#d1d5db' : '#6b7280' }}>
                  <strong>Lugar:</strong> {selectedEvent.location}
                </div>
                <div style={{ color: isDarkMode ? '#d1d5db' : '#6b7280' }}>
                  <strong>Precio:</strong> {selectedEvent.price}
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedEvent(null)}
              style={{
                backgroundColor: '#fa709a',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                width: '100%',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#e91e63';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#fa709a';
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventCalendar;
