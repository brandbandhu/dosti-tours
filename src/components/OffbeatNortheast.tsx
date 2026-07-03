/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';

interface OffbeatNortheastProps {
  onSelectDestination: (name: string) => void;
}

const NORTHEAST_CARDS = [
  {
    id: 'ne_nagaland',
    name: 'Nagaland',
    image: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?auto=format&fit=crop&w=1920&q=100',
    tag: 'Nagaland'
  },
  {
    id: 'ne_assam_meghalaya',
    name: 'Assam & Meghalaya',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1920&q=100',
    tag: 'Assam & Meghalaya'
  },
  {
    id: 'ne_assam',
    name: 'Assam',
    image: 'https://images.unsplash.com/photo-1597561088350-29f95b353a90?auto=format&fit=crop&w=1920&q=100',
    tag: 'Assam'
  },
  {
    id: 'ne_sikkim',
    name: 'Sikkim',
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1920&q=100',
    tag: 'Sikkim'
  }
];

export default function OffbeatNortheast({ onSelectDestination }: OffbeatNortheastProps) {
  return (
    <section id="offbeat-northeast" className="relative bg-[#061833] pb-24 overflow-hidden">
      
      {/* Wave Background Top */}
      <div className="absolute inset-x-0 top-0 h-[600px] w-full z-0 pointer-events-none">
        <svg 
          viewBox="0 0 1440 600" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full preserve-3d"
          preserveAspectRatio="none"
        >
          {/* White top area */}
          <path d="M0,0 L1440,0 L1440,250 C1200,200 900,450 400,250 C200,170 0,350 0,350 Z" fill="#FFFFFF"/>
          {/* Yellow wave area */}
          <path d="M0,350 C200,170 400,250 900,450 C1200,570 1440,400 1440,400 L1440,550 C1100,750 700,500 0,750 Z" fill="#FACC15"/>
        </svg>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 relative z-10 pt-16">
        
        {/* Split Layout: Left Text & Right Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[450px]">
          
          <div className="flex flex-col relative z-20">
            <h3 className="font-serif text-4xl md:text-5xl font-black text-[#061833] tracking-tight leading-snug -mt-32 md:-mt-56">
              Unseen Adventures <br />
              For Young Explorers
            </h3>

            <button
              onClick={() => {
                const el = document.getElementById('packages');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 group text-[#061833] hover:text-black font-extrabold text-sm tracking-wider transition-all duration-300 mt-20 md:mt-28"
            >
              <span className="italic">View Offbeat Tours</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right cinematic banner photo showing a hiker girl */}
          <div className="relative h-[350px] md:h-[450px] rounded-tl-[60px] rounded-tr-[20px] rounded-br-[60px] rounded-bl-[20px] overflow-hidden shadow-2xl border-4 border-white ml-auto w-full max-w-lg z-10">
            <img 
              src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1920&q=100" 
              alt="Young Hiker Explorer" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

        </div>

        {/* Jewels of the Northeast Subsection */}
        <div className="space-y-12 pt-24 mt-16">
          
          {/* Subsection Title with ribbon ornament */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-4">
              <svg className="w-16 h-4 text-[#FACC15]" viewBox="0 0 100 20" fill="currentColor">
                <path d="M100 10 C80 -5, 20 25, 0 10 C20 -5, 80 25, 100 10 Z" />
              </svg>
              <h4 className="font-sans text-2xl md:text-3xl font-bold text-white tracking-wide">
                Jewels of the Northeast Await
              </h4>
              <svg className="w-16 h-4 text-[#FACC15]" viewBox="0 0 100 20" fill="currentColor">
                <path d="M0 10 C20 -5, 80 25, 100 10 C80 -5, 20 25, 0 10 Z" />
              </svg>
            </div>
          </div>

          {/* 4 Portrait Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {NORTHEAST_CARDS.map((card) => (
              <motion.div
                key={card.id}
                onClick={() => onSelectDestination(card.name)}
                className="group relative h-[320px] cursor-pointer flex flex-col justify-end"
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                {/* Image Background with custom mask for cutout */}
                <div 
                  className="absolute inset-0 z-0 bg-slate-200"
                  style={{
                    borderRadius: '24px',
                    maskImage: 'radial-gradient(circle 40px at 100% 100%, transparent 100%, black 100%)',
                    WebkitMaskImage: 'radial-gradient(circle 45px at 100% 100%, transparent 100%, black 100%)'
                  }}
                >
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                </div>

                {/* Pill Location Badge Top Left */}
                <div className="absolute top-4 left-4 bg-white text-[#061833] px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold shadow-md z-10">
                  <MapPin className="w-3.5 h-3.5" />
                  {card.tag}
                </div>

                {/* Arrow Button in the Cutout Area */}
                <div className="absolute bottom-2 right-2 w-10 h-10 rounded-full border border-white/30 flex items-center justify-center z-10 group-hover:border-white transition-colors duration-300">
                  <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Red View All button under the Northeast cards */}
          <div className="text-center pt-8">
            <button
              onClick={() => {
                const el = document.getElementById('packages');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center px-10 py-3 bg-[#FF4D4D] hover:bg-[#ff3333] text-white font-bold tracking-wide rounded-full shadow-lg transition-all cursor-pointer active:scale-95"
            >
              View All Packages
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
