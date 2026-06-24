import React, { useState, useEffect } from 'react';
import './styles/global.css';
import Navbar from './components/Navbar.jsx';
import SimpleHero from './components/sections/SimpleHero.jsx';
import AboutSection from './components/sections/AboutSection.jsx';
import SimpleRoomsBackup from './components/sections/SimpleRoomsBackup.jsx';
import RoomAvailability from './components/sections/RoomAvailability.jsx';
import SimpleServices from './components/sections/SimpleServices.jsx';
import SimpleEvents from './components/sections/SimpleEvents.jsx';
import SimpleGallery from './components/sections/SimpleGallery.jsx';
import ContactSection from './components/sections/ContactSection.jsx';
import Footer from './components/layout/Footer.jsx';
import AdminDashboard from './components/dashboard/AdminDashboard.jsx';
import CustomerDashboard from './components/dashboard/CustomerDashboard.jsx';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
      color: isDarkMode ? '#ffffff' : '#000000',
      transition: 'background-color 0.3s ease, color 0.3s ease'
    }}>
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <SimpleHero isDarkMode={isDarkMode} />
      <AboutSection isDarkMode={isDarkMode} />
      <SimpleRoomsBackup isDarkMode={isDarkMode} />
      <RoomAvailability isDarkMode={isDarkMode} />
      <SimpleServices isDarkMode={isDarkMode} />
      <SimpleEvents isDarkMode={isDarkMode} />
      <CustomerDashboard isDarkMode={isDarkMode} />
      <AdminDashboard isDarkMode={isDarkMode} />
      <SimpleGallery isDarkMode={isDarkMode} />
      <ContactSection isDarkMode={isDarkMode} />
      <Footer isDarkMode={isDarkMode} />
    </div>
  );
}

export default App;
