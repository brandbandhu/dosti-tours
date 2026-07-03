import React from 'react';
import Hero from '../components/Hero';
import Destinations from '../components/Destinations';
import OffbeatNortheast from '../components/OffbeatNortheast';
import InternationalShores from '../components/InternationalShores';
import InteractiveGlobe from '../components/InteractiveGlobe';
import Packages from '../components/Packages';
import WhyChooseUs from '../components/WhyChooseUs';
import TravelVideos from '../components/TravelVideos';
import NarmadaParikrama from '../components/NarmadaParikrama';
import Testimonials from '../components/Testimonials';
import Gallery from '../components/Gallery';
import Blogs from '../components/Blogs';
import About from '../components/About';
import Contact from '../components/Contact';

interface HomeProps {
  handleHeroSearch: (filters: any) => void;
  handleSelectDestinationFromGrid: (destName: string) => void;
  handleOpenBooking: (pkgId?: string) => void;
  packageFilter: string | null;
  setPackageFilter: (filter: string | null) => void;
}

export default function Home({
  handleHeroSearch,
  handleSelectDestinationFromGrid,
  handleOpenBooking,
  packageFilter,
  setPackageFilter
}: HomeProps) {
  return (
    <div id="view-home" className="animate-fade-in">
      <Hero onSearch={handleHeroSearch} />
      <Destinations onSelectDestination={handleSelectDestinationFromGrid} />
      <OffbeatNortheast onSelectDestination={handleSelectDestinationFromGrid} />
      <InternationalShores onSelectDestination={handleSelectDestinationFromGrid} />
      
      <div className="py-12 bg-white max-w-7xl mx-auto px-4 md:px-8">
        <InteractiveGlobe />
      </div>

      <Packages 
        onBookPackage={handleOpenBooking} 
        overrideCategory={packageFilter}
        onClearOverrideCategory={() => setPackageFilter(null)}
      />
      <WhyChooseUs />
      <TravelVideos />
      <NarmadaParikrama onBookSacredTour={() => handleOpenBooking('pkg_narmada_full')} />
      <Testimonials />
      <Gallery />
      <Blogs />
      <About />
      <Contact />
    </div>
  );
}
