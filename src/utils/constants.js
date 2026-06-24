// Constantes y configuración de la aplicación

export const APP_CONFIG = {
  name: 'Salud DSRD Bolivia',
  description: 'Derechos Sexuales y Derechos Reproductivos - La Paz',
  version: '2.0.0',
  author: 'Hackathon DSRD Team',
  
  // Configuración de geolocalización
  geolocation: {
    enableHighAccuracy: true,
    timeout: 8000,
    maximumAge: 300000 // 5 minutos cache
  },
  
  // Configuración de búsqueda
  search: {
    debounceTime: 300,
    minQueryLength: 2,
    searchFields: ['nombre', 'direccion', 'tipo']
  },
  
  // Configuración de notificaciones
  notifications: {
    defaultDuration: 5000,
    maxNotifications: 3,
    autoClose: true,
    position: 'top-right',
    types: {
      success: { duration: 4000, icon: '✅' },
      error: { duration: 8000, icon: '❌' },
      warning: { duration: 6000, icon: '⚠️' },
      info: { duration: 5000, icon: 'ℹ️' }
    }
  }
};

export const EMERGENCY_NUMBERS = {
  police: '110',
  medical: '911',
  violence: '800-14-4444',        // FELCV
  defender: '800-10-1023',       // Defensoría del Pueblo
  cesfam: '800-14-0348',         // Centros de Salud
  slim: '800-13-5555',           // SLIM Legal
  cies: '800-10-5000'            // CIES Salud Sexual
};

export const EMERGENCY_CENTERS = [
  'Hospital Boliviano Holandés - El Alto',
  'Hospital de Clínicas UMSA - La Paz',
  'Hospital del Niño Samuel Villarroel',
  'CIES La Paz - Profamilia (Salud Sexual)',
  'FELCV La Paz (Violencia 24/7)',
  'Hospital de la Mujer - La Paz',
  'Casa de la Mujer GAMLP',
  'ISLA - Trauma Calacoto'
];

export const STORAGE_KEYS = {
  favorites: 'dsrd-favorites-v2',
  filterType: 'dsrd-filter-type',
  userPreferences: 'dsrd-user-preferences-v2',
  lastLocation: 'dsrd-last-location-v2',
  mapBounds: 'dsrd-map-bounds',
  recentSearches: 'dsrd-recent-searches',
  onboardingCompleted: 'dsrd-onboarding-done'
};

export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
  mapFlyTo: 2000,
  routeAnimation: 3000,
  popupOpen: 250
};

export const BREAKPOINTS = {
  xs: '475px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

export const COLORS = {
  primary: {
    50: '#faf5ff',
    100: '#f3e8ff',
    300: '#D8B4FE',
    500: '#8B5CF6',  // Salud Sexual/Violencia
    600: '#7C3AED',
    700: '#6D28D9'
  },
  health: {
    50: '#fef7f7',
    500: '#EF4444',  // Salud General (Rojo)
    600: '#DC2626'
  },
  sexualHealth: {
    50: '#fffbeb',
    500: '#F59E0B',  // Salud Sexual (Amarillo)
    600: '#D97706'
  },
  legal: {
    50: '#f0fdf4',
    500: '#10B981',  // Legal (Verde)
    600: '#059669'
  },
  psychological: {
    50: '#eff6ff',
    500: '#3B82F6',  // Psicológico (Azul)
    600: '#2563EB'
  },
  rights: {
    50: '#fdf4ff',
    500: '#EC4899',  // Derechos Humanos (Rosa)
    600: '#DB2777'
  },
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    500: '#10B981',
    600: '#059669'
  },
  warning: {
    50: '#fffbeb',
    500: '#F59E0B',
    600: '#D97706'
  },
  error: {
    50: '#fef2f2',
    500: '#EF4444',
    600: '#DC2626'
  },
  neutral: {
    50: '#f9fafb',
    500: '#6B7280',
    600: '#4B5563'
  }
};

export const CENTER_TYPES_COLORS = {
  "Salud": "#EF4444",
  "Salud Sexual": "#F59E0B", 
  "Violencia": "#8B5CF6",
  "Legal": "#10B981",
  "Psicológico": "#3B82F6",
  "Derechos": "#EC4899"
};

export const ROUTE_MODES = {
  driving: '🚗 Auto',
  walking: '🚶 Peatón',
  cycling: '🚲 Bicicleta'
};

export const APP_FEATURES = {
  offline: false,
  favorites: true,
  directions: true,
  filters: true,
  notifications: true,
  geolocation: true,
  search: true
};
