/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Heart, Award, Sparkles, CheckCircle, Flame, ArrowLeft, ArrowRight } from 'lucide-react';

const BELIEF_CARDS = [
  {
    id: 'b1',
    title: 'Quality & Safety',
    desc: 'Driver police checks, pre-vetted highway stays, and routine vehicle sanitation runs.',
    icon: <ShieldCheck className="w-8 h-8 text-rose-600" />
  },
  {
    id: 'b2',
    title: 'Customer Satisfaction',
    desc: 'Uncompromising live support active 24/7 during transit and family-like local guides.',
    icon: <Heart className="w-8 h-8 text-rose-600" />
  },
  {
    id: 'b3',
    title: 'Unmatched Expertise',
    desc: 'Physical authorized travel offices in Thane with deep decade-long custom route design.',
    icon: <Award className="w-8 h-8 text-rose-600" />
  },
  {
    id: 'b4',
    title: 'Commitment to Excellence',
    desc: 'Only 3-star and premium pre-vetted hotels selected to guarantee absolute luxury.',
    icon: <Sparkles className="w-8 h-8 text-rose-600" />
  },
  {
    id: 'b5',
    title: 'Customised Travel',
    desc: 'Zero rigid routes. Flexible family SUV transit packages customized on demand.',
    icon: <Flame className="w-8 h-8 text-rose-600" />
  }
];

export default function WhyChooseUs() {
  const [activeSlide, setActiveSlide] = useState(0);

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % BELIEF_CARDS.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + BELIEF_CARDS.length) % BELIEF_CARDS.length);
  };

  return (
    <section id="why-choose-us" className="py-24 bg-white relative overflow-hidden">
      
      {/* Decorative Golden Ribbon Trail overlay running across the background */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-64 pointer-events-none select-none overflow-hidden opacity-25 z-0">
        <svg 
          className="w-full h-full animate-float-ribbon" 
          viewBox="0 0 1440 256" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M-50,150 Q350,20 700,160 T1450,120"
            stroke="url(#reasonsRibbonGrad)"
            strokeWidth="24"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-50,150 Q350,20 700,160 T1450,120"
            stroke="#FFF5C2"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            className="animate-flowing-path"
          />
          <defs>
            <linearGradient id="reasonsRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFAD12" />
              <stop offset="50%" stopColor="#FFD338" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-3">
            <svg className="w-12 h-3 text-gold/80" viewBox="0 0 48 12" fill="none">
              <path d="M0 6 C8 0, 16 12, 24 6 C32 0, 40 12, 48 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <h3 className="font-serif text-3xl md:text-5xl font-black text-deep-blue tracking-tight">
              Reasons To Believe In Us
            </h3>
            <svg className="w-12 h-3 text-gold/80" viewBox="0 0 48 12" fill="none">
              <path d="M0 6 C8 0, 16 12, 24 6 C32 0, 40 12, 48 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed max-w-lg mx-auto">
            Discover the premium guarantees and dedicated tour leadership that make Dosti Tour and Travels a trustworthy brand.
          </p>
        </div>

        {/* Dynamic sliding cards list */}
        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[0, 1, 2].map((offset) => {
              const renderIdx = (activeSlide + offset) % BELIEF_CARDS.length;
              const item = BELIEF_CARDS[renderIdx];

              return (
                <motion.div
                  key={item.id}
                  layoutId={`belief-card-${item.id}`}
                  className="bg-white p-8 rounded-[36px] shadow-sm hover:shadow-md border border-slate-100 flex flex-col items-center text-center space-y-6 transition-all duration-300 relative z-10"
                  whileHover={{ y: -6 }}
                >
                  {/* Circular Red Badge with Icon */}
                  <div className="w-20 h-20 rounded-full bg-rose-50 border-2 border-rose-100 flex items-center justify-center shadow-inner">
                    {item.icon}
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif text-xl font-bold text-deep-blue tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Slide Indicator Dots and Arrows Row */}
        <div className="flex justify-between items-center max-w-xs mx-auto pt-4">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-slate-50 active:scale-90 transition-all cursor-pointer"
            aria-label="Previous core value"
          >
            <ArrowLeft className="w-4 h-4 text-deep-blue" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {BELIEF_CARDS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeSlide === idx ? 'bg-rose-600 w-6' : 'bg-rose-200 hover:bg-rose-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-slate-50 active:scale-90 transition-all cursor-pointer"
            aria-label="Next core value"
          >
            <ArrowRight className="w-4 h-4 text-deep-blue" />
          </button>
        </div>

      </div>
    </section>
  );
}
