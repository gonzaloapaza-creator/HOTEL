import React, { useState } from 'react';
import { Menu, X, Home, Bed, Calendar, Image, Phone, Moon, Sun, Star, LogIn, LogOut, User, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.jsx';
import AuthModal from './auth/AuthModal.jsx';

const Navbar = ({ isDarkMode, toggleDarkMode }) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const scrollToSection = (sectionId) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showNotification('Navegando a inicio...', 'success');
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        showNotification(`Navegando a ${sectionId}...`, 'success');
      }
    }
    setShowMobileMenu(false);
  };

  const navButtons = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'rooms', label: 'Habitaciones', icon: Bed },
    { id: 'services', label: 'Servicios', icon: Calendar },
    { id: 'events', label: 'Eventos', icon: Star },
    { id: 'gallery', label: 'Galería', icon: Image },
    { id: 'contact', label: 'Contacto', icon: Phone }
  ];

  const accountButton = isAdmin
    ? { id: 'admin', label: 'Admin', icon: Shield }
    : { id: 'account', label: 'Mi cuenta', icon: User };

  const handleLogout = () => {
    logout();
    showNotification('Sesión cerrada correctamente', 'success');
    setShowMobileMenu(false);
  };

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: isDarkMode ? 'rgba(26, 26, 26, 0.98)' : 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(20px)',
        boxShadow: isDarkMode ? '0 8px 32px rgba(0, 0, 0, 0.5)' : '0 8px 32px rgba(0, 0, 0, 0.25)',
        borderBottom: `2px solid ${isDarkMode ? '#fa709a' : '#fa709a'}`,
        transition: 'all 0.3s ease'
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '0 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '48px',
              height: '48px',
              backgroundImage: 'url("/Logo_Oasis_Resort_Hotel.png")',
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }} />
            <div style={{ marginLeft: '0.75rem' }}>
              <div style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: isDarkMode ? '#ffffff' : '#1f2937',
                marginBottom: '0.2rem'
              }}>
                Hotel Oasis Resort
              </div>
              <div style={{
                fontSize: '0.75rem',
                color: isDarkMode ? '#d1d5db' : '#6b7280'
              }}>
                Tu paraíso tropical
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }} className="desktop-nav">
            {navButtons.map((button) => {
              const Icon = button.icon;
              return (
                <button
                  key={button.id}
                  onClick={() => scrollToSection(button.id)}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: 'transparent',
                    color: isDarkMode ? '#ffffff' : '#1f2937',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = isDarkMode ? 'rgba(250, 112, 154, 0.2)' : 'rgba(250, 112, 154, 0.1)';
                    e.target.style.color = '#fa709a';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = isDarkMode ? '#ffffff' : '#1f2937';
                  }}
                >
                  <Icon size={16} />
                  <span>
                    {button.label}
                  </span>
                </button>
              );
            })}
            {isAuthenticated && (
              <button
                onClick={() => scrollToSection(accountButton.id)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: isDarkMode ? 'rgba(250, 112, 154, 0.18)' : 'rgba(250, 112, 154, 0.1)',
                  color: isDarkMode ? '#ffffff' : '#1f2937',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '0.9rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <accountButton.icon size={16} />
                <span>{accountButton.label}</span>
              </button>
            )}
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                title={`Cerrar sesión de ${user?.nombre || 'usuario'}`}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: 'transparent',
                  color: isDarkMode ? '#ffffff' : '#1f2937',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <LogOut size={16} />
                <span>Salir</span>
              </button>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                style={{
                  padding: '0.5rem 1rem',
                  background: 'linear-gradient(135deg, #fa709a, #fee140)',
                  color: '#111827',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '0.9rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <LogIn size={16} />
                <span>Entrar</span>
              </button>
            )}
            <button
              onClick={toggleDarkMode}
              style={{
                padding: '0.4rem',
                backgroundColor: 'transparent',
                color: isDarkMode ? '#ffffff' : '#1f2937',
                border: 'none',
                borderRadius: '0.4rem',
                fontSize: '0.8rem',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = isDarkMode ? 'rgba(250, 112, 154, 0.2)' : 'rgba(250, 112, 154, 0.1)';
                e.target.style.color = '#fa709a';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = isDarkMode ? '#ffffff' : '#1f2937';
              }}
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div style={{
            display: 'none',
            alignItems: 'center',
            gap: '0.5rem'
          }} className="mobile-menu-buttons">
            <button
              onClick={toggleDarkMode}
              style={{
                padding: '0.4rem',
                backgroundColor: 'transparent',
                color: isDarkMode ? '#ffffff' : '#1f2937',
                border: 'none',
                borderRadius: '0.4rem',
                fontSize: '0.8rem',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              style={{
                padding: '0.4rem',
                backgroundColor: 'transparent',
                color: isDarkMode ? '#ffffff' : '#1f2937',
                border: 'none',
                borderRadius: '0.4rem',
                fontSize: '0.8rem',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {showMobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div style={{
          position: 'fixed',
          top: '64px',
          left: 0,
          right: 0,
          backgroundColor: isDarkMode ? 'rgba(26, 26, 26, 0.98)' : 'rgba(255, 255, 255, 0.98)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.25)',
          borderBottom: `2px solid ${isDarkMode ? '#fa709a' : '#fa709a'}`,
          zIndex: 40,
          transition: 'all 0.3s ease'
        }}>
          <div style={{
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}>
            {navButtons.map((button) => {
              const Icon = button.icon;
              return (
                <button
                  key={button.id}
                  onClick={() => scrollToSection(button.id)}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundColor: 'transparent',
                    color: isDarkMode ? '#ffffff' : '#1f2937',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = isDarkMode ? 'rgba(250, 112, 154, 0.2)' : 'rgba(250, 112, 154, 0.1)';
                    e.target.style.color = '#fa709a';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = isDarkMode ? '#ffffff' : '#1f2937';
                  }}
                >
                  <Icon size={20} />
                  {button.label}
                </button>
              );
            })}
            {isAuthenticated && (
              <button
                onClick={() => scrollToSection(accountButton.id)}
                style={{
                  width: '100%',
                  padding: '1rem',
                  backgroundColor: 'transparent',
                  color: isDarkMode ? '#ffffff' : '#1f2937',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  textAlign: 'left'
                }}
              >
                <accountButton.icon size={20} />
                {accountButton.label}
              </button>
            )}
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                style={{
                  width: '100%',
                  padding: '1rem',
                  backgroundColor: 'transparent',
                  color: isDarkMode ? '#ffffff' : '#1f2937',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  textAlign: 'left'
                }}
              >
                <LogOut size={20} />
                Salir
              </button>
            ) : (
              <button
                onClick={() => {
                  setShowAuthModal(true);
                  setShowMobileMenu(false);
                }}
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'linear-gradient(135deg, #fa709a, #fee140)',
                  color: '#111827',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  textAlign: 'left'
                }}
              >
                <LogIn size={20} />
                Entrar
              </button>
            )}
          </div>
        </div>
      )}

      {showAuthModal && <AuthModal isDarkMode={isDarkMode} onClose={() => setShowAuthModal(false)} />}

      {/* Notification */}
      {notification && (
        <div style={{
          position: 'fixed',
          top: '90px',
          right: '20px',
          backgroundColor: notification.type === 'success' ? '#10b981' : '#3b82f6',
          color: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '0.5rem',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.25)',
          zIndex: 100,
          transition: 'all 0.3s ease'
        }} className="notification">
          {notification.message}
        </div>
      )}

      {/* CSS for responsive navigation */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-buttons {
            display: none !important;
          }
        }
        
        @media (max-width: 767px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-buttons {
            display: flex !important;
          }
        }
      ` }} />
    </>
  );
};

export default Navbar;
