import React from 'react';
import HeroSection from '../components/sections/HeroSection.jsx';
import RoomsSection from '../components/sections/RoomsSection.jsx';
import ServicesSection from '../components/sections/ServicesSection.jsx';
import ContactSection from '../components/sections/ContactSection.jsx';
import { rooms } from '../data/rooms.js';

const Home = ({ rooms: roomsProp }) => {
  const handleBookRoom = (room) => {
    console.log('Booking room:', room);
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <HeroSection />
      <RoomsSection rooms={roomsProp || rooms} onBookRoom={handleBookRoom} />
      <ServicesSection />
      <ContactSection />
    </>
  );
};

export default Home;
