/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X } from 'lucide-react';

interface TravelVideosProps {}

const TRAVEL_VIDEOS = [
  {
    id: 'v1',
    title: 'Experience the Abundance',
    subtitle: 'Kashmir Valley & Backwaters',
    thumbnail: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1920&q=100',
    videoUrl: 'https://www.youtube.com/embed/P_PqC20S0-k' // beautiful travel vlog template
  },
  {
    id: 'v2',
    title: 'Bali - A Heaven of Earth',
    subtitle: 'Ubud Rice Fields & Sunsets',
    thumbnail: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1920&q=100',
    videoUrl: 'https://www.youtube.com/embed/2b9txgQRIs8'
  },
  {
    id: 'v3',
    title: 'Scenic Himalayan Trek',
    subtitle: 'Leh & Nubra Valley Roadtrip',
    thumbnail: 'https://images.unsplash.com/photo-1581791534721-e59934737c28?auto=format&fit=crop&w=1920&q=100',
    videoUrl: 'https://www.youtube.com/embed/5_Z_8L_6Cig'
  }
];

export default function TravelVideos({}: TravelVideosProps) {
  const [selectedVideoUrl, setSelectedVideoUrl] = useState<string | null>(null);

  return (
    <section id="travel-videos" className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <svg className="w-12 h-3 text-gold/80" viewBox="0 0 48 12" fill="none">
              <path d="M0 6 C8 0, 16 12, 24 6 C32 0, 40 12, 48 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <h3 className="font-serif text-3xl md:text-5xl font-black text-deep-blue tracking-tight">
              Experience the Journey Before You Travel
            </h3>
            <svg className="w-12 h-3 text-gold/80" viewBox="0 0 48 12" fill="none">
              <path d="M0 6 C8 0, 16 12, 24 6 C32 0, 40 12, 48 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-xs md:text-sm text-gray-500 max-w-lg mx-auto">
            Take a visual tour through our pre-vetted luxury destinations and experience the premium travel hospitality.
          </p>
        </div>

        {/* 3 Video Cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TRAVEL_VIDEOS.map((video) => (
            <motion.div
              key={video.id}
              onClick={() => setSelectedVideoUrl(video.videoUrl)}
              className="group cursor-pointer space-y-4 flex flex-col items-center"
              whileHover={{ y: -6 }}
            >
              {/* Thumbnail Container with Play button */}
              <div className="relative h-[220px] w-full rounded-[36px] overflow-hidden shadow-md border border-slate-100 flex items-center justify-center">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-deep-blue/20 group-hover:bg-deep-blue/45 transition-colors duration-300" />

                {/* Pulsing Red Play Button */}
                <div className="w-16 h-16 rounded-full bg-rose-600 group-hover:bg-rose-700 flex items-center justify-center text-white relative z-10 shadow-lg group-hover:scale-110 transition-all duration-300">
                  <Play className="w-6 h-6 fill-current stroke-[2.5] translate-x-0.5" />
                  <div className="absolute inset-0 rounded-full border border-rose-600 animate-ping opacity-60" />
                </div>
              </div>

              {/* Title texts */}
              <div className="text-center space-y-0.5">
                <h4 className="font-serif text-lg font-bold text-deep-blue tracking-tight group-hover:text-rose-600 transition-colors">
                  {video.title}
                </h4>
                <p className="text-xs text-gray-400 font-medium font-sans">
                  {video.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Videos Button */}
        <div className="text-center pt-4">
          <button
            onClick={() => setSelectedVideoUrl(TRAVEL_VIDEOS[0].videoUrl)}
            className="inline-flex items-center justify-center px-10 py-4 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs tracking-wider uppercase rounded-full shadow-lg hover:shadow-rose-600/25 transition-all cursor-pointer active:scale-95"
          >
            View All Videos
          </button>
        </div>

      </div>

      {/* Video Player Modal Overlay */}
      <AnimatePresence>
        {selectedVideoUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedVideoUrl(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-black w-full max-w-4xl rounded-[32px] overflow-hidden shadow-2xl relative border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedVideoUrl(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white hover:bg-white/30 flex items-center justify-center transition-colors z-10 cursor-pointer"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Aspect ratio responsive iframe */}
              <div className="aspect-video w-full">
                <iframe
                  className="w-full h-full border-0"
                  src={selectedVideoUrl}
                  title="Travel Video Player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
