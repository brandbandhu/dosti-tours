/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { TourPackage } from '../types';
import { INITIAL_PACKAGES } from '../data';
import { Star, Check, ArrowRight, ShieldCheck, HelpCircle, Eye, Calendar, Sparkles } from 'lucide-react';

interface PackagesProps {
  onBookPackage: (pkgId: string) => void;
  overrideCategory?: string | null;
  onClearOverrideCategory?: () => void;
}

export default function Packages({ onBookPackage, overrideCategory, onClearOverrideCategory }: PackagesProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Domestic' | 'International' | 'Pilgrimage' | 'Adventure' | 'Family' | 'Honeymoon' | 'Luxury'>('All');
  const [packages, setPackages] = useState<TourPackage[]>(INITIAL_PACKAGES);
  
  // Day-by-Day Itinerary modal state
  const [selectedItineraryPkg, setSelectedItineraryPkg] = useState<TourPackage | null>(null);

  // Sync state if packages in localStorage are updated (e.g. through the Admin Panel!)
  const loadPackages = () => {
    const localP = localStorage.getItem('dosti_packages');
    if (localP) {
      try {
        const parsed = JSON.parse(localP) as TourPackage[];
        // Smart merge: ensure any new default packages are automatically backfilled
        let merged = [...parsed];
        let changed = false;
        INITIAL_PACKAGES.forEach((initPkg) => {
          if (!merged.some((p) => p.id === initPkg.id)) {
            merged.push(initPkg);
            changed = true;
          }
        });
        if (changed) {
          localStorage.setItem('dosti_packages', JSON.stringify(merged));
          setPackages(merged);
        } else {
          setPackages(parsed);
        }
      } catch (e) {
        setPackages(INITIAL_PACKAGES);
      }
    } else {
      setPackages(INITIAL_PACKAGES);
      localStorage.setItem('dosti_packages', JSON.stringify(INITIAL_PACKAGES));
    }
  };

  useEffect(() => {
    loadPackages();
    // Watch for custom storage update events or poll
    const interval = setInterval(loadPackages, 2000);
    return () => clearInterval(interval);
  }, []);

  // Listen to header navigation category overrides!
  useEffect(() => {
    if (overrideCategory) {
      setActiveCategory(overrideCategory as any);
      // Clean up override after applying so user can still manually click other filters
      if (onClearOverrideCategory) {
        onClearOverrideCategory();
      }
    }
  }, [overrideCategory]);

  const filteredPackages = packages.filter((p) => {
    if (activeCategory === 'All') return true;
    return p.category === activeCategory;
  });

  return (
    <section id="packages" className="py-24 bg-white relative">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        
        {/* Section Header */}
        <div id="packages-header" className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-ocean-blue">
            <Sparkles className="w-3.5 h-3.5 fill-current animate-pulse" /> Custom Tailored Packages
          </div>
          <h3 className="font-serif text-3xl md:text-5xl font-extrabold text-deep-blue tracking-tight leading-tight">
            Premium Curated Tour <span className="text-ocean-blue">Packages</span>
          </h3>
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed font-sans">
            Every package is backed by pre-vetted premium hotels, verified safe private vehicles, expert guides, and VIP queue-free darshans for pilgrimages.
          </p>
        </div>

        {/* Filter Categories Toolbar */}
        <div id="packages-category-tabs" className="flex flex-wrap gap-2 justify-center pb-4 max-w-4xl mx-auto">
          {['All', 'Domestic', 'International', 'Pilgrimage', 'Adventure', 'Family', 'Honeymoon', 'Luxury'].map((cat) => (
            <button
              key={cat}
              id={`btn-packages-tab-${cat.toLowerCase()}`}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-ocean-blue text-white shadow-md shadow-ocean-blue/10 scale-105'
                  : 'bg-bg-soft hover:bg-slate-100 text-gray-500 hover:text-gray-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Package Grid */}
        <div id="packages-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              id={`package-card-${pkg.id}`}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl hover:border-blue-200/50 transition-all duration-500 flex flex-col justify-between relative"
            >
              {/* Popular Ribbons or Badges */}
              {pkg.popular && (
                <div className="absolute top-4 left-4 z-20 bg-gold text-deep-blue text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow shadow-gold/30 flex items-center gap-1">
                  🔥 Best Seller
                </div>
              )}

              {pkg.featured && !pkg.popular && (
                <div className="absolute top-4 left-4 z-20 bg-ocean-blue text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow flex items-center gap-1">
                  ⭐ Top Rated
                </div>
              )}

              {/* Package Image Area */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-deep-blue font-bold px-3 py-1 rounded-xl text-xs shadow-sm">
                  {pkg.duration}
                </span>
              </div>

              {/* Package Details Area */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Category & Ratings line */}
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[10px] bg-blue-50 text-ocean-blue font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {pkg.category}
                    </span>
                    <div className="flex items-center gap-1 text-gold font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{pkg.rating}</span>
                      <span className="text-gray-400 text-[10px] font-medium">({pkg.reviewsCount} reviews)</span>
                    </div>
                  </div>

                  {/* Title and Short Description */}
                  <h4 className="font-serif text-lg font-bold text-deep-blue leading-snug line-clamp-2 group-hover:text-ocean-blue transition-colors">
                    {pkg.title}
                  </h4>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                {/* Package Inclusions list icons */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">What's Included</span>
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                    {pkg.inclusions.slice(0, 4).map((inc, i) => (
                      <div key={i} className="flex items-center gap-1 text-[11px] text-gray-600">
                        <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                        <span className="truncate">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing & Call to Actions */}
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-gray-400 block uppercase tracking-widest font-mono">Special Price</span>
                    <span className="text-xl font-bold text-deep-blue font-mono">₹{pkg.startingPrice.toLocaleString()}</span>
                  </div>

                  <div className="flex gap-2">
                    {/* View Details modal launch */}
                    <button
                      id={`btn-view-itinerary-${pkg.id}`}
                      onClick={() => setSelectedItineraryPkg(pkg)}
                      className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-600 transition-all flex items-center justify-center cursor-pointer"
                      title="View Detailed Itinerary"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {/* Book Now trigger */}
                    <button
                      id={`btn-book-package-${pkg.id}`}
                      onClick={() => onBookPackage(pkg.id)}
                      className="px-4 py-2 bg-deep-blue hover:bg-blue-900 text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow flex items-center gap-1 cursor-pointer"
                    >
                      Book Now <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL: Detailed Day-by-Day Itinerary Viewer */}
      {selectedItineraryPkg && (
        <div id="itinerary-modal-overlay" className="fixed inset-0 bg-blue-950/70 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto animate-fade-in">
          <div id="itinerary-modal-container" className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden text-gray-800 flex flex-col relative max-h-[85vh]">
            {/* Header banner */}
            <div className="bg-gradient-to-r from-deep-blue to-blue-950 p-6 text-white relative">
              <button
                id="btn-close-itinerary-modal"
                onClick={() => setSelectedItineraryPkg(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="space-y-1">
                <span className="text-[10px] text-gold font-mono uppercase tracking-widest block font-bold">Comprehensive Tour Schedule</span>
                <h4 className="font-serif text-xl font-bold leading-tight">{selectedItineraryPkg.title}</h4>
                <p className="text-xs text-blue-200">
                  Duration: {selectedItineraryPkg.duration} | Optimal Season: {selectedItineraryPkg.bestTime}
                </p>
              </div>
            </div>

            {/* Scrollable Itinerary Days list */}
            <div className="p-6 overflow-y-auto space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Full Journey Itinerary</span>
                <div className="relative border-l border-blue-100 pl-4 space-y-6">
                  {selectedItineraryPkg.itinerary.map((dayText, idx) => {
                    const parts = dayText.split(':');
                    const dayLabel = parts[0] || `Day ${idx + 1}`;
                    const dayDesc = parts.slice(1).join(':').trim();

                    return (
                      <div key={idx} className="relative group">
                        {/* Timeline Node dot */}
                        <div className="absolute -left-[21px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-blue-500 flex items-center justify-center group-hover:bg-gold transition-colors" />
                        <div className="space-y-1">
                          <h5 className="text-xs font-bold text-deep-blue font-mono uppercase tracking-wide">
                            {dayLabel}
                          </h5>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {dayDesc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-bg-soft rounded-2xl p-4 border border-slate-100 space-y-2 text-xs">
                <div className="font-bold text-deep-blue uppercase tracking-wide">Standard Package Inclusions</div>
                <div className="grid grid-cols-2 gap-2 text-gray-600">
                  {selectedItineraryPkg.inclusions.map((inc, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer action trigger */}
            <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-between items-center">
              <span className="text-sm font-bold text-deep-blue font-mono">
                From ₹{selectedItineraryPkg.startingPrice.toLocaleString()}
              </span>
              <div className="flex gap-2">
                <button
                  id="btn-itinerary-cancel"
                  type="button"
                  onClick={() => setSelectedItineraryPkg(null)}
                  className="px-4 py-2 rounded-xl hover:bg-slate-200 text-xs font-bold tracking-wide uppercase transition-all"
                >
                  Cancel
                </button>
                <button
                  id="btn-itinerary-book"
                  type="button"
                  onClick={() => {
                    const id = selectedItineraryPkg.id;
                    setSelectedItineraryPkg(null);
                    onBookPackage(id);
                  }}
                  className="px-5 py-2 rounded-xl bg-gold hover:bg-amber-500 text-deep-blue font-extrabold text-xs tracking-wide uppercase transition-all shadow-md"
                >
                  Book This Tour
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// Simple internal Close icon SVG
function X({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
