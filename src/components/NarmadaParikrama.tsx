/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Landmark, Sparkles, Check, ArrowRight, ShieldCheck, Milestone } from 'lucide-react';

interface NarmadaParikramaProps {
  onBookSacredTour: () => void;
}

interface TimelineStop {
  id: number;
  stop: string;
  day: string;
  ritual: string;
  coords: string;
}

const PARIKRAMA_TIMELINE: TimelineStop[] = [
  { id: 1, stop: 'Gwarighat (Jabalpur)', day: 'Day 1 & 14', ritual: 'Holy Maha Aarti, River Worship & Marble Rocks Boat ride', coords: '22.17° N, 79.95° E' },
  { id: 2, stop: 'Amarkantak Source', day: 'Day 2 to 3', ritual: 'Narmada Udgam Temple, Kapil Dhara holy dip & Sage guidance', coords: '22.67° N, 81.75° E' },
  { id: 3, stop: 'Omkareshwar Jyotirlinga', day: 'Day 7 to 8', ritual: 'Sacred Parikrama, VIP Darshan, Sandhya Aarti & meditation', coords: '22.25° N, 76.15° E' },
  { id: 4, stop: 'Ahilya Ghat (Maheshwar)', day: 'Day 9', ritual: 'Ancient Maheshwar Fort walk, historic ghat sightseeing', coords: '22.11° N, 75.71° E' },
  { id: 5, stop: 'Vimleshwar Confluence', day: 'Day 12', ritual: 'Confluence where Narmada meets the Arabian Sea & boat cross', coords: '21.72° N, 72.63° E' },
];

export default function NarmadaParikrama({ onBookSacredTour }: NarmadaParikramaProps) {
  const [activeStop, setActiveStop] = useState<number>(1);

  return (
    <section id="narmada-parikrama" className="relative py-24 bg-deep-blue text-white overflow-hidden">
      
      {/* Immersive background decoration */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1561361513-2d000a50f0db?auto=format&fit=crop&w=1920&q=100"
          alt="Sacred Ghat Sunset"
          className="w-full h-full object-cover select-none filter saturate-50 contrast-125"
        />
        <div className="absolute inset-0 bg-deep-blue/85 mix-blend-multiply" />
      </div>

      <div className="absolute top-12 left-12 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-80 h-80 bg-blue-500/25 rounded-full blur-3xl pointer-events-none" />

      {/* Dynamic Sacred Flowing Wave Ribbon */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-30 z-0">
        <svg 
          className="w-full h-full animate-float-ribbon" 
          viewBox="0 0 1440 600" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {/* Main Glowing River Blue Path */}
          <path
            d="M-100,200 Q200,500 550,250 T1200,350 T1600,100"
            stroke="url(#narmadaRiverGrad)"
            strokeWidth="24"
            strokeLinecap="round"
            fill="none"
          />
          {/* Sparkles on River */}
          <path
            d="M-100,200 Q200,500 550,250 T1200,350 T1600,100"
            stroke="#FFF"
            strokeWidth="2"
            strokeDasharray="40 100"
            strokeLinecap="round"
            fill="none"
            className="animate-flowing-path"
          />
          <defs>
            <linearGradient id="narmadaRiverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="50%" stopColor="#FFF293" />
              <stop offset="100%" stopColor="#F4B400" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-16 relative z-10">
        
        {/* Header Title */}
        <div id="narmada-title-container" className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold/10 border border-gold/30 rounded-full text-gold text-xs font-mono tracking-widest uppercase animate-pulse">
            <Sparkles className="w-3.5 h-3.5 fill-current" /> India's Most Sacred Pilgrimage
          </div>
          <h3 className="font-serif text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Divine Narmada Parikrama
          </h3>
          <p className="text-xs md:text-sm text-blue-100/90 leading-relaxed max-w-2xl mx-auto">
            A life-transforming, soul-cleansing epic pilgrimage along the holy Narmada River. Our luxury AC coach packages ensure pristine hygiene, premium hotel rooms, Satvik meals, and expert spiritual guidance throughout.
          </p>
        </div>

        {/* Content Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Narrative list of features */}
          <div id="narmada-features-panel" className="lg:col-span-5 space-y-6">
            <h4 className="font-serif text-2xl font-bold text-white tracking-tight leading-snug">
              Uncompromising Luxury and Satvik Care For Devotees
            </h4>
            <p className="text-xs text-blue-200/90 leading-relaxed">
              We design every parikrama leg meticulously, keeping in mind the comfort and medical care of elderly parents and families. Sleep in luxury AC hotels and enjoy pure-veg satvik culinary buffets daily.
            </p>

            <div id="narmada-features-list" className="space-y-3 pt-2">
              {[
                { title: 'VIP Darshans & Poojas', desc: 'Pre-arranged temple passes to bypass massive holiday queues.' },
                { title: 'Pure-Veg Satvik Buffets', desc: 'Hygienically prepared nutritious meals catering to fasting restrictions.' },
                { title: 'Medical Assist & Backup', desc: 'Dedicated support manager and emergency medical aid onboard.' },
                { title: 'Deluxe AC Transports', desc: 'Premium luxury air-suspension coaches for painless transit.' }
              ].map((feat, i) => (
                <div key={i} id={`narmada-feat-item-${i}`} className="flex gap-3 items-start">
                  <div className="p-1 rounded bg-gold text-deep-blue flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3px]" />
                  </div>
                  <div>
                    <strong className="text-sm font-semibold block text-white">{feat.title}</strong>
                    <span className="text-xs text-blue-200/80">{feat.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <button
                id="btn-narmada-book"
                onClick={onBookSacredTour}
                className="px-6 py-3.5 rounded-xl bg-gold hover:bg-amber-500 text-deep-blue font-extrabold text-xs tracking-wider uppercase transition-all shadow-lg shadow-gold/20 flex items-center gap-1.5 cursor-pointer"
              >
                Book Parikrama Package <ArrowRight className="w-4 h-4" />
              </button>
              
              <div className="text-xs text-blue-200 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-gold" />
                <span>Govt Certified Pilgrimage Operator</span>
              </div>
            </div>
          </div>

          {/* Right Block: Interactive Chronological Timeline */}
          <div id="narmada-timeline-panel" className="lg:col-span-7 bg-white/5 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-white/10 space-y-8">
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <span className="text-xs font-bold text-gold uppercase tracking-widest font-mono">Sacred Milestones Timeline</span>
              <span className="text-[10px] text-blue-300 font-mono uppercase tracking-wider">Click Stops to Explore</span>
            </div>

            {/* Horizontal Timeline Connector Track */}
            <div id="narmada-timeline-track" className="flex justify-between items-center relative py-6">
              <div className="absolute inset-x-0 h-[2px] bg-white/10 top-1/2 -translate-y-1/2" />
              
              {PARIKRAMA_TIMELINE.map((stop) => {
                const isActive = stop.id === activeStop;
                return (
                  <button
                    key={stop.id}
                    id={`btn-narmada-stop-${stop.id}`}
                    onClick={() => setActiveStop(stop.id)}
                    className="relative z-10 flex flex-col items-center group cursor-pointer"
                  >
                    {/* Ring Dot */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                      isActive 
                        ? 'bg-gold text-deep-blue border-white scale-125 shadow-lg shadow-gold/30' 
                        : 'bg-blue-900 text-white border-white/20 hover:border-gold'
                    }`}>
                      <span className="text-[11px] font-bold font-mono">{stop.id}</span>
                    </div>
                    {/* Label */}
                    <span className={`text-[10px] mt-2 font-serif hidden sm:block ${
                      isActive ? 'text-gold font-bold' : 'text-blue-200/60'
                    }`}>
                      {stop.stop.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stop description card display */}
            {activeStop !== null && (
              <div id={`narmada-active-stop-card-${activeStop}`} className="bg-white/10 p-5 rounded-2xl border border-white/10 shadow-lg space-y-4 animate-fade-in">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-0.5">
                    <span className="text-[10px] bg-gold text-deep-blue font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                      Milestone {activeStop} of 5
                    </span>
                    <h5 className="font-serif text-lg font-bold text-white pt-1">
                      {PARIKRAMA_TIMELINE.find(s => s.id === activeStop)?.stop}
                    </h5>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-blue-300 font-mono block">Optimal Leg</span>
                    <strong className="text-xs text-white font-mono">{PARIKRAMA_TIMELINE.find(s => s.id === activeStop)?.day}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/15 text-xs">
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-mono">Spiritual Ceremonies Included</span>
                    <p className="text-gray-200 font-medium leading-relaxed pt-1">
                      {PARIKRAMA_TIMELINE.find(s => s.id === activeStop)?.ritual}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 block uppercase font-mono">Geographical Coordinates</span>
                    <p className="text-gold font-mono font-semibold">
                      {PARIKRAMA_TIMELINE.find(s => s.id === activeStop)?.coords}
                    </p>
                    <span className="text-[10px] text-blue-300 block">✓ Pre-vetted road paths and driver directions approved.</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
