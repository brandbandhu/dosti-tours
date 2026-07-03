import React from 'react';
import Gallery from '../components/Gallery';

export default function GalleryPage() {
  return (
    <div id="view-gallery" className="animate-fade-in pt-24">
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 py-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay select-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=100')" }} />
        <div className="relative z-10 space-y-3 max-w-3xl mx-auto px-4">
          <span className="text-[10px] text-gold font-mono font-bold tracking-widest uppercase block">Captured By Guides & guests</span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight">Pinterest <span className="text-gold">Photo Logs</span></h2>
          <p className="text-xs md:text-sm text-blue-200 font-sans max-w-xl mx-auto">
            A high-contrast visual kaleidoscope showing actual mountain treks, river banks prayers, and happy group smiles.
          </p>
        </div>
      </div>
      <Gallery />
    </div>
  );
}
