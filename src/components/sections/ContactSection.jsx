import React, { useState } from 'react';
import { useApi } from '../../hooks/useApi';
import { api } from '../../services/api';
import { MapPin, Phone, Mail, Clock, Send, User, AtSign, MessageSquare, FileText } from 'lucide-react';
import ErrorMessage from '../ErrorMessage.jsx';
import { getFriendlyErrorMessage } from '../../utils/errorMessages';
import { sanitizeLetters, sanitizePhone, sanitizeText, validateEmail, validateName, validatePhone, validateRequired, validateText } from '../../utils/formValidation';

const ContactSection = ({ isDarkMode }) => {
  const { execute, loading } = useApi();
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleInputChange = (e) => {
    const sanitizers = {
      nombre: sanitizeLetters,
      telefono: sanitizePhone,
      asunto: sanitizeText,
      mensaje: sanitizeText
    };
    const sanitize = sanitizers[e.target.name] || ((value) => value);
    setFormData({
      ...formData,
      [e.target.name]: sanitize(e.target.value)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateName(formData.nombre)) {
      setSubmitError('El nombre solo debe contener letras y espacios.');
      return;
    }
    if (!validateEmail(formData.email)) {
      setSubmitError('Ingresa un correo electrónico válido.');
      return;
    }
    if (formData.telefono && !validatePhone(formData.telefono)) {
      setSubmitError('Ingresa un teléfono válido, solo números, espacios, +, guiones o paréntesis.');
      return;
    }
    if (!validateRequired(formData.asunto) || !validateText(formData.asunto)) {
      setSubmitError('El asunto solo debe contener letras, números y signos válidos.');
      return;
    }
    if (!validateRequired(formData.mensaje) || !validateText(formData.mensaje)) {
      setSubmitError('El mensaje solo debe contener letras, números y signos válidos.');
      return;
    }
    
    try {
      await execute(api.createContactMessage, formData);
      setSubmitted(true);
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        asunto: '',
        mensaje: ''
      });
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err) {
      setSubmitError(getFriendlyErrorMessage(err, 'No pudimos enviar tu mensaje. Revisa tu conexión, espera unos segundos y vuelve a intentarlo.'));
    }
  };

  return (
    <section 
      id="contact" 
      style={{
        padding: '5rem 0',
        backgroundColor: isDarkMode ? '#1a1a1a' : '#f9fafb',
        transition: 'background-color 0.3s ease'
      }}
    >
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '4rem'
        }}>
          <h2 style={{
            fontSize: 'clamp(1.6rem, 5vw, 2.5rem)',
            fontWeight: 'bold',
            color: isDarkMode ? '#ffffff' : '#1f2937',
            marginBottom: '1rem',
            position: 'relative',
            display: 'inline-block'
          }}>
            Contacto
            <span style={{
              position: 'absolute',
              bottom: '-10px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '60px',
              height: '4px',
              backgroundImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
              borderRadius: '2px'
            }}></span>
          </h2>
          <p style={{
            fontSize: '1.1rem',
            color: isDarkMode ? '#d1d5db' : '#6b7280',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.8'
          }}>
            Estamos aquí para ayudarte. Contáctanos y descubre cómo podemos hacer tu estancia inolvidable.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            backgroundColor: isDarkMode ? '#2d3748' : '#ffffff',
            padding: '2rem',
            borderRadius: '1rem',
            boxShadow: isDarkMode ? '0 8px 32px rgba(0, 0, 0, 0.3)' : '0 8px 32px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: isDarkMode ? '#ffffff' : '#1f2937',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <MapPin size={20} color="white" />
              </div>
              Información de Contacto
            </h3>

            <div style={{
              display: 'grid',
              gap: '1.25rem'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '1rem',
                backgroundColor: isDarkMode ? '#1f2937' : '#f9fafb',
                borderRadius: '0.75rem',
                transition: 'all 0.3s ease'
              }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '0.75rem',
                  backgroundColor: isDarkMode ? '#374151' : '#e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <MapPin size={22} color="#fa709a" />
                </div>
                <div>
                  <div style={{
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                    color: isDarkMode ? '#ffffff' : '#1f2937'
                  }}>Dirección</div>
                  <div style={{ color: isDarkMode ? '#d1d5db' : '#6b7280', lineHeight: '1.5' }}>
                    Av. Mariscal Santa Cruz #1234<br />
                    Zona Centro, La Paz, Bolivia
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '1rem',
                backgroundColor: isDarkMode ? '#1f2937' : '#f9fafb',
                borderRadius: '0.75rem',
                transition: 'all 0.3s ease'
              }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '0.75rem',
                  backgroundColor: isDarkMode ? '#374151' : '#e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Phone size={22} color="#10b981" />
                </div>
                <div>
                  <div style={{
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                    color: isDarkMode ? '#ffffff' : '#1f2937'
                  }}>Teléfonos</div>
                  <div style={{ color: isDarkMode ? '#d1d5db' : '#6b7280', lineHeight: '1.5' }}>
                    <div>Fijo: +591 2 2123456</div>
                    <div>Celular: +591 777 12345</div>
                    <div>WhatsApp: +591 777 12346</div>
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '1rem',
                backgroundColor: isDarkMode ? '#1f2937' : '#f9fafb',
                borderRadius: '0.75rem',
                transition: 'all 0.3s ease'
              }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '0.75rem',
                  backgroundColor: isDarkMode ? '#374151' : '#e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Mail size={22} color="#3b82f6" />
                </div>
                <div>
                  <div style={{
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                    color: isDarkMode ? '#ffffff' : '#1f2937'
                  }}>Correo Electrónico</div>
                  <div style={{ color: isDarkMode ? '#d1d5db' : '#6b7280', lineHeight: '1.5' }}>
                    <div>info@hoteloasisresort.bo</div>
                    <div>reservas@hoteloasisresort.bo</div>
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '1rem',
                backgroundColor: isDarkMode ? '#1f2937' : '#f9fafb',
                borderRadius: '0.75rem',
                transition: 'all 0.3s ease'
              }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '0.75rem',
                  backgroundColor: isDarkMode ? '#374151' : '#e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Clock size={22} color="#f59e0b" />
                </div>
                <div>
                  <div style={{
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                    color: isDarkMode ? '#ffffff' : '#1f2937'
                  }}>Horario de Atención</div>
                  <div style={{ color: isDarkMode ? '#d1d5db' : '#6b7280', lineHeight: '1.5' }}>
                    <div>Lunes a Viernes: 8:00 - 20:00</div>
                    <div>Sábado: 9:00 - 18:00</div>
                    <div>Domingo: 10:00 - 16:00</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{
            backgroundColor: isDarkMode ? '#2d3748' : '#ffffff',
            padding: '2rem',
            borderRadius: '1rem',
            boxShadow: isDarkMode ? '0 8px 32px rgba(0, 0, 0, 0.3)' : '0 8px 32px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: isDarkMode ? '#ffffff' : '#1f2937',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundImage: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Send size={20} color="white" />
              </div>
              Envíanos un Mensaje
            </h3>

            {submitError && (
              <div style={{ marginBottom: '1rem' }}>
                <ErrorMessage
                  error={submitError}
                  title="No se pudo enviar el mensaje"
                  onRetry={() => setSubmitError(null)}
                />
              </div>
            )}
            
            {submitted ? (
              <div style={{
                textAlign: 'center',
                padding: '2rem',
                backgroundColor: isDarkMode ? 'rgba(34, 197, 94, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                borderRadius: '0.5rem',
                color: '#22c55e'
              }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  Mensaje Enviado
                </h4>
                <p>Gracias por contactarnos. Te responderemos a la brevedad.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.5rem',
                      color: isDarkMode ? '#d1d5db' : '#374151',
                      fontWeight: '500'
                    }}>
                      <User size={16} />
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                        borderRadius: '0.5rem',
                        backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                        color: isDarkMode ? '#ffffff' : '#000000',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.5rem',
                      color: isDarkMode ? '#d1d5db' : '#374151',
                      fontWeight: '500'
                    }}>
                      <AtSign size={16} />
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                        borderRadius: '0.5rem',
                        backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                        color: isDarkMode ? '#ffffff' : '#000000',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.5rem',
                      color: isDarkMode ? '#d1d5db' : '#374151',
                      fontWeight: '500'
                    }}>
                      <Phone size={16} />
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                        borderRadius: '0.5rem',
                        backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                        color: isDarkMode ? '#ffffff' : '#000000',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.5rem',
                      color: isDarkMode ? '#d1d5db' : '#374151',
                      fontWeight: '500'
                    }}>
                      <FileText size={16} />
                      Asunto *
                    </label>
                    <input
                      type="text"
                      name="asunto"
                      value={formData.asunto}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                        borderRadius: '0.5rem',
                        backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                        color: isDarkMode ? '#ffffff' : '#000000',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.5rem',
                    color: isDarkMode ? '#d1d5db' : '#374151',
                    fontWeight: '500'
                  }}>
                    <MessageSquare size={16} />
                    Mensaje *
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleInputChange}
                    required
                    rows="5"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                      borderRadius: '0.5rem',
                      backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                      color: isDarkMode ? '#ffffff' : '#000000',
                      fontSize: '1rem',
                      resize: 'vertical',
                      minHeight: '120px'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundImage: loading 
                      ? 'linear-gradient(135deg, #9ca3af 0%, #d1d5db 100%)'
                      : 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: loading 
                      ? '0 4px 15px rgba(156, 163, 175, 0.3)'
                      : '0 4px 15px rgba(250, 112, 154, 0.3)',
                    opacity: loading ? 0.7 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 25px rgba(250, 112, 154, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(250, 112, 154, 0.3)';
                    }
                  }}
                >
                  {loading ? 'Enviando...' : 'Enviar Mensaje'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
