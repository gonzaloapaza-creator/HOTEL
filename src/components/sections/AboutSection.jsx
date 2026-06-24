import React from 'react';

const AboutSection = ({ isDarkMode }) => {
  const cards = [
    {
      title: 'Nuestra Historia',
      text: 'Fundado en 2010, el Hotel Oasis Resort nace del sueño de crear un espacio donde los visitantes puedan experimentar la verdadera esencia de Bolivia.'
    },
    {
      title: 'Nuestra Misión',
      text: 'Ofrecer una experiencia hotelera excepcional que celebre la riqueza cultural de Bolivia, combinando servicio de clase mundial con la autenticidad de nuestras tradiciones.'
    },
    {
      title: 'Nuestra Visión',
      text: 'Ser el referente de hospitalidad en Bolivia, reconocido por fusionar el encanto de nuestra tierra con estándares internacionales de servicio, convirtiendo cada estadía en una experiencia inolvidable.'
    }
  ];

  return (
    <section
      id="about"
      style={{
        padding: 'clamp(2rem, 5vw, 5rem) 0',
        backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
        transition: 'background-color 0.3s ease'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(1.5rem, 4vw, 4rem)' }}>
          <h2 style={{
            fontSize: 'clamp(1.2rem, 4vw, 2.5rem)',
            fontWeight: 'bold',
            color: isDarkMode ? '#ffffff' : '#1f2937',
            marginBottom: '0.75rem',
            position: 'relative',
            display: 'inline-block'
          }}>
            Sobre Nosotros
            <span style={{
              position: 'absolute',
              bottom: '-8px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '50px',
              height: '3px',
              backgroundImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
              borderRadius: '2px'
            }} />
          </h2>
          <p style={{
            fontSize: 'clamp(0.8rem, 2.5vw, 1.1rem)',
            color: isDarkMode ? '#d1d5db' : '#6b7280',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: '1.7',
            padding: '0 0.5rem'
          }}>
            Bienvenidos a Oasis Resort, donde la calidez boliviana se encuentra con el lujo internacional.
            Ubicado en el corazón de Bolivia, ofrecemos una experiencia única que combina tradición y elegancia.
          </p>
        </div>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div style={{
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          paddingBottom: '0.75rem',
          marginBottom: 'clamp(1.5rem, 4vw, 4rem)'
        }}>
          <div style={{
            display: 'flex',
            gap: 'clamp(0.75rem, 2vw, 1.5rem)',
            minWidth: 'max-content',
            padding: '0.25rem 0.25rem 0.5rem'
          }}>
            {cards.map((card, i) => (
              <div key={i} style={{
                width: 'clamp(220px, 60vw, 320px)',
                flexShrink: 0,
                backgroundColor: isDarkMode ? '#2d3748' : '#ffffff',
                padding: 'clamp(1rem, 3vw, 2rem)',
                borderRadius: '1rem',
                boxShadow: isDarkMode ? '0 8px 32px rgba(0,0,0,0.3)' : '0 8px 32px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease'
              }}>
                <h3 style={{
                  fontSize: 'clamp(1rem, 3vw, 1.5rem)',
                  fontWeight: 'bold',
                  color: isDarkMode ? '#ffffff' : '#1f2937',
                  marginBottom: '0.75rem'
                }}>
                  {card.title}
                </h3>
                <p style={{
                  color: isDarkMode ? '#d1d5db' : '#6b7280',
                  lineHeight: '1.6',
                  fontSize: 'clamp(0.78rem, 2vw, 0.95rem)',
                  margin: 0
                }}>
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
