import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import Home from './pages/Home.jsx';
import Navbar from './components/Navbar.jsx';
import { healthCenters } from './data/centers.js';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [isLoaded, setIsLoaded] = useState(false);

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleNavigateToMap = () => {
    setCurrentView('map');
  };

  const handleEmergencyHelp = () => {
    alert('Líneas de emergencia:\n🚨 Policía: 110\n🏥 Emergencias Médicas: 911\n🛡️ Línea Contra Violencia: 800-14-4444');
  };

  // Loading screen
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-green-50 flex items-center justify-center">
        <Motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Motion.div
            className="w-16 h-16 bg-gradient-to-r from-purple-600 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <span className="text-white font-bold text-xl">DSRD</span>
          </Motion.div>
          <div className="text-gray-600">Cargando experiencia...</div>
        </Motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50">
      {/* Navigation */}
      <Navbar
        onNavigateToMap={handleNavigateToMap}
        onEmergencyHelp={handleEmergencyHelp}
        centers={healthCenters}
      />

      {/* Main Content */}
      <main className="relative">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <Motion.div
              key="home"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <Home onNavigateToMap={handleNavigateToMap} />
            </Motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Action Button for Emergency */}
      <motion.div
        className="fixed bottom-6 left-6 z-40"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 300, damping: 25 }}
      >
        <button
          onClick={handleEmergencyHelp}
          className="w-14 h-14 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center animate-pulse"
        >
          <span className="text-xl">🆘</span>
        </button>
      </motion.div>
    </div>
  );
}

export default App;
