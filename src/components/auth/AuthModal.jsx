import React, { useState } from 'react';
import { X, User, Lock, Mail, Phone } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const inputStyle = {
  width: '100%',
  padding: '0.8rem 1rem',
  borderRadius: '0.75rem',
  border: '1px solid #d1d5db',
  fontSize: '0.95rem'
};

const AuthModal = ({ isDarkMode, onClose }) => {
  const { login, register, loading } = useAuth();
  const [mode, setMode] = useState('login');
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    password: ''
  });

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      if (mode === 'login') {
        await login({ email: form.email, password: form.password });
      } else {
        await register(form);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'No se pudo completar la operación');
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 200,
      backgroundColor: 'rgba(0,0,0,0.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '440px',
        backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
        color: isDarkMode ? '#ffffff' : '#111827',
        borderRadius: '1.25rem',
        boxShadow: '0 25px 60px rgba(0,0,0,0.35)',
        padding: '1.5rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', margin: 0 }}>
              {mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta cliente'}
            </h2>
            <p style={{ color: isDarkMode ? '#d1d5db' : '#6b7280', margin: '0.35rem 0 0' }}>
              {mode === 'login' ? 'Accede a tu cuenta del hotel' : 'Regístrate para reservar como cliente'}
            </p>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.85rem' }}>
          {mode === 'register' && (
            <>
              <label style={{ display: 'grid', gap: '0.35rem' }}>
                <span style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', fontWeight: 700 }}><User size={16} />Nombre</span>
                <input style={inputStyle} value={form.nombre} onChange={(e) => updateField('nombre', e.target.value)} required />
              </label>
              <label style={{ display: 'grid', gap: '0.35rem' }}>
                <span style={{ fontWeight: 700 }}>Apellido</span>
                <input style={inputStyle} value={form.apellido} onChange={(e) => updateField('apellido', e.target.value)} required />
              </label>
              <label style={{ display: 'grid', gap: '0.35rem' }}>
                <span style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', fontWeight: 700 }}><Phone size={16} />Teléfono</span>
                <input style={inputStyle} value={form.telefono} onChange={(e) => updateField('telefono', e.target.value)} />
              </label>
            </>
          )}

          <label style={{ display: 'grid', gap: '0.35rem' }}>
            <span style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', fontWeight: 700 }}><Mail size={16} />Email</span>
            <input type="email" style={inputStyle} value={form.email} onChange={(e) => updateField('email', e.target.value)} required />
          </label>

          <label style={{ display: 'grid', gap: '0.35rem' }}>
            <span style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', fontWeight: 700 }}><Lock size={16} />Contraseña</span>
            <input type="password" style={inputStyle} value={form.password} onChange={(e) => updateField('password', e.target.value)} required minLength={6} />
          </label>

          {error && <div style={{ color: '#ef4444', fontWeight: 700 }}>{error}</div>}

          <button type="submit" disabled={loading} style={{
            padding: '0.9rem 1rem',
            borderRadius: '0.75rem',
            border: 'none',
            background: 'linear-gradient(135deg, #fa709a, #fee140)',
            color: '#111827',
            fontWeight: 800,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}>
            {loading ? 'Procesando...' : mode === 'login' ? 'Entrar' : 'Registrarme'}
          </button>
        </form>

        <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} style={{
          marginTop: '1rem',
          width: '100%',
          background: 'transparent',
          border: 'none',
          color: '#fa709a',
          fontWeight: 800,
          cursor: 'pointer'
        }}>
          {mode === 'login' ? '¿No tienes cuenta? Crear una cuenta cliente' : 'Ya tengo cuenta'}
        </button>
      </div>
    </div>
  );
};

export default AuthModal;
