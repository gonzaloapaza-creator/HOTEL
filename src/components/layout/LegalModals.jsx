import React, { useState } from 'react';
import { X, FileText, Shield, Calendar, HelpCircle } from 'lucide-react';

const LegalModals = ({ isDarkMode }) => {
  const [activeModal, setActiveModal] = useState(null);

  const modals = {
    terminos: {
      title: 'Términos y Condiciones',
      icon: FileText,
      content: [
        {
          subtitle: '1. Aceptación de Términos',
          text: 'Al utilizar los servicios de Oasis Resort, usted acepta cumplir con estos términos y condiciones. Se recomienda leer detenidamente antes de realizar cualquier reserva.'
        },
        {
          subtitle: '2. Reservas y Pagos',
          text: 'Todas las reservas requieren un anticipo del 30% para confirmar la disponibilidad. Los pagos pueden realizarse mediante transferencia bancaria, tarjeta de crédito/débito o efectivo en recepción.'
        },
        {
          subtitle: '3. Responsabilidades del Huésped',
          text: 'El huésped es responsable de cualquier daño causado a las instalaciones durante su estadía. Está prohibido el consumo de sustancias ilícitas y comportamientos que perturben a otros huéspedes.'
        },
        {
          subtitle: '4. Modificaciones',
          text: 'Oasis Resort se reserva el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigor desde su publicación en el sitio web.'
        }
      ]
    },
    privacidad: {
      title: 'Política de Privacidad',
      icon: Shield,
      content: [
        {
          subtitle: '1. Recopilación de Datos',
          text: 'Recopilamos información personal necesaria para procesar reservas: nombre, documento de identidad, correo electrónico y número de teléfono. Esta información se utiliza exclusivamente para fines de hospedaje.'
        },
        {
          subtitle: '2. Protección de Información',
          text: 'Sus datos personales están protegidos bajo la Ley N° 1266 de Protección de Datos Personales de Bolivia. Implementamos medidas de seguridad para prevenir accesos no autorizados.'
        },
        {
          subtitle: '3. Uso de la Información',
          text: 'La información se utiliza únicamente para: confirmar reservas, comunicarnos sobre su estadía, procesar pagos y enviar promociones (solo si usted lo autoriza).'
        },
        {
          subtitle: '4. Derechos del Titular',
          text: 'Usted tiene derecho a acceder, rectificar y eliminar sus datos personales. Para ejercer estos derechos, contacte a nuestro departamento de privacidad.'
        }
      ]
    },
    cancelacion: {
      title: 'Política de Cancelación',
      icon: Calendar,
      content: [
        {
          subtitle: '1. Cancelación con 7+ días de anticipación',
          text: 'Si cancela con al menos 7 días antes de la fecha de llegada, se reembolsará el 100% del anticipo realizado, menos costos administrativos (10%).'
        },
        {
          subtitle: '2. Cancelación 3-6 días antes',
          text: 'Cancelaciones entre 3 y 6 días antes de la llegada tienen un cargo del 50% del anticipo. El 50% restante puede usarse como crédito para futuras estadías.'
        },
        {
          subtitle: '3. Cancelación menos de 48 horas',
          text: 'Cancelaciones con menos de 48 horas de anticipación no tienen derecho a reembolso. El monto puede transferirse a otra fecha sujeto a disponibilidad.'
        },
        {
          subtitle: '4. No Show',
          text: 'En caso de no presentarse el día de la reserva sin previo aviso, se cobrará el 100% de la primera noche. Las noches restantes pueden reprogramarse con 24h de anticipación.'
        }
      ]
    },
    faq: {
      title: 'Preguntas Frecuentes',
      icon: HelpCircle,
      content: [
        {
          subtitle: 'Horario de Check-in y Check-out',
          text: 'El check-in es a partir de las 14:00 hrs y el check-out hasta las 12:00 hrs. Early check-in y late check-out disponibles según disponibilidad con cargo adicional.'
        },
        {
          subtitle: 'Politica de Mascotas',
          text: 'Aceptamos mascotas pequeñas en habitaciones designadas. Se aplica un cargo de limpieza de Bs 150 por estadía. Las mascotas no pueden ingresar a áreas comunes de restaurante y piscina.'
        },
        {
          subtitle: 'Estacionamiento',
          text: 'Contamos con estacionamiento privado gratuito para huéspedes. El horario de acceso es 24/7 con vigilancia. No nos hacemos responsables por objetos dejados en vehículos.'
        },
        {
          subtitle: 'Desayuno Incluido',
          text: 'Todas las reservas incluyen desayuno buffet continental de 7:00 a 10:00 hrs en nuestro Restaurante Gourmet. Opciones vegetarianas y sin gluten disponibles previa solicitud.'
        }
      ]
    }
  };

  const closeModal = () => setActiveModal(null);

  return (
    <>
      {/* Links in Footer */}
      <ul style={{ display: 'grid', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
        {[
          { key: 'terminos', label: 'Términos y Condiciones' },
          { key: 'privacidad', label: 'Política de Privacidad' },
          { key: 'cancelacion', label: 'Política de Cancelación' },
          { key: 'faq', label: 'Preguntas Frecuentes' }
        ].map((item) => (
          <li key={item.key}>
            <button
              onClick={() => setActiveModal(item.key)}
              style={{
                color: '#d1d5db',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                display: 'inline-block',
                fontSize: '0.875rem',
                padding: 0,
                fontFamily: 'inherit'
              }}
              onMouseEnter={(e) => e.target.style.color = '#60a5fa'}
              onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Modal */}
      {activeModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem'
          }}
          onClick={closeModal}
        >
          <div
            style={{
              backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
              borderRadius: '1rem',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '80vh',
              overflow: 'auto',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              style={{
                padding: '1.5rem',
                borderBottom: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {React.createElement(modals[activeModal].icon, { size: 24, color: 'white' })}
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', margin: 0 }}>
                  {modals[activeModal].title}
                </h3>
              </div>
              <button
                onClick={closeModal}
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
              >
                <X size={20} color="white" />
              </button>
            </div>

            {/* Content */}
            <div style={{ padding: '1.5rem' }}>
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  marginBottom: '1.5rem',
                  flexWrap: 'wrap'
                }}
              >
                {Object.keys(modals).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveModal(key)}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '2rem',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.8rem',
                      fontWeight: '500',
                      transition: 'all 0.2s ease',
                      backgroundColor: activeModal === key
                        ? 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
                        : isDarkMode ? '#374151' : '#f3f4f6',
                      color: activeModal === key ? 'white' : isDarkMode ? '#d1d5db' : '#6b7280'
                    }}
                  >
                    {modals[key].title.split(' ')[0]}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gap: '1.25rem' }}>
                {modals[activeModal].content.map((section, index) => (
                  <div
                    key={index}
                    style={{
                      padding: '1rem',
                      backgroundColor: isDarkMode ? '#111827' : '#f9fafb',
                      borderRadius: '0.5rem',
                      borderLeft: '4px solid #fa709a'
                    }}
                  >
                    <h4
                      style={{
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        color: isDarkMode ? '#ffffff' : '#1f2937',
                        marginBottom: '0.5rem'
                      }}
                    >
                      {section.subtitle}
                    </h4>
                    <p
                      style={{
                        fontSize: '0.875rem',
                        color: isDarkMode ? '#d1d5db' : '#6b7280',
                        lineHeight: '1.6',
                        margin: 0
                      }}
                    >
                      {section.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div
              style={{
                padding: '1rem 1.5rem',
                borderTop: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                textAlign: 'center'
              }}
            >
              <button
                onClick={closeModal}
                style={{
                  padding: '0.75rem 2rem',
                  backgroundImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LegalModals;
