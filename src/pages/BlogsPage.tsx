import React from 'react';
import Blogs from '../components/Blogs';

export default function BlogsPage() {
  return (
    <div id="view-blogs" className="animate-fade-in pt-24">
      <div className="bg-gradient-to-r from-blue-950 via-[#0a3161] to-blue-900 py-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay select-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1920&q=100')" }} />
        <div className="relative z-10 space-y-3 max-w-3xl mx-auto px-4">
          <span className="text-[10px] text-gold font-mono font-bold tracking-widest uppercase block">Insider Packing & transit Secrets</span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight">The Dosti <span className="text-gold">Chronicles</span></h2>
          <p className="text-xs md:text-sm text-blue-200 font-sans max-w-xl mx-auto">
            Read comprehensive travel logs, packing lists, high-altitude health manuals, and holy shrine advice written by experienced guides.
          </p>
        </div>
      </div>
      <Blogs />
    </div>
  );
}
