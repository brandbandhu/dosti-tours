/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Milestone, Landmark, Sparkles, Compass, Eye, Heart } from 'lucide-react';

interface TimelineItem {
  year: string;
  title: string;
  desc: string;
}

const JOURNEY_TIMELINE: TimelineItem[] = [
  { year: '2016', title: 'The Genesis', desc: 'Dosti Tour And Travels founded in Jabalpur with 2 small utility vehicles and 1 local guide.' },
  { year: '2019', title: 'Pilgrimage Pioneer', desc: 'Launched our signature air-suspension pure-veg Narmada Parikrama motor coaches, serving over 1,500 senior citizens.' },
  { year: '2022', title: 'Pan-India Footprint', desc: 'Expanded direct operational bases to Srinagar (Kashmir), Leh (Ladakh), and Kochi (Kerala) for local ground support.' },
  { year: '2024', title: 'Global Operations', desc: 'Inaugurated dedicated international flight desks targeting Dubai, Singapore, and luxury European alpine itineraries.' },
  { year: '2026', title: 'Digital Luxury Era', desc: 'Serving over 18,000 happy travelers with real-time digital booking assistance, private guides, and VIP queue-free queues.' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-bg-soft relative overflow-hidden">
      
      {/* Ambient background glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-100 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-16 relative z-10">
        
        {/* Title Block */}
        <div id="about-title-container" className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-ocean-blue">
            <Milestone className="w-3.5 h-3.5" /> Company Legacy
          </div>
          <h3 className="font-serif text-3xl md:text-5xl font-extrabold text-deep-blue tracking-tight leading-tight">
            Crafting Extraordinary <span className="text-ocean-blue">Travel Legacies</span>
          </h3>
          <p className="text-xs md:text-sm text-gray-500 font-sans">
            How we grew from a small regional operator to one of India's most highly trusted premium tour operators.
          </p>
        </div>

        {/* Story split area */}
        <div id="about-story-section" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Vision/Mission */}
          <div id="about-story-text" className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-mono font-extrabold uppercase tracking-wider text-ocean-blue">Our Foundation Story</span>
              <h4 className="font-serif text-2xl font-bold text-deep-blue leading-tight">
                Built on friendship, trust, and uncompromising care.
              </h4>
              <p className="text-xs md:text-sm text-gray-500 leading-relaxed font-sans">
                Dosti (meaning Friendship) Tour And Travels was established with a singular focus: to treat every single guest like an honored family member. We noticed that massive commercial agencies often neglected elderly comfort and local custom insights. We decided to bridge this gap by providing pre-vetted deluxe properties, verified transport drivers, and field guides of stellar character.
              </p>
            </div>

            {/* Split cards for Vision/Mission */}
            <div id="about-vision-mission-cards" className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div id="card-about-vision" className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <div className="p-1.5 bg-blue-50 text-ocean-blue rounded-xl w-fit">
                  <Eye className="w-4 h-4" />
                </div>
                <h5 className="font-serif text-sm font-bold text-deep-blue">Our Vision</h5>
                <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                  To remain India's most loved boutique operator for family-safe, luxury pilgrimages and scenic explorations.
                </p>
              </div>

              <div id="card-about-mission" className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <div className="p-1.5 bg-gold/15 text-gold rounded-xl w-fit">
                  <Heart className="w-4 h-4" />
                </div>
                <h5 className="font-serif text-sm font-bold text-deep-blue">Our Mission</h5>
                <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                  Deliver pristine hygiene, reliable 24/7 ground coordination, and life-enriching cultural itineraries.
                </p>
              </div>
            </div>
          </div>

          {/* Right Block: Horizontal/Vertical timeline */}
          <div id="about-timeline-container" className="lg:col-span-7 bg-white p-6 md:p-10 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <h4 className="font-serif text-lg font-bold text-deep-blue border-b pb-3">
              Chronological Journey Timeline
            </h4>
            
            <div id="about-timeline-steps" className="relative border-l border-blue-100 pl-6 space-y-6">
              {JOURNEY_TIMELINE.map((item, idx) => (
                <div key={idx} id={`about-timeline-step-${idx}`} className="relative group">
                  {/* Timeline Badge */}
                  <div className="absolute -left-[35px] top-1 bg-gold text-deep-blue text-[10px] font-black px-1.5 py-0.5 rounded-md font-mono border-2 border-white shadow-sm group-hover:bg-ocean-blue group-hover:text-white transition-colors duration-300">
                    {item.year}
                  </div>
                  
                  {/* Content details */}
                  <div className="space-y-1 pl-2">
                    <h5 className="font-serif text-sm font-bold text-deep-blue group-hover:text-ocean-blue transition-colors">
                      {item.title}
                    </h5>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
