import React from 'react';
import About from '../components/About';

export default function AboutPage() {
  return (
    <div id="view-about" className="animate-fade-in pt-24">
      <div className="bg-gradient-to-r from-blue-950 via-[#031d44] to-blue-900 py-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay select-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=100')" }} />
        <div className="relative z-10 space-y-3 max-w-3xl mx-auto px-4">
          <span className="text-[10px] text-gold font-mono font-bold tracking-widest uppercase block">Our Heritage & Promise</span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight">Decade of Travel <span className="text-gold">Craftsmanship</span></h2>
          <p className="text-xs md:text-sm text-blue-200 font-sans max-w-xl mx-auto">
            Learn about our credentials, licensed tour operations, and our relentless quest to deliver elite journeys across India.
          </p>
        </div>
      </div>
      <About />
    </div>
  );
}
