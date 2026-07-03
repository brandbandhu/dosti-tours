/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Globe, MapPin, Navigation, Star, CloudSun } from 'lucide-react';

interface GlobePin {
  id: string;
  name: string;
  lat: number;
  lng: number;
  x: number;
  y: number;
  price: string;
  weather: string;
}

// Convert coordinates to exact percentages (from 0 to 100) inside the 480x480 container
// This makes sure the pins sit directly and beautifully on our high-tech radar screen!
const GLOBE_PINS: GlobePin[] = [
  { id: 'p1', name: 'Kashmir', lat: 34.08, lng: 74.79, x: 54, y: 34, price: '₹24,999', weather: '16°C Sunny' },
  { id: 'p2', name: 'Ladakh', lat: 34.15, lng: 77.57, x: 62, y: 30, price: '₹34,999', weather: '12°C Calm' },
  { id: 'p3', name: 'Kerala', lat: 10.85, lng: 76.27, x: 56, y: 72, price: '₹18,999', weather: '28°C Rainy' },
  { id: 'p4', name: 'Dubai', lat: 25.20, lng: 55.27, x: 26, y: 46, price: '₹49,999', weather: '34°C Hot' },
  { id: 'p5', name: 'Bali', lat: -8.40, lng: 115.18, x: 76, y: 78, price: '₹44,999', weather: '27°C Humid' },
  { id: 'p6', name: 'Switzerland', lat: 46.81, lng: 8.22, x: 20, y: 24, price: '₹139,999', weather: '14°C Snowy' },
];

export default function InteractiveGlobe() {
  const [activePin, setActivePin] = useState<GlobePin | null>(GLOBE_PINS[0]);
  const [rotation, setRotation] = useState(0);

  // Auto-rotate effect for secondary lines
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.4) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      id="interactive-globe" 
      className="relative flex flex-col items-center justify-center text-white p-6 md:p-12 rounded-[40px] overflow-hidden border border-white/10 shadow-2xl transition-all duration-300"
      style={{
        backgroundImage: "linear-gradient(to bottom, rgba(8, 22, 48, 0.94), rgba(3, 11, 26, 0.97)), url('https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1920&q=100')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Dynamic Keyframe style sheet injected directly to guarantee compatibility */}
      <style>{`
        @keyframes radarSweep {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes targetPing {
          0% { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes flightDash {
          to { stroke-dashoffset: -40; }
        }
        .radar-sweep-effect {
          animation: radarSweep 6s linear infinite;
        }
        .target-pulsing-glow {
          animation: targetPing 2s cubic-bezier(0.25, 0, 0, 1) infinite;
        }
      `}</style>

      {/* Background Starry Glows */}
      <div className="absolute inset-0 opacity-50 pointer-events-none">
        <div className="absolute top-12 left-12 w-80 h-80 rounded-full bg-blue-600/15 blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-12 right-12 w-96 h-96 rounded-full bg-rose-600/10 blur-3xl animate-pulse" style={{ animationDuration: '12s' }} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 w-full max-w-6xl relative z-10 items-center">
        
        {/* Left Side: Text Area */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-500/15 border border-yellow-500/30 rounded-full text-yellow-400 text-xs font-mono tracking-wider uppercase">
            <Star className="w-3.5 h-3.5 fill-current animate-spin" style={{ animationDuration: '10s' }} /> Live Interactive World Map
          </div>
          
          <h3 className="text-3xl md:text-5xl font-serif text-white tracking-tight leading-tight font-black">
            Our Luxury Coordinates & Sacred Confluences
          </h3>
          
          <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
            Click on any active coordinate pin on our interactive digital radar map to preview current starting fares, live local temperatures, and signature experiences.
          </p>

          {/* Active Detail Display Card */}
          {activePin && (
            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-2xl space-y-4 transition-all duration-300 hover:scale-[1.02]">
              <div className="flex justify-between items-center">
                <span className="font-serif text-xl font-bold text-white">{activePin.name}</span>
                <span className="text-[10px] bg-yellow-400 text-blue-950 font-black px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                  Verified Route
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/10">
                <div>
                  <span className="text-[9px] text-gray-400 block uppercase tracking-widest font-mono font-bold">Starting Fare</span>
                  <span className="text-lg font-black text-yellow-400">{activePin.price}</span>
                </div>
                <div>
                  <span className="text-[9px] text-gray-400 block uppercase tracking-widest font-mono font-bold">Live Weather</span>
                  <div className="flex items-center gap-1.5 text-sm text-gray-200 mt-0.5">
                    <CloudSun className="w-4 h-4 text-blue-300" />
                    <span className="font-semibold">{activePin.weather}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-[10px] text-gray-300 flex items-center gap-2 pt-1 font-mono">
                <Navigation className="w-3.5 h-3.5 text-blue-400 rotate-45 animate-pulse" />
                <span>LAT: {activePin.lat}°N | LNG: {activePin.lng}°E — Pre-Approved Private Transit</span>
              </div>
            </div>
          )}

          {/* Quick List Button Selectors */}
          <div className="flex flex-wrap gap-2 pt-2">
            {GLOBE_PINS.map((pin) => (
              <button
                key={pin.id}
                onClick={() => setActivePin(pin)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer active:scale-95 ${
                  activePin?.id === pin.id
                    ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 border border-rose-500'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/5'
                }`}
              >
                {pin.name}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: High-Tech Radar Globe Visualization Area */}
        <div className="lg:col-span-7 flex justify-center items-center relative py-6">
          <div className="relative w-[300px] h-[300px] md:w-[480px] md:h-[480px] rounded-full flex items-center justify-center bg-blue-950/10 backdrop-blur-sm border border-white/5 shadow-inner">
            
            {/* 1. Outer Rotating Atmosphere dashed ring */}
            <div 
              className="absolute inset-0 rounded-full border border-dashed border-blue-500/20"
              style={{ transform: `rotate(${rotation}deg)` }}
            />
            
            {/* 2. Middle Rotating Double lines ring */}
            <div 
              className="absolute inset-4 rounded-full border border-double border-white/10"
              style={{ transform: `rotate(${-rotation * 1.5}deg)` }}
            />

            {/* 3. Glowing Radar Globe Backdrop Circle */}
            <div className="absolute w-[82%] h-[82%] rounded-full bg-radial from-[#154685]/30 via-[#0a1b35]/80 to-[#020a16] border border-white/10 shadow-[0_0_50px_rgba(30,144,255,0.25)] overflow-hidden">
              
              {/* Radar Coordinate Grid Circles (Concentric Rings) */}
              <svg className="w-full h-full opacity-40" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="0.5" strokeDasharray="2 2" />
                <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="0.5" strokeDasharray="2 2" />
                <circle cx="50" cy="50" r="15" fill="none" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="0.5" />
                
                {/* Crosshairs Lines */}
                <line x1="5" y1="50" x2="95" y2="50" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                <line x1="50" y1="5" x2="50" y2="95" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                
                {/* Simulated curved flight trajectories */}
                <path d="M 20,40 Q 50,15 80,40" fill="none" stroke="#F4B400" strokeWidth="0.6" strokeDasharray="3 3" />
                <path d="M 30,70 Q 50,45 70,20" fill="none" stroke="#0E6EFF" strokeWidth="0.8" />
                <path d="M 15,60 Q 50,85 85,60" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.5" />
              </svg>
            </div>

            {/* 4. Buttery-Smooth Conic Radar Sweep Layer */}
            <div 
              className="absolute w-[82%] h-[82%] rounded-full pointer-events-none overflow-hidden z-20 radar-sweep-effect"
            >
              {/* Sweeper sharp sweep line */}
              <div className="absolute top-1/2 left-1/2 w-1/2 h-[2px] bg-gradient-to-r from-blue-400 to-transparent origin-left -translate-y-1/2 shadow-[0_0_12px_#3b82f6]" />
              {/* Sweeper fading glow tail sector */}
              <div 
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg at 50% 50%, rgba(59, 130, 246, 0.22) 0deg, rgba(59, 130, 246, 0.06) 90deg, transparent 180deg, transparent 360deg)',
                  transform: 'rotate(-90deg)' // trails elegantly behind the sweep line
                }}
              />
            </div>

            {/* 5. Interactive Coordinate Targets (Pins) Layer */}
            <div className="absolute inset-0 w-full h-full z-30">
              {GLOBE_PINS.map((pin) => {
                const isActive = activePin?.id === pin.id;
                return (
                  <div
                    key={pin.id}
                    className="absolute cursor-pointer transition-all duration-300 hover:scale-125 group"
                    style={{
                      left: `${pin.x}%`,
                      top: `${pin.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    onClick={() => setActivePin(pin)}
                  >
                    <div className="relative flex items-center justify-center">
                      
                      {/* Active target continuous radar expansion ring */}
                      {isActive && (
                        <div className="absolute w-12 h-12 rounded-full bg-yellow-400/30 target-pulsing-glow pointer-events-none" />
                      )}

                      {/* Radar Blip Target Pin */}
                      <div className={`p-1.5 rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'bg-yellow-400 text-blue-950 border-white scale-125 shadow-[0_0_15px_#f59e0b]'
                          : 'bg-blue-600/80 text-white border-blue-400/40 group-hover:bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]'
                      }`}>
                        <MapPin className="w-3.5 h-3.5 fill-current" />
                      </div>

                      {/* Floating tooltip target label on hover */}
                      <div className="absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-transform origin-bottom duration-200 z-50 bg-blue-950/95 backdrop-blur-md text-white border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-black whitespace-nowrap shadow-2xl">
                        <span className="text-yellow-400 font-mono tracking-widest uppercase block text-[8px] mb-0.5">TARGET ACTIVE</span>
                        {pin.name} ({pin.price})
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
