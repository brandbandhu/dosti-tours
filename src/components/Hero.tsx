/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { Search, Calendar, Landmark, MapPin, Users, Flame, Sparkles } from 'lucide-react';

interface HeroProps {
  onSearch: (filters: { destination: string; duration: string; budget: string; date: string }) => void;
}

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1920&q=85', // Kashmir Valley
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=85', // Alpine Waterways
  'https://images.unsplash.com/photo-1561361513-2d000a50f0db?auto=format&fit=crop&w=1920&q=85', // Ganges Aarti Ghat
];

export default function Hero({ onSearch }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('');
  const [budget, setBudget] = useState('');
  const [date, setDate] = useState('');
  const [triggerPlane, setTriggerPlane] = useState(false);

  // Background Slider effect
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, []);

  const handleFormSearch = (e: FormEvent) => {
    e.preventDefault();
    // Trigger animated airplane flying
    setTriggerPlane(true);
    setTimeout(() => {
      setTriggerPlane(false);
    }, 3000);

    onSearch({ destination, duration, budget, date });
    
    // Smooth scroll to packages section after a tiny delay
    setTimeout(() => {
      const element = document.getElementById('packages');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 800);
  };

  return (
    <div id="hero" className="relative w-full h-[95vh] md:h-[100vh] overflow-hidden flex items-center justify-center bg-deep-blue">
      
      {/* Background Slideshow Layer */}
      {HERO_IMAGES.map((imgUrl, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${
            currentSlide === idx ? 'opacity-40 scale-100' : 'opacity-0 scale-105'
          } transform duration-[6000ms]`}
        >
          <img
            src={imgUrl}
            alt="Dosti Premium Destinations"
            className="w-full h-full object-cover select-none"
          />
        </div>
      ))}

      {/* Cinematic Vignette & Color Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-deep-blue via-deep-blue/45 to-deep-blue/30" />

      {/* Dynamic Animated Ribbon - Journey Trail */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden select-none">
        <svg 
          className="absolute w-full h-full opacity-65 animate-float-ribbon"
          viewBox="0 0 1440 800" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {/* Main Thick Golden Ribbon */}
          <path
            d="M -100,500 Q 250,200 600,450 T 1300,300 T 1600,550"
            stroke="url(#heroRibbonGrad)"
            strokeWidth="32"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
            className="drop-shadow-[0_10px_20px_rgba(244,180,0,0.3)]"
          />

          {/* Inner Traveling Dashed Energy Line (creates the flow effect) */}
          <path
            d="M -100,500 Q 250,200 600,450 T 1300,300 T 1600,550"
            stroke="#FFF5C2"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
            className="animate-flowing-path"
          />

          {/* Second parallel accent ribbon for luxury depth */}
          <path
            d="M -80,540 Q 270,240 620,490 T 1320,340 T 1620,590"
            stroke="url(#heroAccentRibbonGrad)"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
            opacity="0.4"
            className="drop-shadow-[0_5px_10px_rgba(14,110,255,0.2)]"
          />

          {/* Sparkly bits gliding along the ribbon! */}
          <g className="animate-pulse">
            <circle cx="250" cy="350" r="6" fill="#FFF" opacity="0.8" className="animate-ping" style={{ animationDuration: '3s' }} />
            <circle cx="600" cy="450" r="4" fill="#F4B400" opacity="0.9" />
            <circle cx="950" cy="320" r="5" fill="#FFF" opacity="0.7" />
          </g>

          <defs>
            <linearGradient id="heroRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFAD12" />
              <stop offset="35%" stopColor="#FFD338" />
              <stop offset="65%" stopColor="#F4B400" />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="heroAccentRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="50%" stopColor="#0E6EFF" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Parallax Floating Clouds Overlay (Decorative SVG) */}
      <div className="absolute inset-x-0 bottom-0 h-48 pointer-events-none z-10 overflow-hidden opacity-30">
        <svg className="w-[200%] h-full fill-deep-blue" viewBox="0 0 1000 100" preserveAspectRatio="none">
          <path className="animate-pulse" style={{ animationDuration: '8s' }} d="M 0 50 Q 250 20 500 50 T 1000 50 L 1000 100 L 0 100 Z" />
          <path className="animate-pulse" style={{ animationDuration: '14s' }} d="M 0 70 Q 250 50 500 70 T 1000 70 L 1000 100 L 0 100 Z" opacity="0.6" />
        </svg>
      </div>

      {/* Main Content Card Container */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 md:px-8 text-center text-white space-y-8 md:space-y-12">
        
        {/* Pitch line */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/10 border border-gold/30 rounded-full text-gold text-xs font-mono tracking-widest uppercase animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 fill-current animate-pulse" /> 
            Welcome to Dosti Tour And Travels
          </div>

          <h2 id="hero-title" className="font-serif text-5xl md:text-7xl font-extrabold tracking-tight leading-tight animate-fade-in drop-shadow-md">
            Travel Beyond <span className="text-gold italic">Dreams</span>
          </h2>
          
          <p id="hero-subtitle" className="max-w-2xl mx-auto text-sm md:text-base text-gray-200/90 leading-relaxed font-sans drop-shadow">
            Discover breathtaking mountain valleys, spiritual confluences, and luxurious tropical escapes customized perfectly for your ultimate family vacation.
          </p>
        </div>

        {/* Large Luxury Search Panel */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Animated Flight Path Airplane Overlay */}
          {triggerPlane && (
            <div className="absolute -top-16 left-0 w-full pointer-events-none z-30">
              <svg className="w-full h-16 overflow-visible" viewBox="0 0 100 20">
                <path id="plane-path" d="M -10,15 C 20,5 80,5 110,15" fill="none" />
                <g>
                  <animateMotion dur="2.2s" repeatCount="1" rotate="auto">
                    <mpath href="#plane-path" />
                  </animateMotion>
                  <text fontSize="8" className="animate-bounce">✈️</text>
                </g>
              </svg>
            </div>
          )}

          <form 
            id="hero-search-form"
            onSubmit={handleFormSearch} 
            className="bg-white/10 backdrop-blur-xl border border-white/20 p-5 md:p-6 rounded-3xl shadow-2xl text-left grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end transition-all duration-300 hover:border-white/30"
          >
            {/* Field: Destination */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-gold uppercase flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Destination
              </label>
              <select
                id="select-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-white/15 hover:bg-white/25 border border-white/10 text-white text-xs font-semibold px-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold transition-all cursor-pointer"
              >
                <option value="" className="text-gray-900 font-sans">Where to go?</option>
                <option value="Kashmir" className="text-gray-900 font-sans">Kashmir (Srinagar)</option>
                <option value="Ladakh" className="text-gray-900 font-sans">Ladakh (Leh)</option>
                <option value="Kerala" className="text-gray-900 font-sans">Kerala Backwaters</option>
                <option value="Narmada" className="text-gray-900 font-sans">Narmada Parikrama</option>
                <option value="Dubai" className="text-gray-900 font-sans">Dubai (Burj Khalifa)</option>
                <option value="Bali" className="text-gray-900 font-sans">Bali (Indonesia)</option>
                <option value="Europe" className="text-gray-900 font-sans">Europe (Switzerland)</option>
              </select>
            </div>

            {/* Field: Duration */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-gold uppercase flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Duration
              </label>
              <select
                id="select-duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-white/15 hover:bg-white/25 border border-white/10 text-white text-xs font-semibold px-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold transition-all cursor-pointer"
              >
                <option value="" className="text-gray-900 font-sans">Any Duration</option>
                <option value="short" className="text-gray-900 font-sans">3 to 5 Days</option>
                <option value="medium" className="text-gray-900 font-sans">6 to 8 Days</option>
                <option value="long" className="text-gray-900 font-sans">9+ Days (Pilgrimage)</option>
              </select>
            </div>

            {/* Field: Budget */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-gold uppercase flex items-center gap-1">
                <Landmark className="w-3 h-3" /> Max Budget
              </label>
              <select
                id="select-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-white/15 hover:bg-white/25 border border-white/10 text-white text-xs font-semibold px-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold transition-all cursor-pointer"
              >
                <option value="" className="text-gray-900 font-sans">Any Budget</option>
                <option value="under_25" className="text-gray-900 font-sans">Under ₹25,000</option>
                <option value="under_50" className="text-gray-900 font-sans">₹25,000 - ₹50,000</option>
                <option value="luxury" className="text-gray-900 font-sans">₹50,000+ (Premium)</option>
              </select>
            </div>

            {/* Field: Travel Date */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-gold uppercase flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Travel Date
              </label>
              <input
                id="input-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white/15 hover:bg-white/25 border border-white/10 text-white text-xs font-semibold px-3 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold transition-all cursor-pointer"
              />
            </div>

            {/* Submit Action */}
            <button
              id="btn-submit-hero-search"
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gold hover:bg-amber-500 text-deep-blue font-extrabold text-xs tracking-wider uppercase transition-all shadow-lg hover:shadow-gold/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" /> Search Tours
            </button>
          </form>

          {/* Prompt Suggestion */}
          <div id="hero-trending-banner" className="flex justify-center items-center gap-2 mt-4 text-[11px] text-gray-300">
            <span className="p-0.5 px-1.5 rounded bg-gold text-deep-blue font-bold text-[9px] uppercase">Trending</span>
            <span>Narmada Parikrama starting from Jabalpur Ghat is booking fast!</span>
          </div>
        </div>

      </div>
    </div>
  );
}
