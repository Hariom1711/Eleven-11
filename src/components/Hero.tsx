'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles, ArrowRight, Star, Scissors } from 'lucide-react';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section className="relative pt-24 md:pt-28 pb-16 md:pb-24 px-5 md:px-10 overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-tan/20 blur-3xl float-slow"></div>
      <div 
        className="absolute top-40 -right-20 w-80 h-80 rounded-full bg-tan/30 blur-3xl float-slow" 
        style={{ animationDelay: '-3s' }}
      ></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center relative">
        {/* Hero Left Content */}
        <Reveal>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cocoa/5 border border-cocoa/10 text-xs tracking-widest uppercase text-cocoa/70 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-tan-dark" /> Unisex Salon &amp; Spa
          </div>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.05] text-cocoa">
            Where every<br/>
            <span className="italic font-script text-tan-dark text-6xl sm:text-7xl md:text-8xl">strand</span><br/>
            tells a story.
          </h1>
          <p className="mt-6 text-base md:text-lg text-cocoa/70 max-w-md leading-relaxed">
            The Eleven:11 is a modern unisex salon devoted to color, care and craft —
            treatments that bring out the best in you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a 
              href="#services" 
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-grad-cocoa text-cream-light text-sm font-medium hover-lift"
            >
              Explore Treatments <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#booking" 
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-cocoa/20 text-cocoa text-sm font-medium hover:bg-cocoa hover:text-cream-light transition-all"
            >
              Book a chair
            </a>
          </div>
          <div className="mt-10 flex items-center gap-2 text-xs text-cocoa/60">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current text-tan-dark" />
              ))}
            </div>
            <span className="ml-2">4.9 · 500+ guests</span>
          </div>
        </Reveal>

        {/* Hero Right Visuals */}
        <Reveal className="relative">
          {/* Backcard shape */}
          <div className="absolute inset-0 bg-grad-warm rounded-[2rem] rotate-3 scale-95"></div>
          {/* Main image container */}
          <div className="relative rounded-[2rem] overflow-hidden shadow-soft aspect-[4/5]">
            <Image 
              src="/assets/hero-hair.jpg" 
              alt="Glossy caramel waves" 
              fill
              priority
              className="object-cover"
              sizes="(max-w-768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 shimmer pointer-events-none"></div>
          </div>
          {/* Master Stylists Badge */}
          <div className="absolute -bottom-6 -left-4 md:-left-10 bg-white rounded-2xl p-4 shadow-soft flex items-center gap-3 max-w-[220px]">
            <div className="w-10 h-10 rounded-full bg-grad-cocoa flex items-center justify-center shrink-0">
              <Scissors className="w-4 h-4 text-cream-light" />
            </div>
            <div>
              <div className="text-xs text-cocoa/60">Master Stylists</div>
              <div className="text-sm font-semibold text-cocoa">10+ Years Craft</div>
            </div>
          </div>
          {/* Welcome Badge */}
          <div className="absolute -top-4 -right-2 md:-right-6 bg-cocoa text-cream-light rounded-2xl px-4 py-3 shadow-soft">
            <div className="font-script text-xl leading-none">Hello</div>
            <div className="text-[10px] tracking-widest uppercase opacity-70">Welcome</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
