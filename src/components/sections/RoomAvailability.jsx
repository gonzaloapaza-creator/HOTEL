import React, { useState, useMemo, useEffect } from 'react';
import { api } from '../../services/api';
import ErrorMessage from '../ErrorMessage.jsx';
import { getFallbackNotice, getFriendlyErrorMessage } from '../../utils/errorMessages';

const RoomAvailability = ({ isDarkMode }) => {
  const roomTypes = useMemo(() => [
    { id: 1, name: 'Estandar', short: 'EST', color: '#3b82f6', category: 'economico' },
    { id: 2, name: 'Doble Sup.', short: 'DBS', color: '#8b5cf6', category: 'economico' },
    { id: 3, name: 'Doble Dlx.', short: 'DLX', color: '#06b6d4', category: 'normal' },
    { id: 4, name: 'Familiar', short: 'FAM', color: '#10b981', category: 'normal' },
    { id: 5, name: 'Suite Jr.', short: 'SJR', color: '#f59e0b', category: 'normal' },
    { id: 6, name: 'Suite Ejec.', short: 'SEJ', color: '#f97316', category: 'lujo' },
    { id: 7, name: 'Presidencial', short: 'PRE', color: '#ef4444', category: 'lujo' },
    { id: 8, name: 'Penthouse', short: 'PNT', color: '#a855f7', category: 'lujo' }
  ], []);

  const categoryDefs = {
    todos:    { label: 'Todos',      color: '#64748b' },
    lujo:     { label: 'Lujo',       color: '#a855f7' },
    normal:   { label: 'Normal',     color: '#3b82f6' },
    economico:{ label: 'Economico',  color: '#10b981' }
  };

  const floors = useMemo(() => [
    { floor: 1, label: 'Planta Baja' },
    { floor: 2, label: 'Primer Piso' },
    { floor: 3, label: 'Segundo Piso' },
    { floor: 4, label: 'Tercer Piso' },
    { floor: 5, label: 'Cuarto Piso' }
  ], []);

  const [hotelRooms, setHotelRooms] = useState([]);
  const [, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [roomsData, setRoomsData] = useState([]);

  // Cargar habitaciones desde el backend
  useEffect(() => {
    const loadRooms = async () => {
      try {
        setLoading(true);
        const result = await api.getRooms();
        const backendRooms = result.data || result;
        setRoomsData(backendRooms);
        
        // Generar inventario basado en tipos de habitaciones del backend
        const inventory = [];
        const floorLayouts = [
          [1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 1, 2],
          [1, 1, 2, 2, 3, 3, 3, 4, 4, 5, 5, 2],
          [2, 2, 3, 3, 5, 5, 5, 6, 6, 4, 3, 3],
          [3, 3, 5, 5, 6, 6, 6, 7, 7, 4, 5, 6],
          [5, 5, 6, 6, 7, 7, 7, 8, 8, 6, 7, 8]
        ];

        floors.forEach((floorData, fi) => {
          floorLayouts[fi].forEach((typeId, ri) => {
            const type = roomTypes.find(t => t.id === typeId);
            const roomNumber = (floorData.floor * 100) + (ri + 1);
            // Buscar si hay datos de ocupación del backend
            const backendRoom = backendRooms.find(r => r.numero_habitacion === roomNumber.toString());
            inventory.push({
              id: roomNumber,
              number: roomNumber.toString(),
              floor: floorData.floor,
              floorLabel: floorData.label,
              typeId: type.id,
              typeName: type.name,
              typeShort: type.short,
              color: type.color,
              occupied: backendRoom ? backendRoom.estado === 'ocupada' : Math.random() < 0.55,
              backendId: backendRoom?.id
            });
          });
        });
        setHotelRooms(inventory);
        setError(null);
      } catch (err) {
        console.error('Error cargando habitaciones:', err);
        setError(getFriendlyErrorMessage(err, 'No se pudo actualizar la disponibilidad de habitaciones. Recarga la página o intenta nuevamente.'));
        // Generar datos por defecto
        const inventory = [];
        const floorLayouts = [
          [1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 1, 2],
          [1, 1, 2, 2, 3, 3, 3, 4, 4, 5, 5, 2],
          [2, 2, 3, 3, 5, 5, 5, 6, 6, 4, 3, 3],
          [3, 3, 5, 5, 6, 6, 6, 7, 7, 4, 5, 6],
          [5, 5, 6, 6, 7, 7, 7, 8, 8, 6, 7, 8]
        ];

        floors.forEach((floorData, fi) => {
          floorLayouts[fi].forEach((typeId, ri) => {
            const type = roomTypes.find(t => t.id === typeId);
            const roomNumber = (floorData.floor * 100) + (ri + 1);
            inventory.push({
              id: roomNumber,
              number: roomNumber.toString(),
              floor: floorData.floor,
              floorLabel: floorData.label,
              typeId: type.id,
              typeName: type.name,
              typeShort: type.short,
              color: type.color,
              occupied: Math.random() < 0.55
            });
          });
        });
        setHotelRooms(inventory);
      } finally {
        setLoading(false);
      }
    };

    loadRooms();
  }, [floors, roomTypes]);

  const [selectedFloor, setSelectedFloor] = useState(0);
  const [selectedType, setSelectedType] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [hoveredRoom, setHoveredRoom] = useState(null);

  const filteredRooms = useMemo(() => {
    return hotelRooms.filter(r => {
      if (selectedFloor && r.floor !== selectedFloor) return false;
      if (selectedType && r.typeId !== selectedType) return false;
      if (selectedCategory !== 'todos') {
        const t = roomTypes.find(rt => rt.id === r.typeId);
        if (!t || t.category !== selectedCategory) return false;
      }
      return true;
    });
  }, [hotelRooms, selectedFloor, selectedType, selectedCategory, roomTypes]);

  const stats = useMemo(() => {
    const total = filteredRooms.length;
    const occupied = filteredRooms.filter(r => r.occupied).length;
    const available = total - occupied;
    const occupancyRate = total > 0 ? Math.round((occupied / total) * 100) : 0;
    return { total, occupied, available, occupancyRate };
  }, [filteredRooms]);

  const roomInfo = roomsData.find(r => r.id === (hoveredRoom?.typeId || 0));

  return (
    <section id="availability" style={{
      padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem)',
      backgroundImage: isDarkMode
        ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
        : 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {error && (
          <div style={{ marginBottom: '2rem' }}>
            <ErrorMessage
              error={`${error} ${getFallbackNotice('disponibilidad')}`}
              title="Problema al conectar con disponibilidad"
              onRetry={() => window.location.reload()}
            />
          </div>
        )}
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 5vw, 3rem)', fontWeight: 'bold', marginBottom: '1rem',
            backgroundImage: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>
            Disponibilidad de Habitaciones
          </h2>
          <p style={{
            fontSize: '1.2rem', color: isDarkMode ? '#94a3b8' : '#64748b',
            maxWidth: '600px', margin: '0 auto'
          }}>
            Consulta en tiempo real la disponibilidad y ubicación de nuestras habitaciones
          </p>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 130px), 1fr))', gap: '1rem',
          marginBottom: '2rem'
        }}>
          {[
            { label: 'Total', value: stats.total, color: '#3b82f6' },
            { label: 'Disponibles', value: stats.available, color: '#10b981' },
            { label: 'Ocupadas', value: stats.occupied, color: '#ef4444' },
            { label: 'Ocupacion', value: `${stats.occupancyRate}%`, color: '#f59e0b' }
          ].map((stat, i) => (
            <div key={i} style={{
              padding: '1.25rem', borderRadius: '1rem',
              backgroundColor: isDarkMode ? '#1e293b' : 'white',
              boxShadow: isDarkMode ? '0 4px 15px rgba(0,0,0,0.3)' : '0 4px 15px rgba(0,0,0,0.06)',
              textAlign: 'center', border: `1px solid ${isDarkMode ? '#334155' : '#e2e8f0'}`
            }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: stat.color, marginTop: '0.25rem' }}>{stat.value}</div>
              <div style={{ fontSize: '0.85rem', color: isDarkMode ? '#94a3b8' : '#64748b', fontWeight: '500' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{
          display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexDirection: 'column'
        }}>
          {/* Category filter */}
          <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', paddingBottom: '0.25rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', minWidth: 'max-content' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#cbd5e0' : '#374151', marginRight: '0.5rem' }}>Categoría:</span>
            {Object.entries(categoryDefs).map(([key, val]) => (
              <button key={key} onClick={() => setSelectedCategory(key)} style={{
                padding: '0.4rem 0.9rem', borderRadius: '2rem', fontSize: '0.8rem', fontWeight: '600',
                cursor: 'pointer', border: 'none', transition: 'all 0.2s ease',
                backgroundColor: selectedCategory === key ? val.color : (isDarkMode ? '#334155' : '#e2e8f0'),
                color: selectedCategory === key ? 'white' : (isDarkMode ? '#cbd5e0' : '#64748b'),
                boxShadow: selectedCategory === key ? `0 2px 8px ${val.color}55` : 'none'
              }}>
                {val.label}
              </button>
            ))}
          </div>
          </div>
          {/* Floor filter */}
          <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', paddingBottom: '0.25rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', minWidth: 'max-content' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#cbd5e0' : '#374151', marginRight: '0.5rem' }}>Piso:</span>
            {[{ floor: 0, label: 'Todos' }, ...floors].map(f => (
              <button key={f.floor} onClick={() => setSelectedFloor(f.floor)} style={{
                padding: '0.4rem 0.75rem', borderRadius: '0.5rem', fontSize: '0.8rem', fontWeight: '500',
                cursor: 'pointer', transition: 'all 0.2s ease', border: 'none',
                backgroundImage: selectedFloor === f.floor ? 'linear-gradient(135deg, #89f7fe, #66a6ff)' : 'none',
                backgroundColor: selectedFloor === f.floor ? undefined : (isDarkMode ? '#334155' : '#e2e8f0'),
                color: selectedFloor === f.floor ? 'white' : (isDarkMode ? '#cbd5e0' : '#64748b')
              }}>
                {f.label}
              </button>
            ))}
          </div>
          </div>

          {/* Type filter */}
          <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', paddingBottom: '0.25rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', minWidth: 'max-content' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#cbd5e0' : '#374151', marginRight: '0.5rem' }}>Tipo:</span>
            <button onClick={() => setSelectedType(0)} style={{
              padding: '0.4rem 0.75rem', borderRadius: '0.5rem', fontSize: '0.8rem', fontWeight: '500',
              cursor: 'pointer', border: 'none', transition: 'all 0.2s ease',
              backgroundImage: selectedType === 0 ? 'linear-gradient(135deg, #89f7fe, #66a6ff)' : 'none',
              backgroundColor: selectedType === 0 ? undefined : (isDarkMode ? '#334155' : '#e2e8f0'),
              color: selectedType === 0 ? 'white' : (isDarkMode ? '#cbd5e0' : '#64748b')
            }}>Todos</button>
            {roomTypes.map(t => (
              <button key={t.id} onClick={() => setSelectedType(t.id)} style={{
                padding: '0.4rem 0.75rem', borderRadius: '0.5rem', fontSize: '0.8rem', fontWeight: '500',
                cursor: 'pointer', border: 'none', transition: 'all 0.2s ease',
                backgroundColor: selectedType === t.id ? t.color : (isDarkMode ? '#334155' : '#e2e8f0'),
                color: selectedType === t.id ? 'white' : (isDarkMode ? '#cbd5e0' : '#64748b')
              }}>
                {t.name}
              </button>
            ))}
          </div>
          </div>
        </div>

        {/* Floor Map */}
        <div style={{
          backgroundColor: isDarkMode ? '#1e293b' : 'white',
          borderRadius: '1.5rem', padding: '2rem',
          boxShadow: isDarkMode ? '0 8px 30px rgba(0,0,0,0.3)' : '0 8px 30px rgba(0,0,0,0.08)',
          border: `1px solid ${isDarkMode ? '#334155' : '#e2e8f0'}`
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: isDarkMode ? '#f1f5f9' : '#1e293b', margin: 0 }}>
              Mapa del Hotel
            </h3>
            {/* Legend */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <div style={{ width: '14px', height: '14px', borderRadius: '3px', backgroundColor: '#10b981' }} />
                <span style={{ fontSize: '0.8rem', color: isDarkMode ? '#94a3b8' : '#64748b' }}>Disponible</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <div style={{ width: '14px', height: '14px', borderRadius: '3px', backgroundColor: '#ef4444' }} />
                <span style={{ fontSize: '0.8rem', color: isDarkMode ? '#94a3b8' : '#64748b' }}>Ocupada</span>
              </div>
            </div>
          </div>

          {floors.filter(f => selectedFloor === 0 || f.floor === selectedFloor).map(floorData => {
            const floorRooms = hotelRooms
              .filter(r => r.floor === floorData.floor)
              .filter(r => selectedType === 0 || r.typeId === selectedType)
              .filter(r => {
                if (selectedCategory === 'todos') return true;
                const t = roomTypes.find(rt => rt.id === r.typeId);
                return t && t.category === selectedCategory;
              });

            if (floorRooms.length === 0) return null;

            return (
              <div key={floorData.floor} style={{ marginBottom: '1.5rem' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem'
                }}>
                  <div style={{
                    padding: '0.3rem 0.75rem', borderRadius: '0.5rem',
                    backgroundImage: 'linear-gradient(135deg, #89f7fe, #66a6ff)',
                    color: 'white', fontSize: '0.8rem', fontWeight: '600'
                  }}>
                    Piso {floorData.floor}
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: '500', color: isDarkMode ? '#cbd5e0' : '#475569' }}>
                    {floorData.label}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: isDarkMode ? '#64748b' : '#94a3b8' }}>
                    — {floorRooms.filter(r => !r.occupied).length} de {floorRooms.length} disponibles
                  </span>
                </div>

                {/* Floor corridor layout */}
                <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', borderRadius: '1rem' }}>
                <div style={{
                  display: 'flex', flexWrap: 'wrap', gap: '0.5rem',
                  padding: '1rem',
                  backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc',
                  borderRadius: '1rem',
                  border: `1px solid ${isDarkMode ? '#1e293b' : '#e2e8f0'}`,
                  minWidth: 'max-content'
                }}>
                  {floorRooms.map(room => {
                    const isHovered = hoveredRoom?.id === room.id;
                    return (
                      <div
                        key={room.id}
                        onMouseEnter={() => setHoveredRoom(room)}
                        onMouseLeave={() => setHoveredRoom(null)}
                        style={{
                          position: 'relative', zIndex: 1,
                          width: '70px', height: '70px', flexShrink: 0,
                          borderRadius: '0.5rem',
                          backgroundColor: room.occupied
                            ? (isDarkMode ? '#7f1d1d' : '#fef2f2')
                            : (isDarkMode ? '#064e3b' : '#ecfdf5'),
                          border: `2px solid ${room.occupied ? '#ef4444' : '#10b981'}`,
                          display: 'flex', flexDirection: 'column',
                          alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                          boxShadow: isHovered ? `0 8px 20px ${room.occupied ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)'}` : 'none'
                        }}
                      >
                        <div style={{
                          fontSize: '0.95rem', fontWeight: 'bold',
                          color: room.occupied ? '#ef4444' : '#10b981'
                        }}>
                          {room.number}
                        </div>
                        <div style={{
                          fontSize: '0.6rem', fontWeight: '600',
                          padding: '0.1rem 0.4rem', borderRadius: '0.25rem',
                          backgroundColor: room.color, color: 'white',
                          marginTop: '0.15rem'
                        }}>
                          {room.typeShort}
                        </div>
                        <div style={{
                          fontSize: '0.6rem', marginTop: '0.1rem',
                          color: room.occupied
                            ? (isDarkMode ? '#fca5a5' : '#dc2626')
                            : (isDarkMode ? '#6ee7b7' : '#059669')
                        }}>
                          {room.occupied ? 'X' : 'O'}
                        </div>

                        {/* Tooltip */}
                        {isHovered && (
                          <div style={{
                            position: 'absolute', bottom: '110%', left: '50%',
                            transform: 'translateX(-50%)',
                            backgroundColor: isDarkMode ? '#334155' : '#1e293b',
                            color: 'white', padding: '0.5rem 0.75rem',
                            borderRadius: '0.5rem', whiteSpace: 'nowrap',
                            fontSize: '0.75rem', zIndex: 100,
                            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                            pointerEvents: 'none'
                          }}>
                            <div style={{ fontWeight: 'bold' }}>Hab. {room.number}</div>
                            <div>{room.typeName}</div>
                            <div style={{ color: room.occupied ? '#fca5a5' : '#6ee7b7' }}>
                              {room.occupied ? 'Ocupada' : 'Disponible'}
                            </div>
                            {roomInfo && room.typeId === roomInfo.id && (
                              <div style={{ color: '#93c5fd' }}>Bs {roomInfo.precio_base}/noche</div>
                            )}
                            <div style={{
                              position: 'absolute', top: '100%', left: '50%',
                              transform: 'translateX(-50%)',
                              width: 0, height: 0,
                              borderLeft: '6px solid transparent',
                              borderRight: '6px solid transparent',
                              borderTop: `6px solid ${isDarkMode ? '#334155' : '#1e293b'}`
                            }} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Room Type Summary Table */}
        <div style={{
          marginTop: '2rem',
          backgroundColor: isDarkMode ? '#1e293b' : 'white',
          borderRadius: '1.5rem', padding: '2rem',
          boxShadow: isDarkMode ? '0 8px 30px rgba(0,0,0,0.3)' : '0 8px 30px rgba(0,0,0,0.08)',
          border: `1px solid ${isDarkMode ? '#334155' : '#e2e8f0'}`
        }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: isDarkMode ? '#f1f5f9' : '#1e293b', marginBottom: '1.5rem' }}>
            Resumen por Tipo de Habitacion
          </h3>
          <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', paddingBottom: '0.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', minWidth: 'max-content' }}>
            {roomTypes.map(type => {
              const typeRooms = hotelRooms.filter(r => r.typeId === type.id);
              const available = typeRooms.filter(r => !r.occupied).length;
              const total = typeRooms.length;
              const pct = total > 0 ? Math.round((available / total) * 100) : 0;
              const roomData = roomsData.find(r => r.id === type.id);

              return (
                <div key={type.id} style={{
                  padding: '1rem', borderRadius: '1rem',
                  backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc',
                  border: `2px solid ${type.color}22`,
                  transition: 'all 0.2s ease',
                  width: '160px', flexShrink: 0
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span style={{
                      padding: '0.2rem 0.6rem', borderRadius: '0.25rem',
                      backgroundColor: type.color, color: 'white',
                      fontSize: '0.7rem', fontWeight: '600'
                    }}>{type.short}</span>
                    <span style={{ fontSize: '0.8rem', color: isDarkMode ? '#94a3b8' : '#64748b' }}>
                      {roomData ? `Bs ${roomData.precio_base}` : ''}
                    </span>
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: '600', color: isDarkMode ? '#f1f5f9' : '#1e293b', marginBottom: '0.5rem' }}>
                    {type.name}
                  </div>
                  {/* Progress bar */}
                  <div style={{
                    height: '6px', backgroundColor: isDarkMode ? '#334155' : '#e2e8f0',
                    borderRadius: '3px', overflow: 'hidden', marginBottom: '0.5rem'
                  }}>
                    <div style={{
                      height: '100%', width: `${pct}%`,
                      backgroundColor: '#10b981', borderRadius: '3px',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                    <span style={{ color: '#10b981', fontWeight: '600' }}>{available} libres</span>
                    <span style={{ color: isDarkMode ? '#64748b' : '#94a3b8' }}>{total} total</span>
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomAvailability;
