/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { INITIAL_GALLERY, INITIAL_DESTINATIONS, INITIAL_PACKAGES } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ArrowLeft, ArrowRight, X, ZoomIn } from 'lucide-react';

interface GalleryProps {}

interface UnifiedMediaItem {
  id: string;
  title: string;
  image: string;
  category: string;
  source: 'gallery' | 'destination' | 'package';
  description?: string;
}

export default function Gallery({}: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Pilgrimage' | 'Mountains' | 'Nature & Beaches' | 'International'>('All');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  // Combine all images from our static data structures so there are absolutely no "images not shown"
  const allMediaItems: UnifiedMediaItem[] = [
    ...INITIAL_GALLERY.map(item => ({
      id: item.id,
      title: item.title,
      image: item.image,
      category: item.category,
      source: 'gallery' as const,
      description: 'Captured live by our tour coordinators and satisfied guests during real expeditions.'
    })),
    ...INITIAL_DESTINATIONS.map(item => ({
      id: item.id,
      title: `${item.name} Scenic Wonders`,
      image: item.image,
      category: item.category,
      source: 'destination' as const,
      description: item.description
    })),
    ...INITIAL_PACKAGES.map(item => ({
      id: item.id,
      title: item.title,
      image: item.image,
      category: item.category,
      source: 'package' as const,
      description: item.description
    }))
  ];

  // Remove duplicates where the exact same image URL is used across multiple records
  const uniqueMediaItems = allMediaItems.filter((item, index, self) =>
    self.findIndex(t => t.image === item.image) === index
  );

  // Helper to categorize items for filtering tabs
  const getFilterCategory = (item: UnifiedMediaItem): 'Pilgrimage' | 'Mountains' | 'Nature & Beaches' | 'International' | 'Other' => {
    const cat = item.category.toLowerCase();
    const title = item.title.toLowerCase();
    
    if (cat.includes('pilgrim') || cat.includes('yatra') || title.includes('narmada') || title.includes('shiva') || title.includes('dham')) {
      return 'Pilgrimage';
    }
    if (cat.includes('mountain') || cat.includes('kashmir') || cat.includes('ladakh') || title.includes('valley') || title.includes('gulmarg') || title.includes('himalayan')) {
      return 'Mountains';
    }
    if (cat.includes('beach') || cat.includes('nature') || cat.includes('sea') || title.includes('goa') || title.includes('kerala') || title.includes('lakshadweep') || title.includes('island')) {
      return 'Nature & Beaches';
    }
    if (item.source === 'package' && item.category === 'International' || item.source === 'destination' && item.category === 'International' || title.includes('dubai') || title.includes('bali') || title.includes('thailand') || title.includes('vietnam') || title.includes('switzerland') || title.includes('singapore')) {
      return 'International';
    }
    return 'Other';
  };

  // Filter items based on active tab
  const filteredItems = uniqueMediaItems.filter(item => {
    if (activeCategory === 'All') return true;
    return getFilterCategory(item) === activeCategory;
  });

  const handleNextPhoto = () => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) => (prev! + 1) % filteredItems.length);
  };

  const handlePrevPhoto = () => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-24 bg-slate-50 relative overflow-hidden">
      
      {/* Background ambient glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-rose-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <svg className="w-12 h-3 text-gold/80" viewBox="0 0 48 12" fill="none">
              <path d="M0 6 C8 0, 16 12, 24 6 C32 0, 40 12, 48 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <h3 className="font-serif text-3xl md:text-5xl font-black text-deep-blue tracking-tight">
              Our Experiential Photo Vault
            </h3>
            <svg className="w-12 h-3 text-gold/80" viewBox="0 0 48 12" fill="none">
              <path d="M0 6 C8 0, 16 12, 24 6 C32 0, 40 12, 48 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-xs md:text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
            Every destination we arrange, every luxury hotel we book, and every holy site we visit is captured here. Click on any photo to open the immersive viewer.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap gap-2 justify-center pb-4 max-w-3xl mx-auto">
          {(['All', 'Pilgrimage', 'Mountains', 'Nature & Beaches', 'International'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedPhotoIndex(null);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-300 shadow-sm hover:scale-105 active:scale-95 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-600/15'
                  : 'bg-white hover:bg-slate-100 text-gray-600 hover:text-gray-900 border border-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Pinterest Masonry Style Grid of All Images */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => setSelectedPhotoIndex(idx)}
                className="group h-[320px] rounded-[32px] overflow-hidden relative shadow-sm hover:shadow-xl cursor-zoom-in border border-slate-100/50 bg-white"
                whileHover={{ y: -8 }}
              >
                {/* Media Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Ambient Dark Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/90 via-deep-blue/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Caption bottom details */}
                <div className="absolute bottom-6 inset-x-6 z-10 space-y-1.5 text-white">
                  <div className="flex gap-2 items-center">
                    <span className="text-[9px] bg-rose-600 text-white font-black px-2.5 py-0.5 rounded-full uppercase font-mono tracking-wider">
                      {getFilterCategory(item)}
                    </span>
                    <span className="text-[8px] bg-white/20 backdrop-blur-sm text-white font-semibold px-2 py-0.5 rounded-full uppercase font-mono tracking-wider">
                      {item.source}
                    </span>
                  </div>
                  <h4 className="font-serif text-sm font-extrabold text-white leading-tight line-clamp-2">
                    {item.title}
                  </h4>
                </div>

                {/* Hover Immersive Prompt */}
                <div className="absolute inset-0 bg-deep-blue/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-1.5 text-white bg-deep-blue/80 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-xl border border-white/10 scale-95 group-hover:scale-100 transition-all duration-300">
                    <ZoomIn className="w-5 h-5 text-gold animate-pulse" />
                    <span className="text-[10px] font-mono tracking-widest uppercase font-bold">Immersive View</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Helper Info */}
        <div className="text-center pt-2">
          <p className="text-[11px] font-mono text-gray-400 font-medium">
            Showing {filteredItems.length} curated luxury tour photographs | 100% genuine records.
          </p>
        </div>

      </div>

      {/* FULL IMMERSIVE LIGHTBOX MODAL WITH SLIDER CONTROLS */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && filteredItems[selectedPhotoIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="lightbox-overlay"
            className="fixed inset-0 bg-blue-950/95 backdrop-blur-xl flex flex-col justify-between z-50 p-4 md:p-8 select-none"
            onClick={(e) => {
              if ((e.target as HTMLElement).id === 'lightbox-overlay' || (e.target as HTMLElement).id === 'lightbox-img-container') {
                setSelectedPhotoIndex(null);
              }
            }}
          >
            {/* Top Bar inside Lightbox */}
            <div className="flex justify-between items-center w-full max-w-7xl mx-auto z-10">
              <div className="flex items-center gap-3">
                <Camera className="w-5 h-5 text-gold" />
                <div>
                  <span className="text-[9px] text-gold font-mono uppercase tracking-widest block font-bold">
                    Dosti Immersive Experience
                  </span>
                  <span className="text-[11px] text-gray-300 font-semibold font-mono">
                    Photo {selectedPhotoIndex + 1} of {filteredItems.length}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedPhotoIndex(null)}
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-gold transition-all duration-300 cursor-pointer active:scale-90"
                title="Close Immersive View"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Middle Main Slider */}
            <div id="lightbox-img-container" className="flex-1 flex items-center justify-between w-full max-w-7xl mx-auto gap-4 py-6">
              
              {/* Prev Button */}
              <button
                onClick={handlePrevPhoto}
                className="p-4 rounded-full bg-white/5 hover:bg-white/15 text-white hover:text-gold transition-all cursor-pointer active:scale-90 shrink-0 border border-white/5"
                aria-label="Previous photo"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>

              {/* Main Photo Card */}
              <motion.div
                key={filteredItems[selectedPhotoIndex].id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative max-h-[60vh] md:max-h-[70vh] max-w-full md:max-w-4xl aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              >
                <img
                  src={filteredItems[selectedPhotoIndex].image}
                  alt={filteredItems[selectedPhotoIndex].title}
                  className="w-full h-full object-cover select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Next Button */}
              <button
                onClick={handleNextPhoto}
                className="p-4 rounded-full bg-white/5 hover:bg-white/15 text-white hover:text-gold transition-all cursor-pointer active:scale-90 shrink-0 border border-white/5"
                aria-label="Next photo"
              >
                <ArrowRight className="w-6 h-6" />
              </button>

            </div>

            {/* Bottom Panel */}
            <div className="w-full max-w-4xl mx-auto bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl text-center space-y-2 z-10">
              <div className="flex gap-2 items-center justify-center">
                <span className="text-[10px] bg-rose-600 text-white font-black px-3 py-0.5 rounded-full uppercase font-mono tracking-wider">
                  {getFilterCategory(filteredItems[selectedPhotoIndex])}
                </span>
                <span className="text-[9px] bg-gold text-deep-blue font-extrabold px-2.5 py-0.5 rounded-full uppercase font-mono tracking-wider">
                  Source: {filteredItems[selectedPhotoIndex].source}
                </span>
              </div>
              <h4 className="font-serif text-xl font-bold text-white leading-tight">
                {filteredItems[selectedPhotoIndex].title}
              </h4>
              {filteredItems[selectedPhotoIndex].description && (
                <p className="text-xs text-gray-300 max-w-xl mx-auto leading-relaxed font-sans">
                  {filteredItems[selectedPhotoIndex].description}
                </p>
              )}
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
