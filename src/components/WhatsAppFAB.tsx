'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFAB() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919999999999';
  const salonName = process.env.NEXT_PUBLIC_SALON_NAME || 'The Eleven:11';

  const defaultText = `Hi ${salonName}, I'd like to book an appointment.`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultText)}`;

  return (
    <a 
      href={whatsappUrl}
      target="_blank" 
      rel="noopener noreferrer" 
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] ping opacity-30"></span>
      <span className="relative flex items-center gap-2 pl-4 pr-5 py-3 rounded-full bg-[#25D366] text-white shadow-soft hover-lift">
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="text-sm font-medium hidden sm:inline">Chat on WhatsApp</span>
      </span>
    </a>
  );
}
