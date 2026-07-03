import React from 'react';
import Contact from '../components/Contact';

export default function ContactPage() {
  return (
    <div id="view-contact" className="animate-fade-in pt-24">
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 py-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay select-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1920&q=100')" }} />
        <div className="relative z-10 space-y-3 max-w-3xl mx-auto px-4">
          <span className="text-[10px] text-gold font-mono font-bold tracking-widest uppercase block">✓ Available 24 Hours / 7 Days</span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight">Get in Touch with <span className="text-gold">Experts</span></h2>
          <p className="text-xs md:text-sm text-blue-200 font-sans max-w-xl mx-auto">
            Ready to craft your custom vacation itinerary? Reach our travel counselors in Thane or drop an inquiry for a callback.
          </p>
        </div>
      </div>
      <Contact />
    </div>
  );
}
