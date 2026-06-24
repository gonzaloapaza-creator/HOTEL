import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import LegalModals from './LegalModals';

const Footer = ({ isDarkMode }) => {
  return (
    <footer style={{
      backgroundColor: isDarkMode ? '#0f172a' : '#1f2937',
      color: '#ffffff',
      transition: 'background-color 0.3s ease'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '3rem 1rem'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Hotel Info */}
          <div style={{ gridColumn: '1 / -1', maxWidth: '500px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <img 
                src="/Logo_Oasis_Resort_Hotel.png" 
                alt="Oasis Resort Logo" 
                style={{
                  width: '48px',
                  height: '48px',
                  marginRight: '0.75rem',
                  objectFit: 'contain'
                }}
              />
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#60a5fa'
              }}>Oasis Resort</h3>
            </div>
            <p style={{
              color: '#d1d5db',
              marginBottom: '1.5rem',
              lineHeight: '1.6'
            }}>
              Experimenta el lujo y la comodidad en nuestro paraíso tropical. 
              Donde cada momento se convierte en un recuerdo inolvidable.
            </p>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#9ca3af'
              }}>
                <MapPin size={18} color="#60a5fa" />
                <span>Av. Mariscal Santa Cruz #1234, La Paz, Bolivia</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#9ca3af'
              }}>
                <Phone size={18} color="#10b981" />
                <span>+591 2 2123456 / +591 777 12345</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#9ca3af'
              }}>
                <Mail size={18} color="#f59e0b" />
                <span>info@hoteloasisresort.bo</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#9ca3af'
              }}>
                <Clock size={18} color="#a855f7" />
                <span>Lun-Vie: 8:00-20:00, Sab-Dom: 9:00-18:00</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: '#fbbf24'
            }}>Enlaces Rápidos</h4>
            <ul style={{ display: 'grid', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
              {['Inicio', 'Habitaciones', 'Servicios', 'Eventos', 'Galería', 'Contacto'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    style={{
                      color: '#d1d5db',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#60a5fa'}
                    onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: '#fbbf24'
            }}>Servicios</h4>
            <ul style={{ display: 'grid', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
              {['Spa & Wellness', 'Restaurante Gourmet', 'Piscina Infinity', 'Lounge & Bar', 'Business Center', 'Tours & Actividades'].map((service) => (
                <li key={service}>
                  <span style={{ color: '#d1d5db' }}>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: '#fbbf24'
            }}>Legal</h4>
            <LegalModals isDarkMode={isDarkMode} />
          </div>
        </div>

        {/* Divider & Bottom Section */}
        <div style={{
          borderTop: `1px solid ${isDarkMode ? '#1f2937' : '#374151'}`,
          marginTop: '2rem',
          paddingTop: '2rem'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{
              color: '#9ca3af',
              fontSize: '0.875rem',
              textAlign: 'center'
            }}>
              © 2026 Oasis Resort - Todos los derechos reservados | La Paz, Bolivia
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
