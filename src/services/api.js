const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'https://backend-oasis-j0pl.onrender.com/api' : '/api');

let authTokenGetter = null;

export const setAuthTokenGetter = (getter) => {
  authTokenGetter = getter;
};

async function request(endpoint, options = {}, retries = 2) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);
    const token = authTokenGetter ? authTokenGetter() : localStorage.getItem('hotel_token');

    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
      },
      signal: controller.signal,
      ...options
    });

    clearTimeout(timeoutId);

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await response.json() : {};

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Error en la petición');
    }

    return data;
  } catch (error) {
    const message = error?.message || error?.name || 'Error de red (backend no disponible)';
    if (retries > 0 && (error?.name === 'AbortError' || error?.name === 'TypeError')) {
      console.warn(`Reintentando ${endpoint} (${retries} intento(s) restante(s))...`);
      await new Promise(r => setTimeout(r, 2000));
      return request(endpoint, options, retries - 1);
    }
    console.error(`Error en API ${endpoint}:`, message);
    throw new Error(message);
  }
}

export const api = {
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),

  register: (userData) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    }),

  getProfile: () => request('/auth/profile'),

  getRooms: () => request('/rooms'),

  getServices: (category = null) =>
    request(category ? `/services?category=${encodeURIComponent(category)}` : '/services'),

  getEvents: () => request('/events?estado=true&limit=50'),

  getGallery: (page = 1, limit = 12) =>
    request(`/gallery?page=${page}&limit=${limit}`),

  getReservations: () => request('/reservations'),

  getAdminOccupancy: () => request('/reservations/admin/occupancy'),

  healthCheck: () => request('/health'),

  createContactMessage: (contactData) =>
    request('/contact', {
      method: 'POST',
      body: JSON.stringify(contactData)
    }),

  createReservation: (reservationData) =>
    request('/reservations', {
      method: 'POST',
      body: JSON.stringify(reservationData)
    })
};

export default api;
