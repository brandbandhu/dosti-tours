/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Destination } from '../types';
import { INITIAL_DESTINATIONS } from '../data';
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DestinationsProps {
  onSelectDestination: (destName: string) => void;
}

export default function Destinations({ onSelectDestination }: DestinationsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Group destinations into a sliding list
  const destinations = INITIAL_DESTINATIONS;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? destinations.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === destinations.length - 1 ? 0 : prev + 1));
  };

  // Sync scroll position when currentIndex changes for smooth scroll behavior
  useEffect(() => {
    if (scrollContainerRef.current) {
      const cardWidth = 300; // approximation of card + gap
      scrollContainerRef.current.scrollTo({
        left: currentIndex * cardWidth,
        behavior: 'smooth',
      });
    }
  }, [currentIndex]);

  const progressPercentage = ((currentIndex + 1) / destinations.length) * 100;

  return (
    <section id="destinations" className="py-24 bg-white relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-12 relative z-10">
        
        {/* Section Header: Guide For Every Detail Everywhere */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            {/* Decorative Golden Wave Left */}
            <svg className="w-12 h-3 text-gold/80" viewBox="0 0 48 12" fill="none">
              <path d="M0 6 C8 0, 16 12, 24 6 C32 0, 40 12, 48 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <h3 className="font-serif text-3xl md:text-5xl font-black text-deep-blue tracking-tight">
              Guide For Every Detail Everywhere
            </h3>
            {/* Decorative Golden Wave Right */}
            <svg className="w-12 h-3 text-gold/80" viewBox="0 0 48 12" fill="none">
              <path d="M0 6 C8 0, 16 12, 24 6 C32 0, 40 12, 48 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-xs md:text-sm text-gray-500 max-w-lg mx-auto">
            Explore curated itineraries designed with five-star private transports and pre-vetted luxury hotels.
          </p>
        </div>

        {/* Horizontal Card Track Slider */}
        <div className="relative">
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-none pb-4 px-2 -mx-2 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {destinations.map((dest, idx) => (
              <motion.div
                key={dest.id}
                id={`dest-card-slider-${dest.id}`}
                className="min-w-[280px] md:min-w-[300px] h-[450px] rounded-[42px] overflow-hidden relative shadow-md group cursor-pointer snap-start flex-shrink-0"
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                onClick={() => onSelectDestination(dest.name)}
              >
                {/* Full Card Image Background */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle vignette/gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/95 via-deep-blue/40 to-transparent" />
                </div>

                {/* Content at Bottom */}
                <div className="absolute bottom-0 inset-x-0 p-8 z-10 flex justify-between items-end text-white">
                  <div className="space-y-1">
                    <h4 className="font-serif text-2xl font-black tracking-tight leading-tight">
                      {dest.name}
                    </h4>
                    <span className="text-xs font-mono text-gray-300 font-medium tracking-wide uppercase">
                      {dest.duration}
                    </span>
                  </div>

                  {/* Circle action button inside card */}
                  <div className="w-11 h-11 bg-white hover:bg-gold text-deep-blue rounded-full flex items-center justify-center shadow-lg transition-colors duration-300 border border-white/20">
                    <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                  </div>
                </div>

                {/* Hover element: View Details */}
                <div className="absolute inset-0 bg-deep-blue/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-5 py-2.5 bg-white text-deep-blue font-bold text-xs uppercase tracking-widest rounded-full shadow-lg">
                    View Details
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Carousel Slider Controls and Custom Progress Tracker */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto pt-4 border-t border-gray-100">
          
          {/* Progress track slider line */}
          <div className="flex items-center gap-3 w-full max-w-xs md:max-w-md">
            <span className="text-[10px] font-mono text-gray-400 font-bold">{currentIndex + 1} / {destinations.length}</span>
            <div className="h-1 bg-gray-100 rounded-full w-full overflow-hidden relative">
              <motion.div 
                className="absolute top-0 bottom-0 left-0 bg-deep-blue rounded-full"
                style={{ width: `${progressPercentage}%` }}
                layoutId="progressTrackLine"
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              />
            </div>
          </div>

          {/* Slider Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-gray-200 hover:border-deep-blue hover:bg-slate-50 flex items-center justify-center transition-all cursor-pointer active:scale-90"
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-5 h-5 text-deep-blue" />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-gray-200 hover:border-deep-blue hover:bg-slate-50 flex items-center justify-center transition-all cursor-pointer active:scale-90"
              aria-label="Next slide"
            >
              <ArrowRight className="w-5 h-5 text-deep-blue" />
            </button>
          </div>
        </div>

        {/* Explore All Packages Action Link */}
        <div className="text-center pt-4">
          <button
            onClick={() => {
              const el = document.getElementById('packages');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center justify-center px-10 py-4 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs tracking-wider uppercase rounded-full shadow-lg hover:shadow-rose-600/25 transition-all cursor-pointer active:scale-95"
          >
            All Packages
          </button>
        </div>

      </div>
    </section>
  );
}
