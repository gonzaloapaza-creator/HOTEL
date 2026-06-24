import React, { useEffect, useState } from 'react';
import { Bed, CalendarCheck, RefreshCcw, Settings } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

const AdminDashboard = ({ isDarkMode }) => {
  const { isAdmin } = useAuth();
  const [data, setData] = useState({ habitaciones: [], servicios: [], resumen: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    if (!isAdmin) return;
    setLoading(true);
    setError('');
    try {
      const response = await api.getAdminOccupancy();
      setData(response.data);
    } catch (err) {
      setError(err.message || 'No se pudo cargar el panel administrativo');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, [isAdmin]);

  if (!isAdmin) {
    return null;
  }

  const cardStyle = {
    padding: '1rem',
    borderRadius: '1rem',
    backgroundColor: isDarkMode ? '#111827' : '#f3f4f6',
    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`
  };

  const tableWrapStyle = {
    overflowX: 'auto',
    borderRadius: '1rem',
    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
    marginTop: '1rem'
  };

  const thStyle = {
    textAlign: 'left',
    padding: '0.85rem',
    backgroundColor: isDarkMode ? '#111827' : '#f9fafb'
  };

  const tdStyle = {
    padding: '0.85rem',
    borderTop: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`
  };

  return (
    <section id="admin" style={{ padding: '5rem 1rem', backgroundColor: isDarkMode ? '#0f172a' : '#fff7ed' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
          color: isDarkMode ? '#ffffff' : '#111827',
          borderRadius: '1.25rem',
          padding: '2rem',
          boxShadow: '0 15px 40px rgba(0,0,0,0.12)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 900, margin: 0, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Settings color="#fa709a" /> Panel administrador
              </h2>
              <p style={{ color: isDarkMode ? '#d1d5db' : '#6b7280', marginTop: '0.5rem' }}>
                Vista de habitaciones ocupadas y servicios reservados.
              </p>
            </div>
            <button onClick={loadDashboard} disabled={loading} style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 1rem', borderRadius: '0.75rem', border: 'none',
              background: 'linear-gradient(135deg, #fa709a, #fee140)', fontWeight: 800, cursor: loading ? 'not-allowed' : 'pointer'
            }}>
              <RefreshCcw size={18} /> Actualizar
            </button>
          </div>

          {error && <div style={{ marginTop: '1rem', color: '#ef4444', fontWeight: 800 }}>{error}</div>}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
            <div style={cardStyle}><Bed color="#ef4444" /><h3>Habitaciones ocupadas</h3><strong>{data.resumen?.habitaciones_ocupadas || 0}</strong></div>
            <div style={cardStyle}><CalendarCheck color="#3b82f6" /><h3>Servicios reservados</h3><strong>{data.resumen?.servicios_reservados || 0}</strong></div>
          </div>

          <h3 style={{ marginTop: '2rem' }}>Habitaciones ocupadas</h3>
          <div style={tableWrapStyle}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr><th style={thStyle}>Hab.</th><th style={thStyle}>Tipo</th><th style={thStyle}>Cliente</th><th style={thStyle}>Check-in</th><th style={thStyle}>Check-out</th><th style={thStyle}>Estado</th></tr></thead>
              <tbody>
                {data.habitaciones.length === 0 ? <tr><td style={tdStyle} colSpan="6">No hay habitaciones ocupadas.</td></tr> : data.habitaciones.map(item => (
                  <tr key={`${item.reserva_id}-${item.habitacion_id}`}>
                    <td style={tdStyle}>{item.numero_habitacion}</td>
                    <td style={tdStyle}>{item.tipo_habitacion}</td>
                    <td style={tdStyle}>{item.cliente_nombre}<br /><small>{item.cliente_email}</small></td>
                    <td style={tdStyle}>{new Date(item.fecha_check_in).toLocaleDateString('es-BO')}</td>
                    <td style={tdStyle}>{new Date(item.fecha_check_out).toLocaleDateString('es-BO')}</td>
                    <td style={tdStyle}>{item.estado_reserva}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 style={{ marginTop: '2rem' }}>Servicios reservados</h3>
          <div style={tableWrapStyle}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr><th style={thStyle}>Servicio</th><th style={thStyle}>Cliente</th><th style={thStyle}>Fecha</th><th style={thStyle}>Cantidad</th><th style={thStyle}>Estado</th></tr></thead>
              <tbody>
                {data.servicios.length === 0 ? <tr><td style={tdStyle} colSpan="5">No hay servicios reservados.</td></tr> : data.servicios.map(item => (
                  <tr key={item.id}>
                    <td style={tdStyle}>{item.nombre_servicio}</td>
                    <td style={tdStyle}>{item.cliente_nombre || item.nombre}<br /><small>{item.cliente_email || item.email}</small></td>
                    <td style={tdStyle}>{new Date(item.fecha_servicio).toLocaleString('es-BO')}</td>
                    <td style={tdStyle}>{item.cantidad}</td>
                    <td style={tdStyle}>{item.estado}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
