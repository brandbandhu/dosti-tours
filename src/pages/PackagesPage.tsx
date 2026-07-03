import React from 'react';
import Packages from '../components/Packages';

interface PackagesPageProps {
  handleOpenBooking: (pkgId?: string) => void;
  packageFilter: string | null;
  setPackageFilter: (filter: string | null) => void;
}

export default function PackagesPage({ handleOpenBooking, packageFilter, setPackageFilter }: PackagesPageProps) {
  return (
    <div id="view-packages" className="animate-fade-in pt-24">
      <div className="bg-gradient-to-r from-blue-950 via-deep-blue to-blue-900 py-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay select-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506461883276-594a12b11cc3?auto=format&fit=crop&w=1920&q=100')" }} />
        <div className="absolute -bottom-10 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3 max-w-3xl mx-auto px-4">
          <span className="text-[10px] text-gold font-mono font-bold tracking-widest uppercase block animate-pulse">✓ Hand-Curated Destinations</span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight">Luxury Travel <span className="text-gold">Packages</span></h2>
          <p className="text-xs md:text-sm text-blue-200 font-sans max-w-xl mx-auto">
            Embark on seamless five-star journeys across scenic hills, crystal shorelines, or divine riverscapes with private SUV transits.
          </p>
        </div>
      </div>
      <Packages 
        onBookPackage={handleOpenBooking} 
        overrideCategory={packageFilter}
        onClearOverrideCategory={() => setPackageFilter(null)}
      />
    </div>
  );
}
