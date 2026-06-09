'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Phone } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream-light/85 backdrop-blur-xl shadow-card'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <Image
            src="/assets/logo.png"
            alt="The Eleven:11"
            width={44}
            height={44}
            className="w-9 h-9 md:w-11 md:h-11 object-contain"
          />
          <span className="font-display text-sm md:text-base tracking-wider text-cocoa hidden sm:block">
            THE ELEVEN:11
          </span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm text-cocoa/80">
          <li><a href="#services" className="underline-grow">Services</a></li>
          <li><a href="#menu" className="underline-grow">Menu</a></li>
          <li><a href="#offers" className="underline-grow">Offers</a></li>
          <li><a href="#about" className="underline-grow">About</a></li>
          <li><a href="#contact" className="underline-grow">Contact</a></li>
        </ul>
        <a
          href="#booking"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-grad-cocoa text-cream-light text-sm font-medium hover-lift"
        >
          Book Now <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href="#booking"
          className="md:hidden p-2.5 rounded-full bg-cocoa text-cream-light"
        >
          <Phone className="w-4 h-4" />
        </a>
      </nav>
    </header>
  );
}
