import React from 'react';
import { User, ShieldCheck, CalendarDays } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const CustomerDashboard = ({ isDarkMode }) => {
  const { user } = useAuth();

  if (!user || user.rol === 'admin') {
    return null;
  }

  return (
    <section id="account" style={{
      padding: '4rem 1rem',
      backgroundColor: isDarkMode ? '#111827' : '#f9fafb'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
          color: isDarkMode ? '#ffffff' : '#111827',
          borderRadius: '1.25rem',
          padding: '2rem',
          boxShadow: '0 15px 40px rgba(0,0,0,0.12)',
          border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`
        }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, margin: 0, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <User color="#fa709a" /> Mi cuenta cliente
          </h2>
          <p style={{ color: isDarkMode ? '#d1d5db' : '#6b7280', marginTop: '0.5rem' }}>
            Bienvenido, {user.nombre} {user.apellido}. Desde aquí puedes identificarte como cliente para futuras reservas.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
            <div style={{ padding: '1rem', borderRadius: '1rem', backgroundColor: isDarkMode ? '#111827' : '#f3f4f6' }}>
              <ShieldCheck color="#10b981" />
              <h3 style={{ margin: '0.5rem 0' }}>Tipo de cuenta</h3>
              <strong>{user.rol}</strong>
            </div>
            <div style={{ padding: '1rem', borderRadius: '1rem', backgroundColor: isDarkMode ? '#111827' : '#f3f4f6' }}>
              <CalendarDays color="#3b82f6" />
              <h3 style={{ margin: '0.5rem 0' }}>Reservas</h3>
              <span>Usa las secciones de habitaciones y servicios para crear tus reservas.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerDashboard;
