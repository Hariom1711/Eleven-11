'use client';

import React from 'react';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 px-5 md:px-10 border-t border-cocoa/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Image 
            src="/assets/logo.png" 
            alt="logo" 
            width={32} 
            height={32} 
            className="w-8 h-8 object-contain" 
          />
          <span className="font-display text-sm text-cocoa tracking-wider">THE ELEVEN:11 UNISEX SALON</span>
        </div>
        <p className="text-xs text-cocoa/50">© {currentYear} The Eleven:11. Crafted with care.</p>
      </div>
    </footer>
  );
}
