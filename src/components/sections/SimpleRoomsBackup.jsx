import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import ErrorMessage from '../ErrorMessage.jsx';
import { getFallbackNotice, getFriendlyErrorMessage } from '../../utils/errorMessages';
import { sanitizeDocument, sanitizeLetters, sanitizePhone, sanitizeText, validateDocument, validateEmail, validateName, validatePhone, validateText } from '../../utils/formValidation';
import { useAuth } from '../../contexts/AuthContext.jsx';

const SimpleRoomsBackup = ({ isDarkMode }) => {
  const { isAuthenticated } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    adults: 1,
    children: 0,
    arrivalTime: '14:00'
  });

  const [customerData, setCustomerData] = useState({
    customerName: '',
    customerLastName: '',
    customerEmail: '',
    customerPhone: '',
    documentType: 'ci',
    documentNumber: '',
    nationality: 'Bolivia',
    paymentMethod: 'tarjeta_credito',
    specialRequests: ''
  });

  const [availableRooms, setAvailableRooms] = useState([]);
  const [checkingAvailability, setCheckingAvailability] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('todos');

  const getCategory = (precio) => {
    if (precio >= 800) return 'lujo';
    if (precio >= 450) return 'normal';
    return 'barato';
  };

  const categoryLabels = {
    todos:  { label: 'Todos',      color: '#6b7280' },
    lujo:   { label: 'Lujo',       color: '#a855f7' },
    normal: { label: 'Normal',     color: '#3b82f6' },
    barato: { label: 'Economico',  color: '#10b981' }
  };

  // Cargar habitaciones desde el backend
  useEffect(() => {
    const loadRooms = async () => {
      try {
        setLoading(true);
        const result = await api.getRooms();

        const roomsData = Array.isArray(result)
          ? result
          : result.data || [];

        const mappedRooms = roomsData.map(room => ({
          id: room.id,
          nombre: room.nombre || room.name || room.tipo_habitacion || `Habitación ${room.numero || room.id}`,
          descripcion: room.descripcion || room.description || 'Habitación cómoda y equipada para una estadía agradable.',
          capacidad_maxima: room.capacidad_maxima || room.max_capacity || room.capacity || 1,
          precio_base: Number(room.precio_base || room.price || room.base_price || 0),
          tipo: room.tipo || room.type || room.tipo_habitacion || 'habitación',
          imagen_url: room.imagen_url || room.image || room.image_url,
          amenities: room.amenities || [],
          image: room.imagen_url || room.image || room.image_url || null
        }));
        const roomFallbackImages = ['/habitacion_individual.webp', '/Habitacion_doble.jpg', '/habitacion_lujo.jfif', '/habitacion_basica.jfif', '/Suite_Junior.png', '/sala_lujo.jfif', '/suite_presidencial.jpg', '/penthouse.jpg'];
        // Imágenes que el backend referencia pero no existen en /public → mapeamos a equivalentes locales
        const imageMap = {
          '/habitacion_familiar.jpg': '/habitacion_basica.jfif',
          '/suite_junior.jpg': '/Suite_Junior.png',
          '/suite_ejecutiva.jpg': '/sala_lujo.jfif',
          '/penthouse.jpg': '/penthouse.jpg',
          '/room7.jpg': '/suite_presidencial.jpg',
          '/room8.jpg': '/penthouse.jpg',
          '/room1.jpg': '/habitacion_individual.webp',
          '/room2.jpg': '/Habitacion_doble.jpg',
          '/room3.jpg': '/habitacion_lujo.jfif',
          '/room4.jpg': '/habitacion_basica.jfif',
          '/room5.jpg': '/Suite_Junior.png',
          '/room6.jpg': '/sala_lujo.jfif',
        };
        const roomsWithImages = mappedRooms.map((room, index) => ({
          ...room,
          image: imageMap[room.image] || room.image || roomFallbackImages[index % roomFallbackImages.length]
        }));
        setRooms(roomsWithImages);
        setError(null);
      } catch (err) {
        console.error('Error cargando habitaciones:', err);
        setError(getFriendlyErrorMessage(err, 'No se pudieron cargar las habitaciones. Recarga la página o intenta nuevamente.'));
        // Fallback a datos por defecto
        setRooms([
          {
            id: 1,
            nombre: 'Habitacion Estandar',
            descripcion: 'Habitacion comoda con todas las comodidades basicas. Ideal para viajeros individuales o parejas.',
            capacidad_maxima: 2,
            precio_base: 350,
            tipo: 'estandar',
            amenities: ['WiFi', 'TV', 'Aire acondicionado'],
            image: '/habitacion_individual.webp'
          },
          {
            id: 2,
            nombre: 'Habitacion Doble Superior',
            descripcion: 'Espaciosa habitacion con vista panoramica y acabados de calidad superior.',
            capacidad_maxima: 2,
            precio_base: 420,
            tipo: 'doble_superior',
            amenities: ['WiFi', 'TV', 'Minibar'],
            image: '/Habitacion_doble.jpg'
          },
          {
            id: 3,
            nombre: 'Habitacion Doble Deluxe',
            descripcion: 'Habitacion doble con decoracion premium y vistas privilegiadas al entorno natural.',
            capacidad_maxima: 2,
            precio_base: 520,
            tipo: 'doble_deluxe',
            amenities: ['WiFi', 'TV', 'Minibar', 'Bañera'],
            image: '/habitacion_lujo.jfif'
          },
          {
            id: 4,
            nombre: 'Habitacion Familiar',
            descripcion: 'Amplia habitacion disenada para familias, con espacio extra y comodidades para ninos.',
            capacidad_maxima: 4,
            precio_base: 600,
            tipo: 'familiar',
            amenities: ['WiFi', 'TV', 'Cuna disponible', 'Frigobar'],
            image: '/habitacion_basica.jfif'
          },
          {
            id: 5,
            nombre: 'Suite Junior',
            descripcion: 'Elegante suite con area de estar separada y equipamiento de lujo.',
            capacidad_maxima: 3,
            precio_base: 750,
            tipo: 'suite_junior',
            amenities: ['WiFi', 'TV', 'Minibar', 'Jacuzzi'],
            image: '/Suite_Junior.png'
          },
          {
            id: 6,
            nombre: 'Suite Ejecutiva',
            descripcion: 'Suite de alto nivel con sala de reuniones privada, perfecta para ejecutivos.',
            capacidad_maxima: 2,
            precio_base: 950,
            tipo: 'suite_ejecutiva',
            amenities: ['WiFi', 'TV', 'Minibar', 'Sala de reuniones', 'Jacuzzi'],
            image: '/sala_lujo.jfif'
          },
          {
            id: 7,
            nombre: 'Suite Presidencial',
            descripcion: 'El mas alto nivel de lujo con vistas panoramicas 360 grados y servicio personalizado.',
            capacidad_maxima: 4,
            precio_base: 1200,
            tipo: 'suite_presidencial',
            amenities: ['WiFi', 'TV', 'Bar privado', 'Jacuzzi', 'Butler'],
            image: '/suite_presidencial.jpg'
          },
          {
            id: 8,
            nombre: 'Penthouse',
            descripcion: 'La maxima expresion del lujo. Piso exclusivo con terraza privada y vistas inigualables.',
            capacidad_maxima: 6,
            precio_base: 2000,
            tipo: 'penthouse',
            amenities: ['WiFi', 'TV', 'Bar privado', 'Terraza', 'Jacuzzi', 'Butler', 'Chef privado'],
            image: '/penthouse.jpg'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadRooms();
  }, []);

  const totalGuests = bookingData.adults + bookingData.children;

  const handleCustomerChange = (field, value) => {
    const sanitizers = {
      customerName: sanitizeLetters,
      customerLastName: sanitizeLetters,
      customerPhone: sanitizePhone,
      documentNumber: sanitizeDocument,
      specialRequests: sanitizeText
    };
    const sanitize = sanitizers[field] || ((input) => input);
    setCustomerData(prev => ({
      ...prev,
      [field]: sanitize(value)
    }));
  };

  const checkAvailability = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) {
      alert('Por favor selecciona fechas de check-in y check-out');
      return;
    }
    if (new Date(bookingData.checkOut) <= new Date(bookingData.checkIn)) {
      alert('La fecha de check-out debe ser posterior al check-in');
      return;
    }
    if (!validateName(customerData.customerName) || !validateName(customerData.customerLastName)) {
      alert('El nombre y apellido solo deben contener letras y espacios');
      return;
    }
    if (!validateEmail(customerData.customerEmail)) {
      alert('Por favor ingresa un email válido');
      return;
    }
    if (!validatePhone(customerData.customerPhone)) {
      alert('Por favor ingresa un teléfono válido');
      return;
    }
    if (!validateDocument(customerData.documentNumber)) {
      alert('El documento solo debe contener letras, números o guiones, entre 5 y 20 caracteres');
      return;
    }
    if (customerData.specialRequests && !validateText(customerData.specialRequests)) {
      alert('Las solicitudes especiales solo deben contener letras, números y signos válidos');
      return;
    }

    setCheckingAvailability(true);
    setTimeout(() => {
      const filtered = rooms.filter(r => r.capacidad_maxima >= totalGuests);
      setAvailableRooms(filtered);
      setCheckingAvailability(false);
    }, 800);
  };

  const handleBookRoom = (room) => {
    setSelectedRoom(room);
    setShowBookingForm(true);
  };

  const closeBookingForm = () => {
    setShowBookingForm(false);
    setSelectedRoom(null);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      alert('Para confirmar una reserva debes iniciar sesión o crear una cuenta de cliente.');
      return;
    }

    if (!validateName(customerData.customerName) || !validateName(customerData.customerLastName) || !validateEmail(customerData.customerEmail) || !validatePhone(customerData.customerPhone) || !validateDocument(customerData.documentNumber)) {
      alert('Revisa los datos del huésped antes de confirmar la reserva');
      return;
    }
    if (customerData.specialRequests && !validateText(customerData.specialRequests)) {
      alert('Las solicitudes especiales solo deben contener letras, números y signos válidos');
      return;
    }
    
    const nights = Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24));
    const total = selectedRoom.precio_base * nights;
    const codigo = 'HOR-' + Math.random().toString(36).substr(2, 8).toUpperCase();
    
    alert(`RESERVA CREADA EXITOSAMENTE

DETALLES DE LA RESERVA:
Habitacion: ${selectedRoom.nombre}
Check-in: ${new Date(bookingData.checkIn.replace(/-/g, '/')).toLocaleDateString('es-BO')} - ${bookingData.arrivalTime}
Check-out: ${new Date(bookingData.checkOut.replace(/-/g, '/')).toLocaleDateString('es-BO')}
Noches: ${nights}
Adultos: ${bookingData.adults} | Ninos: ${bookingData.children}
Precio/noche: Bs ${selectedRoom.precio_base.toFixed(2)}
Total: Bs ${total.toFixed(2)}

DATOS DEL HUESPED:
Nombre: ${customerData.customerName} ${customerData.customerLastName}
Documento: ${customerData.documentType.toUpperCase()} ${customerData.documentNumber}
Nacionalidad: ${customerData.nationality}
Email: ${customerData.customerEmail}
Telefono: ${customerData.customerPhone}
Pago: ${customerData.paymentMethod.replace('_', ' ')}
${customerData.specialRequests ? `Solicitudes: ${customerData.specialRequests}` : ''}

Codigo de reserva: ${codigo}
Se enviara confirmacion a ${customerData.customerEmail}`);
    
    closeBookingForm();
    
    setBookingData({
      checkIn: '',
      checkOut: '',
      adults: 1,
      children: 0,
      arrivalTime: '14:00'
    });
    setCustomerData({
      customerName: '',
      customerLastName: '',
      customerEmail: '',
      customerPhone: '',
      documentType: 'ci',
      documentNumber: '',
      nationality: 'Bolivia',
      paymentMethod: 'tarjeta_credito',
      specialRequests: ''
    });
    setAvailableRooms([]);
  };

  return (
    <section id="rooms" style={{ padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem)', backgroundImage: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(1.5rem, 4vw, 3rem)' }}>
          <h2 style={{ 
            fontSize: 'clamp(1.8rem, 5vw, 3rem)', 
            fontWeight: 'bold',
            marginBottom: '1rem',
            backgroundImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Nuestras Habitaciones
          </h2>
          <p style={{ 
            fontSize: 'clamp(0.9rem, 2.5vw, 1.2rem)', 
            color: '#4a5568',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Cada espacio está diseñado para ofrecerte confort, estilo y momentos inolvidables.
          </p>
        </div>

        {error && (
          <div style={{ marginBottom: '2rem' }}>
            <ErrorMessage
              error={`${error} ${getFallbackNotice('habitaciones')}`}
              title="Problema al cargar habitaciones"
              onRetry={() => window.location.reload()}
            />
          </div>
        )}

        {/* Formulario de reserva rápida */}
        <div style={{
          backgroundColor: isDarkMode ? '#2d3748' : '#ffffff',
          padding: 'clamp(1rem, 4vw, 2rem)',
          borderRadius: '1rem',
          marginBottom: '2rem',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }}>
          <h3 style={{
            fontSize: 'clamp(1.1rem, 4vw, 1.5rem)',
            fontWeight: 'bold',
            marginBottom: '0.5rem',
            color: isDarkMode ? '#ffffff' : '#1f2937'
          }}>
            Buscar Disponibilidad
          </h3>
          <p style={{ fontSize: '0.9rem', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '1.5rem' }}>
            Complete los datos de su estancia y datos personales para verificar habitaciones disponibles.
          </p>

          {/* Sección 1: Datos de estancia */}
          <div style={{
            padding: '1rem', marginBottom: '1.5rem', borderRadius: '0.75rem',
            backgroundColor: isDarkMode ? '#1f2937' : '#f9fafb',
            border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`
          }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '600', color: isDarkMode ? '#e5e7eb' : '#374151', marginBottom: '1rem' }}>
              Datos de Estancia
            </h4>
            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Check-in *</label>
                <input type="date" value={bookingData.checkIn} min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBookingData({...bookingData, checkIn: e.target.value})}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Check-out *</label>
                <input type="date" value={bookingData.checkOut} min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBookingData({...bookingData, checkOut: e.target.value})}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Hora de llegada</label>
                <select value={bookingData.arrivalTime} onChange={(e) => setBookingData({...bookingData, arrivalTime: e.target.value})}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }}>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="14:00">2:00 PM (estándar)</option>
                  <option value="15:00">3:00 PM</option>
                  <option value="16:00">4:00 PM</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="22:00">10:00 PM</option>
                  <option value="00:00">12:00 AM (madrugada)</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Adultos *</label>
                <select value={bookingData.adults} onChange={(e) => setBookingData({...bookingData, adults: parseInt(e.target.value)})}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }}>
                  {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} adulto{n > 1 ? 's' : ''}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Niños (0-12)</label>
                <select value={bookingData.children} onChange={(e) => setBookingData({...bookingData, children: parseInt(e.target.value)})}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }}>
                  {[0,1,2,3,4].map(n => <option key={n} value={n}>{n} niño{n !== 1 ? 's' : ''}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Sección 2: Datos del huésped */}
          <div style={{
            padding: '1rem', marginBottom: '1.5rem', borderRadius: '0.75rem',
            backgroundColor: isDarkMode ? '#1f2937' : '#f9fafb',
            border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`
          }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '600', color: isDarkMode ? '#e5e7eb' : '#374151', marginBottom: '1rem' }}>
              Datos del Huésped Principal
            </h4>
            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Nombre *</label>
                <input type="text" value={customerData.customerName} placeholder="Juan"
                  onChange={(e) => handleCustomerChange('customerName', e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Apellido *</label>
                <input type="text" value={customerData.customerLastName} placeholder="Pérez"
                  onChange={(e) => handleCustomerChange('customerLastName', e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Email *</label>
                <input type="email" value={customerData.customerEmail} placeholder="juan@ejemplo.com"
                  onChange={(e) => setCustomerData({...customerData, customerEmail: e.target.value})}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Teléfono *</label>
                <input type="tel" value={customerData.customerPhone} placeholder="+591 71234567"
                  onChange={(e) => handleCustomerChange('customerPhone', e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }} />
              </div>
            </div>
            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Tipo de documento *</label>
                <select value={customerData.documentType} onChange={(e) => setCustomerData({...customerData, documentType: e.target.value})}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }}>
                  <option value="ci">Cédula de Identidad (CI)</option>
                  <option value="pasaporte">Pasaporte</option>
                  <option value="dni">DNI</option>
                  <option value="carnet_extranjeria">Carnet de Extranjería</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Número de documento *</label>
                <input type="text" value={customerData.documentNumber} placeholder="1234567"
                  onChange={(e) => handleCustomerChange('documentNumber', e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Nacionalidad *</label>
                <select value={customerData.nationality} onChange={(e) => setCustomerData({...customerData, nationality: e.target.value})}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }}>
                  {['Bolivia', 'Argentina', 'Brasil', 'Chile', 'Colombia', 'Ecuador', 'Paraguay', 'Perú', 'Uruguay', 'Venezuela', 'España', 'Estados Unidos', 'México', 'Otro'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Método de pago *</label>
                <select value={customerData.paymentMethod} onChange={(e) => setCustomerData({...customerData, paymentMethod: e.target.value})}
                  style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', boxSizing: 'border-box' }}>
                  <option value="tarjeta_credito">Tarjeta de Crédito</option>
                  <option value="tarjeta_debito">Tarjeta de Débito</option>
                  <option value="transferencia">Transferencia Bancaria</option>
                  <option value="paypal">PayPal</option>
                  <option value="efectivo">Efectivo (en recepción)</option>
                </select>
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.4rem', color: isDarkMode ? '#d1d5db' : '#374151', fontWeight: '500', fontSize: '0.85rem' }}>Solicitudes especiales</label>
              <textarea value={customerData.specialRequests} rows="2" placeholder="Ej: Piso alto, cuna para bebé, alergias alimentarias..."
                onChange={(e) => handleCustomerChange('specialRequests', e.target.value)}
                style={{ width: '100%', padding: '0.65rem', border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`, borderRadius: '0.5rem', backgroundColor: isDarkMode ? '#374151' : '#ffffff', color: isDarkMode ? '#ffffff' : '#000000', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' }} />
            </div>
          </div>
          
          <button
            onClick={checkAvailability}
            disabled={checkingAvailability || !bookingData.checkIn || !bookingData.checkOut || !customerData.customerName || !customerData.customerLastName || !customerData.customerEmail || !customerData.customerPhone || !customerData.documentNumber}
            style={{
              padding: 'clamp(0.75rem, 3vw, 1rem) clamp(1rem, 4vw, 2rem)',
              backgroundImage: checkingAvailability 
                ? 'linear-gradient(135deg, #9ca3af 0%, #d1d5db 100%)'
                : 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              fontSize: 'clamp(0.9rem, 3vw, 1.1rem)',
              fontWeight: 'bold',
              cursor: checkingAvailability ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              opacity: (!bookingData.checkIn || !bookingData.checkOut || !customerData.customerName || !customerData.customerLastName || !customerData.customerEmail || !customerData.customerPhone || !customerData.documentNumber) ? 0.5 : 1,
              width: '100%'
            }}
          >
            {checkingAvailability ? 'Buscando disponibilidad...' : 'Verificar Disponibilidad'}
          </button>
        </div>

        {/* Mensaje de disponibilidad */}
        {availableRooms.length > 0 && (
          <div style={{
            backgroundColor: isDarkMode ? '#064e3b' : '#d4edda',
            border: `1px solid ${isDarkMode ? '#10b981' : '#c3e6cb'}`,
            borderRadius: '0.75rem',
            padding: 'clamp(0.65rem, 3vw, 1rem) clamp(0.75rem, 3vw, 1.5rem)',
            marginBottom: '1rem',
            color: isDarkMode ? '#6ee7b7' : '#155724',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}>
            <strong>{availableRooms.length} habitaciones disponibles para {totalGuests} huésped{totalGuests > 1 ? 'es' : ''}</strong>
            <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>
              {bookingData.checkIn && bookingData.checkOut && `${Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000*60*60*24))} noche(s)`}
            </span>
          </div>
        )}

        {/* Filtros de categoría */}
        <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', marginBottom: '1.25rem', paddingBottom: '0.25rem' }}>
        <div style={{
          display: 'flex', gap: '0.5rem', flexWrap: 'nowrap',
          alignItems: 'center', minWidth: 'max-content'
        }}>
          <span style={{ fontSize: '0.85rem', fontWeight: '600', color: isDarkMode ? '#cbd5e0' : '#374151' }}>Categoría:</span>
          {Object.entries(categoryLabels).map(([key, val]) => (
            <button key={key} onClick={() => setCategoryFilter(key)} style={{
              padding: '0.35rem 0.9rem', borderRadius: '2rem', fontSize: '0.8rem', fontWeight: '600',
              cursor: 'pointer', border: 'none', transition: 'all 0.2s ease',
              backgroundColor: categoryFilter === key ? val.color : (isDarkMode ? '#374151' : '#e5e7eb'),
              color: categoryFilter === key ? 'white' : (isDarkMode ? '#d1d5db' : '#4b5563'),
              boxShadow: categoryFilter === key ? `0 2px 8px ${val.color}55` : 'none'
            }}>
              {val.label}
            </button>
          ))}
        </div>
        </div>

        {/* Lista de habitaciones — scroll horizontal en móvil */}
        <div style={{
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          paddingBottom: '0.75rem'
        }}>
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            minWidth: 'max-content',
            padding: '0.25rem 0.25rem 0.5rem'
          }}>
          {(categoryFilter === 'todos'
            ? (availableRooms.length > 0 ? availableRooms : rooms)
            : (availableRooms.length > 0 ? availableRooms : rooms).filter(r => getCategory(r.precio_base) === categoryFilter)
          ).map((room) => {
            const isAvailable = availableRooms.find(r => r.id === room.id);
            const cat = getCategory(room.precio_base);
            const catColor = categoryLabels[cat]?.color || '#6b7280';
            return (
            <div key={room.id} style={{
              width: 'clamp(260px, 75vw, 320px)',
              flexShrink: 0,
              backgroundColor: isDarkMode ? '#2d3748' : '#ffffff',
              borderRadius: '1rem',
              overflow: 'hidden',
              boxShadow: isDarkMode ? '0 8px 32px rgba(0,0,0,0.3)' : '0 8px 32px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease',
              border: isAvailable ? `2px solid ${catColor}` : `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`
            }}>
              <div style={{ 
                height: 'clamp(160px, 35vw, 220px)', 
                backgroundImage: `url(${room.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                  backgroundImage: 'linear-gradient(transparent 40%, rgba(0,0,0,0.6) 100%)'
                }} />
                <div style={{
                  position: 'absolute', top: '0.75rem', right: '0.75rem',
                  padding: '0.3rem 0.75rem', borderRadius: '2rem',
                  backgroundColor: `rgba(${catColor === '#a855f7' ? '168,85,247' : catColor === '#3b82f6' ? '59,130,246' : '16,185,129'}, 0.9)`,
                  color: 'white', fontSize: '0.8rem', fontWeight: 'bold'
                }}>
                  Bs {room.precio_base}/noche
                </div>
                <div style={{
                  position: 'absolute', top: '0.75rem', left: '0.75rem',
                  padding: '0.2rem 0.6rem', borderRadius: '2rem',
                  backgroundColor: catColor, color: 'white',
                  fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em'
                }}>
                  {categoryLabels[cat]?.label}
                </div>
                <div style={{
                  position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem', color: 'white'
                }}>
                  <h3 style={{ fontSize: 'clamp(1rem, 4vw, 1.3rem)', fontWeight: 'bold', margin: 0, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                    {room.nombre}
                  </h3>
                </div>
              </div>
              
              <div style={{ padding: 'clamp(0.85rem, 3vw, 1.25rem)' }}>
                <p style={{
                  color: isDarkMode ? '#d1d5db' : '#6b7280',
                  marginBottom: '1rem', lineHeight: '1.5', fontSize: '0.9rem'
                }}>
                  {room.descripcion}
                </p>
                
                {/* Room specs */}
                <div style={{
                  display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem',
                  marginBottom: '1rem', padding: '0.75rem', borderRadius: '0.5rem',
                  backgroundColor: isDarkMode ? '#1f2937' : '#f9fafb'
                }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: isDarkMode ? '#9ca3af' : '#6b7280' }}>Capacidad</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#fff' : '#1f2937' }}>
                      {room.capacidad_maxima} persona{room.capacidad_maxima > 1 ? 's' : ''}
                    </div>
                  </div>
                  {room.tamaño && (
                    <div>
                      <div style={{ fontSize: '0.75rem', color: isDarkMode ? '#9ca3af' : '#6b7280' }}>Tamaño</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#fff' : '#1f2937' }}>{room.tamaño}</div>
                    </div>
                  )}
                  {room.cama && (
                    <div style={{ gridColumn: '1 / -1' }}>
                      <div style={{ fontSize: '0.75rem', color: isDarkMode ? '#9ca3af' : '#6b7280' }}>Cama</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#fff' : '#1f2937' }}>{room.cama}</div>
                    </div>
                  )}
                </div>
                
                {room.amenities && room.amenities.length > 0 && (
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {room.amenities.slice(0, 5).map((amenity, index) => (
                        <span key={index} style={{
                          backgroundColor: isDarkMode ? '#4b5563' : '#e5e7eb',
                          color: isDarkMode ? '#d1d5db' : '#374151',
                          padding: '0.2rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem'
                        }}>
                          {amenity}
                        </span>
                      ))}
                      {room.amenities.length > 5 && (
                        <span style={{
                          backgroundColor: isDarkMode ? '#374151' : '#f3f4f6',
                          color: isDarkMode ? '#9ca3af' : '#6b7280',
                          padding: '0.2rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem'
                        }}>
                          +{room.amenities.length - 5} más
                        </span>
                      )}
                    </div>
                  </div>
                )}
                
                <button
                  onClick={() => handleBookRoom(room)}
                  disabled={!isAvailable}
                  style={{
                    width: '100%', padding: '0.85rem',
                    backgroundImage: isAvailable
                      ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
                      : `linear-gradient(135deg, ${isDarkMode ? '#4b5563' : '#9ca3af'} 0%, ${isDarkMode ? '#374151' : '#6b7280'} 100%)`,
                    color: 'white', border: 'none', borderRadius: '0.5rem',
                    fontSize: '1rem', fontWeight: 'bold',
                    cursor: isAvailable ? 'pointer' : 'not-allowed',
                    transition: 'all 0.3s ease',
                    opacity: isAvailable ? 1 : 0.5
                  }}
                >
                  {isAvailable ? 'Reservar Ahora' : 'Verificar disponibilidad primero'}
                </button>
              </div>
            </div>
            );
          })}
          </div>
        </div>
      </div>

      {/* Modal de confirmación de reserva */}
      {showBookingForm && selectedRoom && (() => {
        const nights = Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24));
        const total = selectedRoom.precio_base * nights;
        const labelStyle = { fontSize: 'clamp(0.7rem, 2.5vw, 0.8rem)', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '0.2rem' };
        const valueStyle = { fontSize: 'clamp(0.8rem, 2.5vw, 0.95rem)', fontWeight: '600', color: isDarkMode ? '#ffffff' : '#1f2937', wordBreak: 'break-word' };
        return (
        <div onClick={closeBookingForm} style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div onClick={(e) => e.stopPropagation()} style={{
            backgroundColor: isDarkMode ? '#2d3748' : '#ffffff',
            borderRadius: '1rem', padding: 'clamp(1rem, 4vw, 2rem)',
            maxWidth: '700px', width: '95%', maxHeight: '92vh', overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: 'clamp(1.1rem, 4vw, 1.5rem)', fontWeight: 'bold', color: isDarkMode ? '#ffffff' : '#1f2937', margin: 0 }}>
                Confirmar Reserva
              </h3>
              <button onClick={closeBookingForm} style={{
                backgroundColor: 'transparent', border: 'none', fontSize: '1.5rem',
                cursor: 'pointer', color: isDarkMode ? '#9ca3af' : '#6b7280'
              }}>X</button>
            </div>

            {/* Detalles de estancia */}
            <div style={{
              backgroundColor: isDarkMode ? '#1f2937' : '#f8f9fa',
              padding: 'clamp(0.75rem, 3vw, 1.25rem)', borderRadius: '0.75rem', marginBottom: '1rem',
              border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`
            }}>
              <h4 style={{ fontSize: 'clamp(0.85rem, 3vw, 1rem)', fontWeight: '600', color: isDarkMode ? '#e5e7eb' : '#374151', marginBottom: '0.75rem' }}>
                Detalles de Estancia
              </h4>
              <div className="form-row-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', gap: '0.75rem' }}>
                <div><div style={labelStyle}>Habitacion</div><div style={valueStyle}>{selectedRoom.nombre}</div></div>
                <div><div style={labelStyle}>Check-in</div><div style={valueStyle}>{new Date(bookingData.checkIn.replace(/-/g, '/')).toLocaleDateString('es-BO', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div></div>
                <div><div style={labelStyle}>Check-out</div><div style={valueStyle}>{new Date(bookingData.checkOut.replace(/-/g, '/')).toLocaleDateString('es-BO', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div></div>
                <div><div style={labelStyle}>Hora de llegada</div><div style={valueStyle}>{bookingData.arrivalTime}</div></div>
                <div><div style={labelStyle}>Adultos</div><div style={valueStyle}>{bookingData.adults}</div></div>
                <div><div style={labelStyle}>Ninos</div><div style={valueStyle}>{bookingData.children}</div></div>
              </div>
            </div>

            {/* Datos del huésped */}
            <div style={{
              backgroundColor: isDarkMode ? '#1f2937' : '#f8f9fa',
              padding: 'clamp(0.75rem, 3vw, 1.25rem)', borderRadius: '0.75rem', marginBottom: '1rem',
              border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`
            }}>
              <h4 style={{ fontSize: 'clamp(0.85rem, 3vw, 1rem)', fontWeight: '600', color: isDarkMode ? '#e5e7eb' : '#374151', marginBottom: '0.75rem' }}>
                Datos del Huesped
              </h4>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))', gap: '0.75rem' }}>
                <div><div style={labelStyle}>Nombre completo</div><div style={valueStyle}>{customerData.customerName} {customerData.customerLastName}</div></div>
                <div><div style={labelStyle}>Email</div><div style={valueStyle}>{customerData.customerEmail}</div></div>
                <div><div style={labelStyle}>Telefono</div><div style={valueStyle}>{customerData.customerPhone}</div></div>
                <div><div style={labelStyle}>Documento</div><div style={valueStyle}>{customerData.documentType.toUpperCase()} {customerData.documentNumber}</div></div>
                <div><div style={labelStyle}>Nacionalidad</div><div style={valueStyle}>{customerData.nationality}</div></div>
                <div><div style={labelStyle}>Metodo de pago</div><div style={valueStyle}>{customerData.paymentMethod.replace(/_/g, ' ')}</div></div>
              </div>
              {customerData.specialRequests && (
                <div style={{ marginTop: '0.75rem' }}>
                  <div style={labelStyle}>Solicitudes especiales</div>
                  <div style={{ ...valueStyle, fontWeight: '400' }}>{customerData.specialRequests}</div>
                </div>
              )}
            </div>

            {/* Resumen de costos */}
            <div style={{
              backgroundColor: isDarkMode ? '#064e3b' : '#ecfdf5',
              padding: 'clamp(0.75rem, 3vw, 1.25rem)', borderRadius: '0.75rem', marginBottom: '1.5rem',
              border: `1px solid ${isDarkMode ? '#10b981' : '#a7f3d0'}`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: isDarkMode ? '#a7f3d0' : '#065f46' }}>Precio por noche</span>
                <span style={{ color: isDarkMode ? '#a7f3d0' : '#065f46', fontWeight: '500' }}>Bs {selectedRoom.precio_base.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: isDarkMode ? '#a7f3d0' : '#065f46' }}>Noches</span>
                <span style={{ color: isDarkMode ? '#a7f3d0' : '#065f46', fontWeight: '500' }}>x {nights}</span>
              </div>
              <div style={{ borderTop: `1px solid ${isDarkMode ? '#10b981' : '#a7f3d0'}`, paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: isDarkMode ? '#fff' : '#065f46', fontWeight: 'bold', fontSize: '1.1rem' }}>Total a pagar</span>
                <span style={{ color: '#22c55e', fontWeight: 'bold', fontSize: '1.3rem' }}>Bs {total.toFixed(2)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button onClick={closeBookingForm} style={{
                flex: '1 1 120px', padding: '0.85rem',
                backgroundImage: `linear-gradient(135deg, ${isDarkMode ? '#4b5563' : '#9ca3af'} 0%, ${isDarkMode ? '#374151' : '#6b7280'} 100%)`,
                color: 'white', border: 'none', borderRadius: '0.5rem',
                fontSize: 'clamp(0.85rem, 2.5vw, 1rem)', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s ease'
              }}>Cancelar</button>
              <button onClick={handleBookingSubmit} style={{
                flex: '1 1 160px', padding: '0.85rem',
                backgroundImage: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                color: 'white', border: 'none', borderRadius: '0.5rem',
                fontSize: 'clamp(0.85rem, 2.5vw, 1rem)', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s ease'
              }}>Confirmar Reserva</button>
            </div>
          </div>
        </div>
        );
      })()}
    </section>
  );
};

export default SimpleRoomsBackup;
