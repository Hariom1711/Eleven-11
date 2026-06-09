'use client';

import React from 'react';
import { Phone, MapPin, Clock, Instagram } from 'lucide-react';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 px-5 md:px-10">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="rounded-[2.5rem] bg-grad-cocoa text-cream-light p-8 md:p-16 text-center relative overflow-hidden shadow-soft">
            {/* Ambient background blur elements */}
            <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-tan/30 blur-3xl"></div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-cream/20 blur-3xl"></div>

            <div className="relative">
              <p className="font-script text-2xl text-tan/90 mb-2">Ready for your glow?</p>
              <h2 className="font-display text-4xl md:text-6xl leading-tight">
                Book your seat at<br/>
                <span className="italic">The Eleven:11</span>
              </h2>
              
              <a 
                href="tel:+910000000000" 
                className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-cream-light text-cocoa text-sm font-semibold hover-lift"
              >
                <Phone className="w-4 h-4" /> Call to Book
              </a>

              {/* Detail Info Grid */}
              <div className="mt-12 grid sm:grid-cols-3 gap-6 text-left text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 text-tan shrink-0" />
                  <div>
                    <div className="font-semibold mb-1">Visit Us</div>
                    <div className="opacity-70">Walk in or appointment</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 mt-0.5 text-tan shrink-0" />
                  <div>
                    <div className="font-semibold mb-1">Open Daily</div>
                    <div className="opacity-70">10 AM – 9 PM</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Instagram className="w-5 h-5 mt-0.5 text-tan shrink-0" />
                  <div>
                    <div className="font-semibold mb-1">Follow</div>
                    <div className="opacity-70">@theeleven11salon</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
