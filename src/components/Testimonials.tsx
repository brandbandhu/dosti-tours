/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { INITIAL_TESTIMONIALS } from '../data';
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const REVIEWS = [
  {
    id: 'r1',
    name: 'Kishorkumar Soni',
    rating: 5,
    text: 'We enjoyed our 8 Nights 9 Days Kerala Kanyakumari tour... special thanks to kiran and kalyani madam. Very nice food arrangement by kiran.'
  },
  {
    id: 'r2',
    name: 'Chandrakant Aade',
    rating: 5,
    text: 'I just had an incredible experience with Dosti Tours on our Leh Ladakh trip! They managed exploring the stunning landscapes of Leh to the breathtaking hills.'
  },
  {
    id: 'r3',
    name: 'Shweta Firake',
    rating: 5,
    text: 'It was a great experience with Dosti tours! They managed everything well as per our conditions !!! very supportive and kind tour operators.'
  }
];

export default function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0);

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-rose-50/40 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Split grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Title and view reviews button */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-serif text-3xl md:text-5xl font-black text-deep-blue tracking-tight leading-tight">
              Real Experiences Shared by Those Who've Travelled With Us
            </h3>
            <p className="text-sm text-gray-500 max-w-md">
              Read real feedback and review highlights from our travelers. Uncompromised luxury planning is our primary signature trait.
            </p>
            <div>
              <button
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs tracking-wider uppercase rounded-full shadow-lg transition-all cursor-pointer active:scale-95"
              >
                View All Reviews
              </button>
            </div>
          </div>

          {/* Right Column: Sliding horizontal reviews deck */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Reviews list container */}
            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[0, 1].map((offset) => {
                  const renderIdx = (activeSlide + offset) % REVIEWS.length;
                  const item = REVIEWS[renderIdx];

                  return (
                    <motion.div
                      key={item.id}
                      layoutId={`review-card-${item.id}`}
                      className="bg-white p-8 rounded-[36px] shadow-sm border border-slate-100 flex flex-col justify-between space-y-6 h-[280px]"
                      whileHover={{ y: -4 }}
                    >
                      <div className="space-y-4">
                        {/* Name and Rating */}
                        <div className="space-y-1">
                          <h4 className="font-serif text-lg font-bold text-deep-blue">
                            {item.name}
                          </h4>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: item.rating }).map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                            ))}
                          </div>
                        </div>

                        {/* Description review text */}
                        <p className="text-xs text-gray-400 font-medium leading-relaxed line-clamp-4">
                          "{item.text}"
                        </p>
                      </div>

                      {/* Read More button link */}
                      <button className="text-rose-600 hover:text-rose-700 font-extrabold text-[11px] tracking-wider uppercase text-left w-fit hover:underline">
                        Read More
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Pagination Controls below reviews */}
            <div className="flex items-center gap-4">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center hover:bg-slate-50 transition-all cursor-pointer active:scale-95"
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="w-5 h-5 text-deep-blue" />
              </button>
              
              <div className="flex items-center gap-1.5">
                {REVIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeSlide === idx ? 'w-6 bg-rose-600' : 'w-2 bg-slate-200'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center hover:bg-slate-50 transition-all cursor-pointer active:scale-95"
                aria-label="Next testimonial"
              >
                <ArrowRight className="w-5 h-5 text-deep-blue" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
