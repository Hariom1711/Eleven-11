
'use client';

import React, { useEffect, useState } from 'react';
import { Check, ArrowRight, Sparkles, MessageCircle, RotateCcw } from 'lucide-react';
import Reveal from './Reveal';
import { forHim, forHer } from './Menu';

interface BookingFormProps {
  selectedCombo: string;
}

const timeSlots = ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM"];

export default function BookingForm({ selectedCombo }: BookingFormProps) {
  const [gender, setGender] = useState<'Him' | 'Her'>('Him');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [notes, setNotes] = useState('');
  
  // States for dynamic updates and loader/success states
  const [customComboOption, setCustomComboOption] = useState<string>('');
  const [showModal, setShowModal] = useState(false);
  const [dateError, setDateError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919999999999';
  const salonName = process.env.NEXT_PUBLIC_SALON_NAME || 'The Eleven:11';

  const currentServices = gender === 'Him' ? forHim : forHer;

  // Calculate Date bounds (Min: Today, Max: 2 Weeks from Today)
  const [minDateStr, setMinDateStr] = useState('');
  const [maxDateStr, setMaxDateStr] = useState('');

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setMinDateStr(`${yyyy}-${mm}-${dd}`);

    const twoWeeksLater = new Date();
    twoWeeksLater.setDate(today.getDate() + 14);
    const max_yyyy = twoWeeksLater.getFullYear();
    const max_mm = String(twoWeeksLater.getMonth() + 1).padStart(2, '0');
    const max_dd = String(twoWeeksLater.getDate()).padStart(2, '0');
    setMaxDateStr(`${max_yyyy}-${max_mm}-${max_dd}`);
  }, []);

  // Sync selected combo from Offers
  useEffect(() => {
    if (selectedCombo) {
      setCustomComboOption(selectedCombo);
      setService(selectedCombo);
      setNotes(`Combo: ${selectedCombo}`);
    }
  }, [selectedCombo]);

  // If gender changes, reset custom combo and auto-select first gender service
  useEffect(() => {
    if (!selectedCombo || !selectedCombo.includes(gender === 'Him' ? 'Men' : 'Combo')) {
      setCustomComboOption('');
      if (currentServices.length > 0) {
        setService(currentServices[0].name);
      }
    }
  }, [gender, currentServices, selectedCombo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDateError('');

    // Additional JS Validation for Dates
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 14);
    maxDate.setHours(23, 59, 59, 999);

    if (selectedDate < today) {
      setDateError('Please select a future date (bookings cannot be placed in the past).');
      return;
    }
    if (selectedDate > maxDate) {
      setDateError('Reservations are only open up to 2 weeks in advance.');
      return;
    }

    // Show confirmation loader
    setShowModal(true);

    const formattedNotes = notes.trim() || '—';
    const message = `*New Booking — ${salonName}*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*For:* ${gender}\n*Service:* ${service}\n*Date:* ${date}\n*Time:* ${selectedTime}\n*Notes:* ${formattedNotes}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    setWhatsappLink(whatsappUrl);

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setShowModal(false);
      setBookingSuccess(true);
    }, 1500);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setDate('');
    setSelectedTime('10:00 AM');
    setNotes('');
    setCustomComboOption('');
    setBookingSuccess(false);
    if (currentServices.length > 0) {
      setService(currentServices[0].name);
    }
  };

  // Format Date for Summary Card display (e.g. 2026-06-12 -> Friday, Jun 12, 2026)
  const formatSummaryDate = (dStr: string) => {
    if (!dStr) return '';
    const dateObj = new Date(dStr);
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <section id="booking" className="py-20 md:py-28 px-5 md:px-10 bg-cream/40">
      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-10 items-start relative">
        {/* Left Side Content */}
        <Reveal className="md:col-span-2">
          <p className="text-xs tracking-[0.3em] uppercase text-tan-dark mb-3">— Reserve Your Chair —</p>
          <h2 className="font-display text-4xl md:text-5xl text-cocoa leading-tight">
            Book your <span className="font-script italic text-tan-dark">moment</span>.
          </h2>
          <p className="mt-4 text-cocoa/70 leading-relaxed text-sm md:text-base">
            Tell us a little about you. We'll confirm your slot on WhatsApp within minutes.
          </p>
          <div className="mt-6 space-y-3 text-sm text-cocoa/80">
            <div className="flex items-center gap-3">
              <Check className="w-4 h-4 text-tan-dark shrink-0" /> Free consultation
            </div>
            <div className="flex items-center gap-3">
              <Check className="w-4 h-4 text-tan-dark shrink-0" /> Premium products only
            </div>
            <div className="flex items-center gap-3">
              <Check className="w-4 h-4 text-tan-dark shrink-0" /> Walk-ins welcome
            </div>
          </div>
        </Reveal>

        {/* Right Side: Form or Success Card */}
        <Reveal className="md:col-span-3 w-full">
          {!bookingSuccess ? (
            /* Booking Input Form */
            <form 
              onSubmit={handleSubmit}
              className="rounded-[2rem] bg-white shadow-soft p-6 md:p-8 space-y-4 border border-cocoa/5"
            >
              {/* Gender Toggle Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button 
                  type="button" 
                  onClick={() => setGender('Him')}
                  className={`py-2.5 rounded-full text-sm font-medium transition-all ${
                    gender === 'Him' 
                      ? 'bg-grad-cocoa text-cream-light shadow-card' 
                      : 'bg-cream text-cocoa/70'
                  }`}
                >
                  For Him
                </button>
                <button 
                  type="button" 
                  onClick={() => setGender('Her')}
                  className={`py-2.5 rounded-full text-sm font-medium transition-all ${
                    gender === 'Her' 
                      ? 'bg-grad-cocoa text-cream-light shadow-card' 
                      : 'bg-cream text-cocoa/70'
                  }`}
                >
                  For Her
                </button>
              </div>

              {/* Inputs */}
              <div className="grid sm:grid-cols-2 gap-3">
                <input 
                  required 
                  type="text"
                  name="name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name" 
                  className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-cocoa/10 text-sm focus:outline-none focus:border-tan-dark transition text-cocoa font-sans" 
                />
                <input 
                  required 
                  type="tel" 
                  name="phone" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number" 
                  className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-cocoa/10 text-sm focus:outline-none focus:border-tan-dark transition text-cocoa font-sans" 
                />
              </div>

              {/* Services Dropdown */}
              <select 
                name="service" 
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-cocoa/10 text-sm focus:outline-none focus:border-tan-dark transition text-cocoa font-sans"
              >
                {customComboOption && (
                  <option value={customComboOption}>
                    🎁 {customComboOption.split(' — ')[0]} ({customComboOption.split(' — ')[1]})
                  </option>
                )}
                {currentServices.map((s, idx) => (
                  <option key={idx} value={s.name}>
                    {s.name} — {s.price}
                  </option>
                ))}
              </select>

              {/* Date Input */}
              <div className="space-y-1">
                <input 
                  required 
                  type="date" 
                  name="date" 
                  value={date}
                  min={minDateStr}
                  max={maxDateStr}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-cocoa/10 text-sm focus:outline-none focus:border-tan-dark transition text-cocoa font-sans" 
                />
                {dateError && (
                  <p className="text-xs text-red-500 pl-2 font-medium">{dateError}</p>
                )}
              </div>

              {/* Visual Time Slot Grid */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-cocoa/70 pl-1 uppercase tracking-wider">
                  Select Time Slot
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-2.5 rounded-xl text-xs font-medium border transition-all font-sans ${
                        selectedTime === time
                          ? 'bg-grad-cocoa text-cream-light border-transparent shadow-card'
                          : 'bg-cream/40 text-cocoa/80 border-cocoa/10 hover:border-tan-dark'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes Textarea */}
              <textarea 
                name="notes" 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any preferences? (optional)" 
                rows={3} 
                className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-cocoa/10 text-sm focus:outline-none focus:border-tan-dark transition resize-none text-cocoa font-sans"
              ></textarea>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-grad-cocoa text-cream-light text-sm font-medium hover-lift font-sans cursor-pointer"
              >
                <span>Confirm Booking</span> <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-cocoa/50 text-center">Your request opens WhatsApp to confirm with the salon.</p>
            </form>
          ) : (
            /* Booking Success Summary Card */
            <div className="rounded-[2rem] bg-grad-cocoa text-cream-light p-6 md:p-8 space-y-6 shadow-soft border border-cocoa/10 relative overflow-hidden animate-in fade-in zoom-in duration-500">
              <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-tan/10 pointer-events-none"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-cream-light/5 pointer-events-none"></div>

              <div className="relative z-10 text-center flex flex-col items-center">
                <div className="w-14 h-14 bg-cream-light rounded-full flex items-center justify-center mb-4 shadow-card">
                  <Check className="w-7 h-7 text-tan-dark" />
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-cream-light font-bold mb-1">Booking Successful!</h3>
                <p className="text-xs md:text-sm text-cream-light/85 max-w-sm mb-6 font-sans">
                  We have launched WhatsApp in a new window to send your request. Please click send in WhatsApp to finalize.
                </p>

                {/* Summary Box */}
                <div className="bg-cream-light/10 border border-cream-light/20 rounded-2xl p-5 w-full text-left space-y-3 mb-6 backdrop-blur-sm">
                  <div className="flex justify-between border-b border-cream-light/15 pb-2 text-[10px] uppercase tracking-wider opacity-70 font-sans">
                    <span>Summary</span>
                    <span className="text-tan font-medium">Successful</span>
                  </div>
                  <div className="flex justify-between text-sm font-sans">
                    <span className="opacity-70">Guest Name:</span>
                    <span className="font-semibold">{name}</span>
                  </div>
                  <div className="flex justify-between text-sm font-sans">
                    <span className="opacity-70">Service:</span>
                    <span className="font-semibold text-right max-w-[180px] truncate">{service.split(' — ')[0]}</span>
                  </div>
                  <div className="flex justify-between text-sm font-sans">
                    <span className="opacity-70">Date:</span>
                    <span className="font-semibold">{formatSummaryDate(date)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-sans">
                    <span className="opacity-70">Time Slot:</span>
                    <span className="font-semibold">{selectedTime}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <a 
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-cream-light text-cocoa text-sm font-semibold hover-lift font-sans cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" /> Open WhatsApp
                  </a>
                  <button 
                    type="button"
                    onClick={handleReset}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-cream-light/30 text-cream-light text-sm font-medium hover:bg-cream-light/10 transition-colors font-sans cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Book Another
                  </button>
                </div>
              </div>
            </div>
          )}
        </Reveal>
      </div>

      {/* Confirmation Overlay Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cocoa/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in">
          <div className="bg-[#fbf5ea] rounded-3xl p-8 max-w-sm w-full shadow-soft border border-tan/20 text-center animate-in fade-in zoom-in duration-300">
            <div className="w-14 h-14 bg-grad-cocoa rounded-full flex items-center justify-center mx-auto mb-4 float-slow">
              <Sparkles className="w-6 h-6 text-cream-light animate-pulse" />
            </div>
            <h3 className="font-display text-xl text-cocoa font-bold mb-2">Preparing Details</h3>
            <p className="text-sm text-cocoa/75 leading-relaxed font-sans">
              We are assembling your booking preferences and opening WhatsApp to confirm your slot with the salon...
            </p>
          </div>
        </div>
      )}
    </section>
  );
}