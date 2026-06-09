'use client';

import React from 'react';

export default function Marquee() {
  const marqueeWords = [
    "Hair Color",
    "•",
    "Spa Treatment",
    "•",
    "Highlights",
    "•",
    "Smoothening",
    "•",
    "Bridal Glow",
    "•",
    "Beard Craft",
    "•"
  ];

  return (
    <section className="py-6 border-y border-cocoa/10 bg-cream overflow-hidden">
      <div className="marquee whitespace-nowrap text-cocoa/70 font-display italic text-2xl md:text-3xl">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-12 pr-12">
            {marqueeWords.map((word, idx) => (
              <span key={idx}>{word}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
