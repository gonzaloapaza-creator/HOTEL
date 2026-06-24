import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

// Custom hook for API calls with loading and error states
export function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (apiCall, ...args) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiCall(...args);
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  }, []);

  return { execute, loading, error };
}

// Custom hook for fetching data
export function useFetch(apiCall) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      setData(result.data || result);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }, [apiCall]);

  useEffect(() => {
    Promise.resolve().then(fetchData);
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

// Custom hook for rooms data
export function useRooms() {
  return useFetch(api.getRooms);
}

// Custom hook for services data
export function useServices(category = null) {
  const fetchServices = useCallback(() => api.getServices(category), [category]);
  return useFetch(fetchServices);
}

// Custom hook for events data
export function useEvents() {
  return useFetch(api.getEvents);
}

// Custom hook for upcoming events
export function useUpcomingEvents() {
  return useFetch(api.getEvents);
}

// Custom hook for gallery images
export function useGallery() {
  const fetchGallery = useCallback(() => api.getGallery(), []);
  return useFetch(fetchGallery);
}

// Custom hook for health check
export function useHealthCheck(interval = 30000) {
  const [isHealthy, setIsHealthy] = useState(null);
  const [lastCheck, setLastCheck] = useState(null);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        console.log('Checking backend health...');
        const result = await api.healthCheck();
        console.log('Health check successful:', result);
        setIsHealthy(true);
        setLastCheck(new Date());
      } catch (err) {
        console.error('Health check failed:', err);
        setIsHealthy(false);
        setLastCheck(new Date());
      }
    };

    checkHealth();
    const intervalId = setInterval(checkHealth, interval);

    return () => clearInterval(intervalId);
  }, [interval]);

  return { isHealthy, lastCheck };
}
