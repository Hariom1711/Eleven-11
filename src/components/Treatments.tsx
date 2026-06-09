'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

interface TreatmentItem {
  title: string;
  desc: string;
  img: string;
  bg: string;
}

export default function Treatments() {
  const treatments: TreatmentItem[] = [
    { 
      title: "Hair Color & Gloss", 
      desc: "Fresh shades that match your vibe perfectly.", 
      img: "/assets/color.jpg",      
      bg: "#c79a6b" 
    },
    { 
      title: "Hair Spa Treatment", 
      desc: "Deep nourishment for soft, healthy & refreshed hair.", 
      img: "/assets/spa.jpg", 
      bg: "#8a6536" 
    },
    { 
      title: "Soft Highlights",    
      desc: "Add dimension, shine & effortless style.", 
      img: "/assets/highlights.jpg",     
      bg: "#3b2a1c" 
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-tan-dark mb-3">— Signature Treatments —</p>
          <h2 className="font-display text-4xl md:text-5xl text-cocoa">
            3 Must-Try at <span className="font-script text-tan-dark italic">The Eleven:11</span>
          </h2>
        </Reveal>

        <div className="space-y-5 md:space-y-6">
          {treatments.map((t, i) => (
            <Reveal 
              key={i} 
              delay={i * 100}
              style={{ backgroundColor: t.bg }}
              className="group relative overflow-hidden rounded-[2rem] text-cream-light hover-lift"
            >
              <article className="grid grid-cols-5 md:grid-cols-3 items-stretch min-h-[180px] md:min-h-[220px]">
                {/* Text Details */}
                <div className="col-span-3 md:col-span-2 p-6 md:p-10 flex flex-col justify-center">
                  <div className="text-[10px] md:text-xs tracking-[0.25em] uppercase opacity-70 mb-2">
                    0{i + 1} / Treatment
                  </div>
                  <h3 className="font-display text-2xl md:text-4xl leading-tight">{t.title}</h3>
                  <p className="mt-2 md:mt-3 text-sm md:text-base opacity-85 max-w-md">{t.desc}</p>
                  <div className="mt-4 md:mt-6 inline-flex items-center gap-2 text-xs md:text-sm font-medium opacity-90">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Visual Image */}
                <div className="col-span-2 md:col-span-1 relative overflow-hidden">
                  <Image 
                    src={t.img} 
                    alt={t.title} 
                    fill
                    sizes="(max-w-768px) 40vw, 30vw"
                    className="object-cover transition-transform duration-[1.2s] group-hover:scale-110" 
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
