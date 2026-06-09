'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Treatments from '@/components/Treatments';
import Menu from '@/components/Menu';
import Offers from '@/components/Offers';
import BookingForm from '@/components/BookingForm';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFAB from '@/components/WhatsAppFAB';

export default function Home() {
  const [selectedCombo, setSelectedCombo] = useState<string>('');

  const handleSelectOffer = (offerText: string) => {
    setSelectedCombo(offerText);
    
    // Smooth scroll to booking form
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Treatments />
        <Menu />
        <Offers onSelectOffer={handleSelectOffer} />
        <BookingForm selectedCombo={selectedCombo} />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
