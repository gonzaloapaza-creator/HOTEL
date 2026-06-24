import React, { useState, useRef, useEffect } from 'react';
import { api } from '../../services/api';
import ErrorMessage from '../ErrorMessage.jsx';
import { getFallbackNotice, getFriendlyErrorMessage } from '../../utils/errorMessages';
import { sanitizeLetters, sanitizePhone, sanitizeText, validateEmail, validateName, validatePhone, validateRequired, validateText } from '../../utils/formValidation';
import { useAuth } from '../../contexts/AuthContext.jsx';

const SimpleServices = ({ isDarkMode }) => {
  const { isAuthenticated } = useAuth();
  const [showServiceDetails, setShowServiceDetails] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '1',
    specialRequests: '',
    serviceType: ''
  });

  // Cargar servicios desde el backend
  useEffect(() => {
    const loadServices = async () => {
      try {
        setLoading(true);
        const result = await api.getServices();
        console.log('Respuesta del backend (servicios):', result);

        // Transformar datos del backend al formato del componente
        // Mapeo de imágenes por nombre de servicio para asegurar correspondencia correcta
        const serviceImageMap = {
          'Restaurante Gourmet': '/comedor.jfif',
          'Piscina Infinity': '/piscina.jfif',
          'Spa & Wellness': '/spa.jfif',
          'Lounge & Bar': '/salon_bar.jfif',
          'Transporte Privado': '/transporte.jfif',
          'Kids Club': '/infantil.jpeg',
          'Business Center': '/sala_reuniones.jpg',
          'Tienda Boutique': '/boutique_hotel.jfif'
        };

        // Extraer array de servicios de diferentes posibles estructuras de respuesta
        let servicesArray = [];
        if (Array.isArray(result)) {
          servicesArray = result;
        } else if (result.data && Array.isArray(result.data)) {
          servicesArray = result.data;
        } else if (result.services && Array.isArray(result.services)) {
          servicesArray = result.services;
        } else if (result.results && Array.isArray(result.results)) {
          servicesArray = result.results;
        } else {
          console.warn('Estructura de respuesta inesperada:', result);
          throw new Error('Formato de respuesta inválido del backend');
        }

        console.log('Array de servicios procesado:', servicesArray);

        const mappedServices = servicesArray.map((service, index) => {
          const serviceName = service.nombre || service.name || 'Servicio';
          const serviceDesc = service.descripcion || service.description || 'Descripción no disponible';
          const serviceImage = service.imagen_url || service.image || serviceImageMap[serviceName] || '/comedor.jfif';
          const isPrincipal = service.categoria === 'premium' ||
                             service.categoria === 'principal' ||
                             service.category === 'principal' ||
                             service.tipo === 'premium';

          return {
            id: service.id || service._id || index + 1,
            name: serviceName,
            description: serviceDesc,
            image: serviceImage,
            category: isPrincipal ? 'principal' : 'adicional',
            capacity: service.capacidad_maxima || service.capacidad || service.capacity || null,
            schedule: service.horario || service.schedule || service.hora || null,
            isAvailable: !['inactivo', 'agotado', 'no disponible', 'mantenimiento'].includes(String(service.estado || service.status || '').toLowerCase())
          };
        });

        console.log('Servicios mapeados:', mappedServices);
        setServices(mappedServices);
        setError(null);
      } catch (err) {
        console.error('Error cargando servicios:', err);
        setError(getFriendlyErrorMessage(err, 'No se pudieron cargar los servicios. Recarga la página o intenta nuevamente.'));
        // Fallback a datos estáticos si falla
        setServices([
          {
            id: 1, name: "Restaurante Gourmet",
            description: "Disfruta de la mejor gastronomía local e internacional con vista al mar",
            image: "/comedor.jfif", category: "principal", capacity: "80 personas", schedule: "6:00 AM - 11:00 PM", isAvailable: true
          },
          {
            id: 2, name: "Piscina Infinity",
            description: "Piscina con vistas espectaculares y bar exclusivo",
            image: "/piscina.jfif", category: "principal", capacity: "200 personas", schedule: "7:00 AM - 8:00 PM", isAvailable: true
          },
          {
            id: 3, name: "Spa & Wellness",
            description: "Relájate con nuestros tratamientos de spa y masajes profesionales",
            image: "/spa.jfif", category: "principal", capacity: "30 personas simultáneas", schedule: "9:00 AM - 9:00 PM", isAvailable: true
          },
          {
            id: 4, name: "Lounge & Bar",
            description: "Ambiente exclusivo para cócteles y reuniones sociales",
            image: "/salon_bar.jfif", category: "principal", capacity: "120 personas", schedule: "4:00 PM - 2:00 AM", isAvailable: true
          },
          {
            id: 5, name: "Transporte Privado",
            description: "Servicio exclusivo de transfer y tours privados con vehículos de lujo",
            image: "/transporte.jfif", category: "adicional", capacity: "1-8 personas por vehículo", schedule: "24/7 con reserva", isAvailable: true
          },
          {
            id: 6, name: "Kids Club",
            description: "Área infantil supervisada con actividades recreativas y educativas",
            image: "/infantil.jpeg", category: "adicional", capacity: "30 niños simultáneos", schedule: "9:00 AM - 7:00 PM", isAvailable: true
          },
          {
            id: 7, name: "Business Center",
            description: "Instalaciones profesionales de última generación para reuniones corporativas",
            image: "/sala_reuniones.jpg", category: "adicional", capacity: "50 personas simultáneas", schedule: "8:00 AM - 10:00 PM", isAvailable: true
          },
          {
            id: 8, name: "Tienda Boutique",
            description: "Espacio exclusivo con artículos de lujo y productos artesanales seleccionados",
            image: "/boutique_hotel.jfif", category: "adicional", capacity: "30 personas simultáneas", schedule: "10:00 AM - 9:00 PM", isAvailable: true
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, []);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 340;
    el.scrollBy({ left: direction === 'left' ? -cardWidth : cardWidth, behavior: 'smooth' });
  };

  const showDetails = (service) => {
    setSelectedService(service);
    setShowServiceDetails(true);
  };

  const closeDetails = () => {
    setShowServiceDetails(false);
    setSelectedService(null);
  };

  const handleBooking = (service) => {
    setSelectedService(service);
    setBookingData({
      ...bookingData,
      serviceType: service.name
    });
    setShowBookingForm(true);
  };

  const closeBookingForm = () => {
    setShowBookingForm(false);
    setSelectedService(null);
    setBookingData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '1',
      specialRequests: '',
      serviceType: ''
    });
  };

  const handleInputChange = (field, value) => {
    const sanitizers = {
      name: sanitizeLetters,
      phone: sanitizePhone,
      specialRequests: sanitizeText
    };
    const sanitize = sanitizers[field] || ((input) => input);
    setBookingData(prev => ({
      ...prev,
      [field]: sanitize(value)
    }));
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      alert('Para reservar un servicio debes iniciar sesión o crear una cuenta de cliente.');
      return;
    }
    
    if (!validateRequired(bookingData.name) || !validateRequired(bookingData.email) || !validateRequired(bookingData.phone) || !bookingData.date || !bookingData.time) {
      alert('Por favor completa todos los campos obligatorios (*)');
      return;
    }
    if (!validateName(bookingData.name)) {
      alert('El nombre solo debe contener letras y espacios');
      return;
    }
    if (!validateEmail(bookingData.email)) {
      alert('Por favor ingresa un email válido');
      return;
    }
    if (!validatePhone(bookingData.phone)) {
      alert('Por favor ingresa un número de teléfono válido');
      return;
    }
    if (bookingData.specialRequests && !validateText(bookingData.specialRequests)) {
      alert('Las solicitudes especiales solo deben contener letras, números y signos válidos');
      return;
    }
    
    console.log('Reserva de servicio:', bookingData);
    alert(`RESERVA CREADA EXITOSAMENTE!

DETALLES DE LA RESERVA:
Servicio: ${bookingData.serviceType}
Fecha: ${new Date(bookingData.date).toLocaleDateString('es-BO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
Hora: ${bookingData.time}
Personas: ${bookingData.guests}

DATOS DEL CLIENTE:
Nombre: ${bookingData.name}
Email: ${bookingData.email}
Telefono: ${bookingData.phone}
${bookingData.specialRequests ? `Solicitudes especiales: ${bookingData.specialRequests}` : ''}

Te enviaremos un email de confirmacion a ${bookingData.email}
Codigo de reserva: #${Math.random().toString(36).substr(2, 9).toUpperCase()}

Gracias por elegir Hotel Oasis Resort!`);
    
    closeBookingForm();
  };

  const getServiceDetails = (serviceId) => {
    const detailsMap = {
      1: {
        title: "Restaurante Gourmet",
        description: "Experiencia culinaria excepcional con vistas panorámicas",
        features: [
          "Menú degustación de 7 platos con ingredientes locales",
          "Bodega con más de 200 vinos internacionales",
          "Chef Michelin con 15 años de experiencia",
          "Desayuno buffet continental y americano",
          "Horario: 6:00 AM - 11:00 PM",
          "Piano en vivo los viernes y sábados",
          "Terraza privada para eventos especiales",
          "Estación de postres artesanales",
          "Café gourmet preparado por baristas certificados"
        ],
        price: "Bs 450 por persona (menú degustación)",
        reservationRequired: false,
        capacity: "80 personas",
        dressCode: "Elegante deportivo",
        includes: ["Entrada", "Plato principal", "Postre", "Vino de la casa", "Pan y mantequilla"]
      },
      2: {
        title: "Piscina Infinity",
        description: "Paraíso acuático con vistas infinitas al océano",
        features: [
          "Piscina de 50 metros con borde infinito",
          "Bar swim-up con 50 cócteles tropicales",
          "30 camas solares premium con sombrillas",
          "DJ los fines de semana (12:00 PM - 6:00 PM)",
          "Horario: 7:00 AM - 8:00 PM",
          "Acceso directo a playa privada",
          "Toallas y amenities incluidos",
          "Área de juegos acuáticos y volleyball",
          "Tienda de moda y accesorios de playa",
          "Fotógrafo profesional disponible"
        ],
        price: "Gratis para huéspedes",
        reservationRequired: false,
        capacity: "200 personas",
        dressCode: "Traje de baño",
        includes: ["Acceso a piscina", "Toallas", "Sombrillas", "Camas solares"]
      },
      3: {
        title: "Spa & Wellness",
        description: "Santuario de paz y rejuvenecimiento total",
        features: [
          "20 tipos de masajes terapéuticos",
          "Tratamientos faciales con tecnología LED",
          "Sauna finlandés y baño de vapor aromático",
          "Clases diarias de yoga y pilates",
          "Horario: 9:00 AM - 9:00 PM",
          "Terapia con piedras calientes",
          "Baños de flores y aromaterapia",
          "4 salas de tratamiento privadas",
          "Musicoterapia y meditación guiada",
          "Té orgánico y snacks saludables"
        ],
        price: "Bs 200 - 800 por tratamiento",
        reservationRequired: true,
        capacity: "30 personas simultáneas",
        dressCode: "Ropa cómoda",
        includes: ["Acceso a instalaciones", "Té y snacks", "Toallas", "Locker"]
      },
      4: {
        title: "Lounge & Bar",
        description: "Elegante espacio social con ambiente sofisticado",
        features: [
          "Más de 100 cócteles signature y clásicos",
          "Selección de 50 whiskies premium",
          "Trío de jazz en vivo (jueves a sábado)",
          "5 áreas lounge privadas disponibles",
          "Horario: 4:00 PM - 2:00 AM",
          "Tapas gourmet y bar de ostras",
          "Mesa de billar y juegos de mesa",
          "Pantallas con eventos deportivos",
          "Happy Hour: 4:00 PM - 7:00 PM",
          "Noches de micrófono abierto los miércoles"
        ],
        price: "Consumo mínimo Bs 150 por persona",
        reservationRequired: true,
        capacity: "120 personas",
        dressCode: "Smart casual",
        includes: ["Acceso al bar", "Música en vivo", "Wi-Fi", "Estacionamiento"]
      },
      5: {
        title: "Transporte Privado",
        description: "Servicio exclusivo de transfer y tours privados con vehículos de lujo",
        features: [
          "Vehículos premium (Mercedes, BMW, Audi) con aire acondicionado",
          "Conductores profesionales bilingües certificados",
          "Transfer desde/aeropuerto disponible 24/7",
          "Tours personalizados a puntos turísticos exclusivos",
          "GPS tracking y monitoreo en tiempo real",
          "Agua mineral, snacks y WiFi de alta velocidad a bordo",
          "Seguro de viaje completo con cobertura internacional",
          "Servicio de puntualidad garantizada con 15 minutos de anticipación",
          "Pagos electrónicos y facturación corporativa disponible",
          "Asistencia 24/7 durante todo el viaje"
        ],
        price: "Bs 150 - 500 por servicio",
        reservationRequired: true,
        capacity: "1-8 personas por vehículo",
        dressCode: "Casual",
        includes: ["Conductor profesional", "Seguro completo", "WiFi", "Agua y snacks", "Aire acondicionado"]
      },
      6: {
        title: "Kids Club",
        description: "Área infantil supervisada con actividades recreativas y educativas para niños de 4 a 12 años",
        features: [
          "Supervisión 24/7 por personal certificado en primeros auxilios",
          "Talleres de arte, manualidades y creatividad dirigidos por profesionales",
          "Zona de videojuegos educativos con contenido apropiado por edad",
          "Biblioteca infantil multilingüe con más de 500 libros",
          "Área de juegos seguros con equipo soft play y colchonetas",
          "Snacks saludables y jugos naturales incluidos",
          "Teatro de títeres y cuentacuentos semanales",
          "Clases de natación infantiles en piscina segura",
          "Campamentos temáticos durante vacaciones escolares",
          "Sistema de notificación instantánea a padres mediante app"
        ],
        price: "Bs 80 por niño (4 horas)",
        reservationRequired: true,
        capacity: "30 niños simultáneos",
        dressCode: "Casual",
        includes: ["Supervisión certificada", "Actividades educativas", "Snacks saludables", "Material didáctico", "Seguro infantil"]
      },
      7: {
        title: "Business Center",
        description: "Instalaciones profesionales de última generación para reuniones corporativas y trabajo remoto",
        features: [
          "Salas de reuniones ejecutivas con capacidad para 10-50 personas",
          "WiFi de alta velocidad dedicado (1 Gbps simétrico)",
          "Impresoras multifunción, escáneres y fotocopiadoras de alta calidad",
          "Equipos de videoconferencia 4K con pantalla de 85 pulgadas",
          "Servicio de café gourmet, té premium y catering corporativo",
          "Asistentes bilingües y servicios de secretaría ejecutiva",
          "Proyectores interactivos y pizarras digitales inteligentes",
          "Acceso seguro con tarjeta magnética y control biométrico",
          "Líneas telefónicas internacionales con tarifa preferencial",
          "Sistema de reservas online con confirmación instantánea"
        ],
        price: "Bs 100 por hora / Bs 500 día completo",
        reservationRequired: true,
        capacity: "50 personas simultáneas",
        dressCode: "Formal / Smart casual",
        includes: ["WiFi ultrarrápido", "Equipos tecnológicos", "Café gourmet", "Asistencia ejecutiva", "Limpieza y mantenimiento"]
      },
      8: {
        title: "Tienda Boutique",
        description: "Espacio exclusivo con artículos de lujo, diseñadores locales y productos artesanales seleccionados",
        features: [
          "Colección de diseñadores locales e internacionales de renombre",
          "Bolsos de diseño, accesorios premium y joyería fina",
          "Cosméticos de lujo y fragancias exclusivas importadas",
          "Souvenirs personalizados con el logo del hotel",
          "Moda playa y resort wear de marcas premium",
          "Electrónica de última generación y gadgets de viaje",
          "Chocolates artesanales belgas y productos gourmet",
          "Equipo fotográfico profesional y accesorios de alta calidad",
          "Arte local contemporáneo y piezas decorativas únicas",
          "Servicio de envoltura de regalo premium y embalaje personalizado"
        ],
        price: "Varía según producto",
        reservationRequired: false,
        capacity: "30 personas simultáneas",
        dressCode: "Casual",
        includes: ["Asesoramiento personal", "Gift wrapping premium", "Tax free shopping", "Delivery a habitación", "Política de devolución 30 días"]
      }
    };
    
    return detailsMap[serviceId] || {
      title: "Servicio",
      description: "Información del servicio",
      features: ["Características del servicio"],
      price: "Consultar",
      reservationRequired: false,
      capacity: "Por confirmar",
      dressCode: "Casual",
      includes: ["Servicios básicos"]
    };
  };
  return (
    <section id="services" className="services-section" style={{ padding: '4rem 0', backgroundImage: isDarkMode ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' : 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title" style={{ 
            fontSize: 'clamp(1.8rem, 5vw, 3rem)', 
            fontWeight: 'bold',
            marginBottom: '1rem',
            backgroundImage: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Nuestros Servicios
          </h2>
          <p style={{ 
            fontSize: '1.2rem', 
            color: isDarkMode ? '#cbd5e0' : '#4a5568',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Descubre experiencias exclusivas diseñadas para tu bienestar, placer y confort absoluto durante tu estancia.
          </p>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ 
            display: 'inline-block', 
            width: '40px', 
            height: '40px', 
            border: '4px solid rgba(137, 247, 254, 0.3)', 
            borderTop: '4px solid #89f7fe', 
            borderRadius: '50%', 
            animation: 'spin 1s linear infinite' 
          }} />
          <p style={{ marginTop: '1rem', color: isDarkMode ? '#cbd5e0' : '#4a5568' }}>Cargando servicios...</p>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div style={{ margin: '1rem 2rem' }}>
          <ErrorMessage
            error={`${error} ${getFallbackNotice('servicios')}`}
            title="Problema al cargar servicios"
            onRetry={() => window.location.reload()}
          />
        </div>
      )}

      {/* Empty State */}
      {!loading && services.length === 0 && !error && (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: isDarkMode ? '#cbd5e0' : '#6b7280' }}>
            No hay servicios disponibles en este momento.
          </p>
        </div>
      )}

      {/* Horizontal Carousel */}
      {!loading && services.length > 0 && (
      <div style={{ position: 'relative' }}>
        {/* Left Arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            style={{
              position: 'absolute',
              left: '0.5rem',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.95)',
              border: 'none',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              color: '#374151',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(-50%)'; }}
          >
            ‹
          </button>
        )}

        {/* Right Arrow */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            style={{
              position: 'absolute',
              right: '0.5rem',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.95)',
              border: 'none',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              color: '#374151',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(-50%)'; }}
          >
            ›
          </button>
        )}

        {/* Scrollable Container */}
        <div
          ref={scrollRef}
          style={{
            display: 'flex',
            gap: '1.5rem',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollBehavior: 'smooth',
            padding: '1rem 2rem 2rem',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {services.map((service) => {
            const details = getServiceDetails(service.id);
            const schedule = service.schedule || details.features.find(feature => feature.startsWith('Horario:'))?.replace('Horario: ', '') || 'Por confirmar';
            const capacity = service.capacity || details.capacity || 'Por confirmar';

            return (
            <div
              key={service.id}
              onClick={() => showDetails(service)}
              style={{
                flex: '0 0 280px',
                scrollSnapAlign: 'start',
                backgroundColor: isDarkMode ? '#2d3748' : 'white',
                borderRadius: '1.5rem',
                overflow: 'hidden',
                boxShadow: isDarkMode ? '0 10px 30px rgba(0,0,0,0.3)' : '0 10px 30px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = isDarkMode ? '0 10px 30px rgba(0,0,0,0.3)' : '0 10px 30px rgba(0,0,0,0.1)';
              }}
            >
              {/* Image */}
              <div style={{
                height: '200px',
                backgroundImage: `url(${service.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  backgroundImage: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.7) 100%)'
                }} />
                {/* Category Badge */}
                <div style={{
                  position: 'absolute',
                  top: '0.75rem',
                  right: '0.75rem',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '2rem',
                  fontSize: '0.7rem',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  backgroundColor: service.category === 'principal' ? 'rgba(137, 247, 254, 0.9)' : 'rgba(254, 209, 99, 0.9)',
                  color: service.category === 'principal' ? '#065f6b' : '#7c5a04'
                }}>
                  {service.category === 'principal' ? 'Premium' : 'Adicional'}
                </div>
                <div style={{
                  position: 'absolute',
                  top: '0.75rem',
                  left: '0.75rem',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '2rem',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  backgroundColor: service.isAvailable ? 'rgba(34, 197, 94, 0.95)' : 'rgba(239, 68, 68, 0.95)',
                  color: 'white'
                }}>
                  {service.isAvailable ? 'Disponible' : 'No disponible'}
                </div>
                {/* Icon + Name overlay */}
                <div style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1rem',
                  right: '1rem',
                  color: 'white'
                }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                    {service.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.25rem' }}>
                <p style={{
                  color: isDarkMode ? '#d1d5db' : '#4a5568',
                  fontSize: '0.9rem',
                  lineHeight: '1.5',
                  marginBottom: '1.25rem',
                  minHeight: '2.7rem'
                }}>
                  {service.description}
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
                  <span><strong>Horario:</strong> {schedule}</span>
                  <span><strong>Cupo:</strong> {capacity}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    showDetails(service);
                  }}
                  style={{
                    width: '100%',
                    padding: '0.65rem 1rem',
                    backgroundImage: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.75rem',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 12px rgba(137, 247, 254, 0.25)'
                  }}
                >
                  Ver Detalles
                </button>
              </div>
            </div>
            );
          })}
        </div>

        {/* Scroll indicator dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
          {services.map((_, i) => (
            <div key={i} style={{
              width: '8px', height: '8px', borderRadius: '50%',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.15)',
              transition: 'all 0.3s ease'
            }} />
          ))}
        </div>
      </div>
      )}

      {/* Hide scrollbar CSS */}
      <style dangerouslySetInnerHTML={{ __html: `
        div[style*="overflowX: auto"]::-webkit-scrollbar { display: none; }
      ` }} />

      {/* Service Details Modal */}
      {showServiceDetails && selectedService && (
        <div
          onClick={closeDetails}
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="service-detail-modal"
            style={{
              backgroundColor: isDarkMode ? '#1f2937' : 'white',
              borderRadius: '1.5rem', padding: '1.5rem',
              maxWidth: '700px', width: '100%', maxHeight: '90vh',
              overflowY: 'auto', position: 'relative'
            }}
          >
            <button onClick={closeDetails} style={{
              position: 'absolute', top: '1rem', right: '1rem',
              backgroundColor: 'transparent', border: 'none',
              fontSize: '1.5rem', cursor: 'pointer',
              color: isDarkMode ? '#9ca3af' : '#6b7280', padding: '0.5rem'
            }}>X</button>

            {(() => {
              const details = getServiceDetails(selectedService.id);
              const schedule = selectedService.schedule || details.features.find(feature => feature.startsWith('Horario:'))?.replace('Horario: ', '') || 'Por confirmar';
              const capacity = selectedService.capacity || details.capacity || 'Por confirmar';
              return (
                <>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem', color: isDarkMode ? '#f3f4f6' : '#1f2937' }}>
                    {details.title}
                  </h3>
                  <p style={{ fontSize: '1.1rem', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                    {details.description}
                  </p>

                  <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))',
                    gap: '1rem', marginBottom: '2rem', padding: '1rem',
                    backgroundColor: isDarkMode ? '#374151' : '#f9fafb', borderRadius: '1rem'
                  }}>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '0.5rem' }}>Precio</h4>
                      <p style={{ fontSize: '1rem', color: isDarkMode ? '#f3f4f6' : '#1f2937', fontWeight: '500' }}>{details.price}</p>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '0.5rem' }}>Capacidad</h4>
                      <p style={{ fontSize: '1rem', color: isDarkMode ? '#f3f4f6' : '#1f2937', fontWeight: '500' }}>{capacity}</p>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '0.5rem' }}>Horario</h4>
                      <p style={{ fontSize: '1rem', color: isDarkMode ? '#f3f4f6' : '#1f2937', fontWeight: '500' }}>{schedule}</p>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '0.5rem' }}>Disponibilidad</h4>
                      <p style={{ fontSize: '1rem', color: selectedService.isAvailable ? '#22c55e' : '#ef4444', fontWeight: '700' }}>{selectedService.isAvailable ? 'Disponible' : 'No disponible'}</p>
                    </div>
                  </div>

                  <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: isDarkMode ? '#f3f4f6' : '#1f2937', marginBottom: '1rem' }}>
                      Características del Servicio
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {details.features.map((feature, index) => (
                        <li key={index} style={{
                          padding: '0.75rem', marginBottom: '0.5rem',
                          backgroundColor: isDarkMode ? '#374151' : '#f9fafb',
                          borderRadius: '0.5rem', fontSize: '0.95rem',
                          color: isDarkMode ? '#d1d5db' : '#374151',
                          borderLeft: '3px solid #89f7fe'
                        }}>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: isDarkMode ? '#f3f4f6' : '#1f2937', marginBottom: '1rem' }}>
                      ¿Qué Incluye?
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {details.includes.map((item, index) => (
                        <span key={index} style={{
                          padding: '0.5rem 1rem',
                          backgroundColor: isDarkMode ? 'rgba(137, 247, 254, 0.15)' : 'rgba(137, 247, 254, 0.1)',
                          color: '#0891b2', borderRadius: '2rem',
                          fontSize: '0.85rem', fontWeight: '500'
                        }}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button onClick={closeDetails} style={{
                      padding: '0.75rem 1.5rem', backgroundColor: 'transparent',
                      color: isDarkMode ? '#9ca3af' : '#6b7280',
                      border: `2px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`,
                      borderRadius: '0.5rem', fontSize: '1rem', fontWeight: '500',
                      cursor: 'pointer', transition: 'all 0.3s ease'
                    }}>Cerrar</button>
                    {details.reservationRequired && (
                      <button onClick={() => { closeDetails(); handleBooking(selectedService); }} style={{
                        padding: '0.75rem 1.5rem',
                        backgroundImage: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
                        color: 'white', border: 'none', borderRadius: '0.5rem',
                        fontSize: '1rem', fontWeight: '600', cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 15px rgba(137, 247, 254, 0.3)'
                      }}>Reservar Ahora</button>
                    )}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Service Booking Form Modal */}
      {showBookingForm && selectedService && (
        <div
          onClick={closeBookingForm}
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="service-booking-modal"
            style={{
              backgroundColor: isDarkMode ? '#1e293b' : 'white', borderRadius: '1.5rem', padding: '1.5rem',
              maxWidth: '600px', width: '100%', maxHeight: '90vh',
              overflowY: 'auto', position: 'relative'
            }}
          >
            <button onClick={closeBookingForm} style={{
              position: 'absolute', top: '1rem', right: '1rem',
              backgroundColor: 'transparent', border: 'none',
              fontSize: '1.5rem', cursor: 'pointer', color: isDarkMode ? '#9ca3af' : '#6b7280', padding: '0.5rem'
            }}>X</button>

            <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem', color: isDarkMode ? '#f3f4f6' : '#1f2937', textAlign: 'center' }}>
              Reservar {selectedService.name}
            </h3>
            <p style={{ fontSize: '1rem', color: isDarkMode ? '#9ca3af' : '#6b7280', marginBottom: '2rem', textAlign: 'center', lineHeight: '1.6' }}>
              Completa el formulario para confirmar tu reserva
            </p>

            <form onSubmit={handleSubmitBooking}>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#374151', fontSize: '0.9rem', fontWeight: '600' }}>Nombre Completo *</label>
                  <input type="text" required value={bookingData.name} onChange={(e) => handleInputChange('name', e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', border: `2px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`, borderRadius: '0.5rem', fontSize: '1rem', transition: 'all 0.3s ease', boxSizing: 'border-box', backgroundColor: isDarkMode ? '#374151' : '#fff', color: isDarkMode ? '#f3f4f6' : '#1f2937' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#374151', fontSize: '0.9rem', fontWeight: '600' }}>Email *</label>
                  <input type="email" required value={bookingData.email} onChange={(e) => handleInputChange('email', e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', border: `2px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`, borderRadius: '0.5rem', fontSize: '1rem', transition: 'all 0.3s ease', boxSizing: 'border-box', backgroundColor: isDarkMode ? '#374151' : '#fff', color: isDarkMode ? '#f3f4f6' : '#1f2937' }} />
                </div>
              </div>

              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#374151', fontSize: '0.9rem', fontWeight: '600' }}>Telefono *</label>
                  <input type="tel" required value={bookingData.phone} onChange={(e) => handleInputChange('phone', e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', border: `2px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`, borderRadius: '0.5rem', fontSize: '1rem', transition: 'all 0.3s ease', boxSizing: 'border-box', backgroundColor: isDarkMode ? '#374151' : '#fff', color: isDarkMode ? '#f3f4f6' : '#1f2937' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#374151', fontSize: '0.9rem', fontWeight: '600' }}>Fecha *</label>
                  <input type="date" required value={bookingData.date} onChange={(e) => handleInputChange('date', e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', border: `2px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`, borderRadius: '0.5rem', fontSize: '1rem', transition: 'all 0.3s ease', boxSizing: 'border-box', backgroundColor: isDarkMode ? '#374151' : '#fff', color: isDarkMode ? '#f3f4f6' : '#1f2937' }} />
                </div>
              </div>

              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#374151', fontSize: '0.9rem', fontWeight: '600' }}>Hora *</label>
                  <select required value={bookingData.time} onChange={(e) => handleInputChange('time', e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', border: `2px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`, borderRadius: '0.5rem', fontSize: '1rem', transition: 'all 0.3s ease', boxSizing: 'border-box', backgroundColor: isDarkMode ? '#374151' : '#fff', color: isDarkMode ? '#f3f4f6' : '#1f2937' }}>
                    <option value="">Seleccionar hora</option>
                    <option value="09:00">9:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                    <option value="16:00">4:00 PM</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="20:00">8:00 PM</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#374151', fontSize: '0.9rem', fontWeight: '600' }}>Numero de Personas *</label>
                  <select required value={bookingData.guests} onChange={(e) => handleInputChange('guests', e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', border: `2px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`, borderRadius: '0.5rem', fontSize: '1rem', transition: 'all 0.3s ease', boxSizing: 'border-box', backgroundColor: isDarkMode ? '#374151' : '#fff', color: isDarkMode ? '#f3f4f6' : '#1f2937' }}>
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <option key={n} value={n}>{n} persona{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: isDarkMode ? '#d1d5db' : '#374151', fontSize: '0.9rem', fontWeight: '600' }}>Solicitudes Especiales</label>
                <textarea value={bookingData.specialRequests} onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                  placeholder="Alguna restriccion alimentaria, preferencias especiales, etc." rows={3}
                  style={{ width: '100%', padding: '0.75rem', border: `2px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`, borderRadius: '0.5rem', fontSize: '1rem', fontFamily: 'inherit', resize: 'vertical', transition: 'all 0.3s ease', boxSizing: 'border-box', backgroundColor: isDarkMode ? '#374151' : '#fff', color: isDarkMode ? '#f3f4f6' : '#1f2937' }} />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" onClick={closeBookingForm} style={{
                  padding: '0.75rem 1.5rem', backgroundColor: 'transparent', color: isDarkMode ? '#d1d5db' : '#6b7280',
                  border: `2px solid ${isDarkMode ? '#4b5563' : '#e5e7eb'}`, borderRadius: '0.5rem', fontSize: '1rem',
                  fontWeight: '500', cursor: 'pointer', transition: 'all 0.3s ease'
                }}>Cancelar</button>
                <button type="submit" style={{
                  padding: '0.75rem 1.5rem',
                  backgroundImage: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
                  color: 'white', border: 'none', borderRadius: '0.5rem',
                  fontSize: '1rem', fontWeight: '600', cursor: 'pointer',
                  transition: 'all 0.3s ease', boxShadow: '0 4px 15px rgba(137, 247, 254, 0.3)'
                }}>Confirmar Reserva</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default SimpleServices;
