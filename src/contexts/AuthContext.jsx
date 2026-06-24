import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, setAuthTokenGetter } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('hotel_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('hotel_token'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setAuthTokenGetter(() => localStorage.getItem('hotel_token'));
  }, []);

  const saveSession = (session) => {
    const nextUser = session.user;
    const nextToken = session.token;
    localStorage.setItem('hotel_user', JSON.stringify(nextUser));
    localStorage.setItem('hotel_token', nextToken);
    setUser(nextUser);
    setToken(nextToken);
  };

  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.login(credentials);
      saveSession(response.data);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.register({ ...payload, rol: 'cliente' });
      saveSession(response.data);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('hotel_user');
    localStorage.removeItem('hotel_token');
    setUser(null);
    setToken(null);
  };

  const value = useMemo(() => ({
    user,
    token,
    loading,
    error,
    isAuthenticated: Boolean(token && user),
    isAdmin: user?.rol === 'admin',
    login,
    register,
    logout
  }), [user, token, loading, error]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
