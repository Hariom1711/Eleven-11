'use client';

import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

interface OfferItem {
  items: string;
  price: string;
  badge: string;
}

interface OffersProps {
  onSelectOffer: (offerText: string) => void;
}

export const comboOffers: OfferItem[] = [
  { items: "O3+ Facial, D-tan, Rica Hand, UA, Full Leg Wax, Threading, Haircut", price: "₹2999", badge: "Combo" },
  { items: "Richfeel Facial, Rica Hand, UA, Half Leg Wax, Threading, Haircut",   price: "₹1999", badge: "Combo" },
  { items: "Facial, D-Tan, Threading",                                            price: "₹999",  badge: "Combo" },
  { items: "Root Touchup, Haircut",                                               price: "₹999",  badge: "Combo" },
  { items: "Global Hair Colour, Hair Spa",                                        price: "₹2999", badge: "Combo" },
  { items: "Male Haircut, Beard, Hair Spa",                                       price: "₹799",  badge: "Men" },
  { items: "Male Haircut, Beard, Hair Colour",                                    price: "₹899",  badge: "Men" },
  { items: "Botox & Nanoplastia Treatments",                                      price: "50% OFF", badge: "Limited" },
  { items: "Manicure",                                                            price: "₹449",  badge: "Nails" },
  { items: "Pedicure",                                                            price: "₹449",  badge: "Nails" },
];

export default function Offers({ onSelectOffer }: OffersProps) {
  return (
    <section id="offers" className="py-20 md:py-28 px-5 md:px-10 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute -right-32 top-20 w-96 h-96 rounded-full bg-tan-dark/10 blur-3xl float-slow"></div>

      <div className="max-w-7xl mx-auto relative">
        <Reveal className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tan-dark/10 border border-tan-dark/20 text-[11px] tracking-[0.25em] uppercase text-tan-dark mb-4">
            <Sparkles className="w-3.5 h-3.5 text-tan-dark" /> Special Offers
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-cocoa">
            Festive <span className="font-script italic text-tan-dark">Combo</span> Deals
          </h2>
          <p className="mt-4 text-cocoa/70 text-sm md:text-base max-w-xl mx-auto">
            Hand-picked bundles at our best prices. Limited time only.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {comboOffers.map((offer, idx) => {
            const comboText = `${offer.items} — ${offer.price}`;
            return (
              <Reveal 
                key={idx}
                delay={idx * 60}
                className="group cursor-pointer relative rounded-[1.75rem] bg-white p-6 md:p-7 shadow-card hover-lift border border-cocoa/5 overflow-hidden"
              >
                <div 
                  onClick={() => onSelectOffer(comboText)}
                  className="absolute inset-0 z-0 bg-tan/10 scale-0 rounded-full group-hover:scale-150 transition-transform duration-700 origin-top-right pointer-events-none"
                ></div>
                <div 
                  className="relative z-10"
                  onClick={() => onSelectOffer(comboText)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 rounded-full bg-cocoa/5 text-cocoa/70">
                      {offer.badge}
                    </span>
                    <span className="font-display text-2xl md:text-3xl text-tan-dark">{offer.price}</span>
                  </div>
                  <p className="text-sm md:text-[15px] text-cocoa leading-relaxed min-h-[60px]">{offer.items}</p>
                  <div className="mt-5 pt-4 border-t border-cocoa/10 flex items-center justify-between text-xs">
                    <span className="text-cocoa/60">All inclusive</span>
                    <span className="inline-flex items-center gap-1 font-medium text-cocoa group-hover:text-tan-dark transition-colors">
                      Grab offer <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        
        <Reveal className="text-center mt-10 text-xs text-cocoa/50 italic">
          *Offers valid for a limited period. Tap any combo to pre-fill your booking.
        </Reveal>
      </div>
    </section>
  );
}
