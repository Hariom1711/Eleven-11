'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 px-5 md:px-10 bg-cream relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute right-0 top-0 w-96 h-96 rounded-full bg-tan/20 blur-3xl"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative">
        {/* About Info (Left on desktop, bottom on mobile) */}
        <Reveal className="order-2 md:order-1">
          <Image 
            src="/assets/logo.png" 
            alt="Logo" 
            width={112} 
            height={112} 
            className="w-24 md:w-28 mb-6 opacity-90 object-contain" 
          />
          <p className="text-xs tracking-[0.3em] uppercase text-tan-dark mb-3">— About Us —</p>
          <h2 className="font-display text-4xl md:text-5xl text-cocoa leading-tight">
            A salon where <span className="font-script italic text-tan-dark">craft</span> meets calm.
          </h2>
          <p className="mt-5 text-cocoa/70 leading-relaxed">
            At The Eleven:11, we blend technique with warmth. From precision cuts to
            indulgent spa rituals, every service is designed around you —
            your hair, your style, your moment.
          </p>
          
          {/* Metrics Grid */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-2xl bg-white/60 backdrop-blur">
              <div className="font-display text-2xl md:text-3xl text-cocoa">10+</div>
              <div className="text-[11px] tracking-wider uppercase text-cocoa/60 mt-1">Years</div>
            </div>
            <div className="text-center p-4 rounded-2xl bg-white/60 backdrop-blur">
              <div className="font-display text-2xl md:text-3xl text-cocoa">2K+</div>
              <div className="text-[11px] tracking-wider uppercase text-cocoa/60 mt-1">Happy Guests</div>
            </div>
            <div className="text-center p-4 rounded-2xl bg-white/60 backdrop-blur">
              <div className="font-display text-2xl md:text-3xl text-cocoa">4.9</div>
              <div className="text-[11px] tracking-wider uppercase text-cocoa/60 mt-1">Rating</div>
            </div>
          </div>
        </Reveal>

        {/* About Graphic (Right on desktop, top on mobile) */}
        <Reveal className="order-1 md:order-2 relative">
          <div className="aspect-square rounded-[2rem] overflow-hidden shadow-soft relative">
            <Image 
              src="/assets/spa.jpg" 
              alt="Salon spa" 
              fill
              className="object-cover" 
              sizes="(max-w-768px) 100vw, 50vw"
            />
          </div>
          {/* Absolute floating testimonial card */}
          <div className="absolute -bottom-5 -right-5 bg-grad-cocoa text-cream-light rounded-2xl p-5 shadow-soft max-w-[200px]">
            <Sparkles className="w-5 h-5 mb-2 text-tan" />
            <p className="font-display italic text-sm leading-snug">"Feel beautiful, leave glowing."</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
