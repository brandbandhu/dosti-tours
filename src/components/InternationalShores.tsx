/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface InternationalShoresProps {
  onSelectDestination: (name: string) => void;
}

const INTERNATIONAL_DESTINATIONS = [
  {
    id: 'int_vietnam',
    name: 'Amazing Vietnam',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1920&q=100',
    tag: 'Ha Long Bay & Hanoi'
  },
  {
    id: 'int_thailand',
    name: 'Best Of Thailand',
    image: 'https://images.unsplash.com/photo-1528181304800-2f1258bb9f35?auto=format&fit=crop&w=1920&q=100',
    tag: 'Bangkok & Pattaya'
  },
  {
    id: 'int_nepal',
    name: 'Nepal Essence',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=100',
    tag: 'Kathmandu & Pokhara'
  },
  {
    id: 'int_dubai',
    name: 'Delights Of Dubai',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=100',
    tag: 'Burj Khalifa & Marina'
  },
  {
    id: 'int_bali',
    name: 'Bali Bliss',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1920&q=100',
    tag: 'Temples & Beaches'
  }
];

// Double/Triple clone the array to achieve true seamless infinite wrapping
const extendedDestinations = [
  ...INTERNATIONAL_DESTINATIONS,
  ...INTERNATIONAL_DESTINATIONS,
  ...INTERNATIONAL_DESTINATIONS
];

export default function InternationalShores({ onSelectDestination }: InternationalShoresProps) {
  // Start in the middle set (index = length of original list) so user can slide both left and right immediately
  const [activeSlide, setActiveSlide] = useState(INTERNATIONAL_DESTINATIONS.length);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  // Monitor screen resize to update card display ratios
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine how many cards are visible based on screen width
  const getVisibleCount = () => {
    if (windowWidth >= 1024) return 4;
    if (windowWidth >= 768) return 2;
    return 1;
  };

  const visibleCount = getVisibleCount();

  // Handle automatic continuous play
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [activeSlide, isTransitioning, isHovered]);

  // Seamless jump/reset logic when boundaries are crossed
  useEffect(() => {
    const minSlide = INTERNATIONAL_DESTINATIONS.length;
    const maxSlide = INTERNATIONAL_DESTINATIONS.length * 2;

    if (activeSlide >= maxSlide) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setActiveSlide(activeSlide - INTERNATIONAL_DESTINATIONS.length);
      }, 500); // Wait for the transition to finish (matches duration-500)
      return () => clearTimeout(timer);
    }

    if (activeSlide < minSlide) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setActiveSlide(activeSlide + INTERNATIONAL_DESTINATIONS.length);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [activeSlide]);

  // Turn transitions back on dynamically
  useEffect(() => {
    if (!isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  const handleNext = () => {
    if (!isTransitioning) return;
    setActiveSlide((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (!isTransitioning) return;
    setActiveSlide((prev) => prev - 1);
  };

  const goToSlide = (idx: number) => {
    if (!isTransitioning) return;
    setActiveSlide(INTERNATIONAL_DESTINATIONS.length + idx);
  };

  const activeDot = activeSlide % INTERNATIONAL_DESTINATIONS.length;

  // Mathematically precise horizontal translation accounting for both percentage widths and pixel gaps
  const gap = 24; // corresponds to gap-6
  const translationValue = `calc(-${activeSlide} * (100% / ${visibleCount} + ${gap / visibleCount}px))`;

  return (
    <section 
      id="international-shores" 
      className="py-24 bg-white relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      
      {/* Decorative vector background */}
      <div className="absolute top-12 left-1/2 w-96 h-96 bg-rose-50 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-12 relative z-10">
        
        {/* Top Split Header row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-gray-100 pb-12">
          
          <div className="lg:col-span-8 space-y-4">
            <h3 className="font-serif text-3xl md:text-5xl font-black text-deep-blue tracking-tight leading-tight">
              Take Coffee & Catch-Ups <br className="hidden md:inline" />
              <span className="text-rose-600">to International Shores</span>
            </h3>
            <p className="text-sm text-gray-500 max-w-xl">
              Escape to stunning beaches, ancient temples, or futuristic skylines. Hand-crafted five-star private holiday tours with absolute comfort.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right flex items-center lg:justify-end gap-4">
            <button
              onClick={() => {
                const el = document.getElementById('packages');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs tracking-wider uppercase rounded-full shadow-lg transition-all cursor-pointer active:scale-95"
            >
              View All Packages
            </button>
          </div>

        </div>

        {/* Sliding horizontal cards list viewport */}
        <div className="relative overflow-hidden w-full py-4 -my-4">
          <div 
            className={`flex gap-6 ${isTransitioning ? 'transition-transform duration-500 ease-out' : 'transition-none'}`}
            style={{ transform: `translateX(${translationValue})` }}
          >
            {extendedDestinations.map((item, idx) => (
              <motion.div
                key={`${item.id}-${idx}`}
                onClick={() => onSelectDestination(item.name)}
                className="group h-[240px] w-full md:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] shrink-0 rounded-[36px] overflow-hidden shadow-sm hover:shadow-md cursor-pointer relative flex flex-col justify-end border border-slate-100"
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
              >
                {/* Image Background */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-blue via-deep-blue/40 to-transparent" />
                </div>

                {/* Text bottom content */}
                <div className="p-6 relative z-10 space-y-1 text-white">
                  <span className="text-[9px] text-gold font-mono font-bold tracking-wider uppercase block">
                    {item.tag}
                  </span>
                  <h5 className="font-serif text-lg font-black tracking-tight leading-none">
                    {item.name}
                  </h5>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Carousel indicator dots and slider navigations */}
        <div className="flex justify-between items-center max-w-md mx-auto pt-4">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-slate-50 active:scale-90 transition-all cursor-pointer"
            aria-label="Previous slide"
          >
            <ArrowLeft className="w-4 h-4 text-deep-blue" />
          </button>

          {/* Red pagination circles */}
          <div className="flex items-center gap-2">
            {INTERNATIONAL_DESTINATIONS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeDot === idx ? 'bg-rose-600 w-6' : 'bg-rose-200 hover:bg-rose-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-slate-50 active:scale-90 transition-all cursor-pointer"
            aria-label="Next slide"
          >
            <ArrowRight className="w-4 h-4 text-deep-blue" />
          </button>
        </div>

      </div>
    </section>
  );
}
