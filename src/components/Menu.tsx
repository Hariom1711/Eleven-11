'use client';

import React from 'react';
import { User, UserRound, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

interface MenuItem {
  name: string;
  price: string;
}

export const forHim: MenuItem[] = [
  { name: "Haircut & Style", price: "₹300" },
  { name: "Beard Craft & Shape", price: "₹200" },
  { name: "Hair Color (Men)", price: "₹800" },
  { name: "Head Massage", price: "₹350" },
  { name: "Hair Spa", price: "₹700" },
  { name: "Clean Shave", price: "₹150" },
];

export const forHer: MenuItem[] = [
  { name: "Haircut & Blow-Dry", price: "₹600" },
  { name: "Global Hair Color", price: "₹2500" },
  { name: "Highlights / Balayage", price: "₹3500" },
  { name: "Keratin / Smoothening", price: "₹4500" },
  { name: "Hair Spa Ritual", price: "₹1200" },
  { name: "Bridal Glow Package", price: "₹6500" },
];

export default function Menu() {
  return (
    <section id="menu" className="py-20 md:py-28 px-5 md:px-10 bg-cream/40 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute -left-32 top-1/2 w-96 h-96 rounded-full bg-tan/15 blur-3xl float-slow"></div>

      <div className="max-w-7xl mx-auto relative">
        <Reveal className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-tan-dark mb-3">— Full Service Menu —</p>
          <h2 className="font-display text-4xl md:text-5xl text-cocoa">
            Crafted for <span className="font-script italic text-tan-dark">him</span> &amp; <span className="font-script italic text-tan-dark">her</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* For Him Card */}
          <Reveal className="rounded-[2rem] bg-white/70 backdrop-blur p-7 md:p-10 shadow-card hover-lift border border-cocoa/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-grad-cocoa flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-cream-light" />
              </div>
              <div>
                <div className="text-[11px] tracking-[0.25em] uppercase text-tan-dark">Gentlemen</div>
                <h3 className="font-display text-2xl md:text-3xl text-cocoa">For Him</h3>
              </div>
            </div>
            
            <ul className="divide-y divide-cocoa/10">
              {forHim.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between py-3 group">
                  <span className="text-sm md:text-base text-cocoa/90">{item.name}</span>
                  <span className="font-display text-tan-dark text-base md:text-lg">{item.price}</span>
                </li>
              ))}
            </ul>

            <a href="#booking" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-cocoa underline-grow">
              Book a slot <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>

          {/* For Her Card */}
          <Reveal className="rounded-[2rem] bg-grad-cocoa text-cream-light p-7 md:p-10 shadow-card hover-lift">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-cream-light/15 backdrop-blur flex items-center justify-center shrink-0">
                <UserRound className="w-5 h-5 text-cream-light" />
              </div>
              <div>
                <div className="text-[11px] tracking-[0.25em] uppercase text-tan">Ladies</div>
                <h3 className="font-display text-2xl md:text-3xl">For Her</h3>
              </div>
            </div>

            <ul className="divide-y divide-cream-light/15">
              {forHer.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between py-3 group">
                  <span className="text-sm md:text-base text-cream-light/95">{item.name}</span>
                  <span className="font-display text-tan text-base md:text-lg">{item.price}</span>
                </li>
              ))}
            </ul>

            <a href="#booking" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-cream-light underline-grow">
              Book a slot <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
