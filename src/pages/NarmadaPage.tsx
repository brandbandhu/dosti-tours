import React from 'react';
import { Sparkles } from 'lucide-react';
import NarmadaParikrama from '../components/NarmadaParikrama';

interface NarmadaPageProps {
  handleOpenBooking: (pkgId?: string) => void;
}

export default function NarmadaPage({ handleOpenBooking }: NarmadaPageProps) {
  return (
    <div id="view-narmada" className="animate-fade-in pt-24">
      <div className="bg-gradient-to-r from-orange-950 via-amber-950 to-orange-900 py-20 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay select-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1920&q=100')" }} />
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-500 animate-flowing-path" />
        <div className="relative z-10 space-y-4 max-w-3xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/10 text-gold rounded-full text-[10px] font-mono tracking-wider font-extrabold uppercase animate-pulse">
            <Sparkles className="w-3.5 h-3.5 fill-current text-gold" /> Sacred River Parikrama Tour
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight">Maa Narmada <span className="text-amber-400">Parikrama Yatra</span></h2>
          <p className="text-xs md:text-sm text-amber-200/90 font-sans max-w-xl mx-auto leading-relaxed">
            Experience a lifetime of spiritual blessings on our authorized, highly-assisted luxury Narmada Parikrama. Complete with custom family SUV transit, verified premium riverbanks stay, and ritual guides.
          </p>
        </div>
      </div>
      <NarmadaParikrama onBookSacredTour={() => handleOpenBooking('pkg_narmada_full')} />
    </div>
  );
}
