/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Mail, ShieldCheck, Heart, Facebook, Instagram, Linkedin, Youtube, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onChangePage?: (page: 'home' | 'packages' | 'about' | 'contact' | 'narmada' | 'blogs' | 'gallery') => void;
}

export default function Footer({ onChangePage }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 5000);
  };

  const handlePageNavigate = (page: 'home' | 'packages' | 'about' | 'contact' | 'narmada' | 'blogs' | 'gallery') => {
    const sectionIds: Record<string, string> = {
      home: 'navbar',
      packages: 'packages',
      narmada: 'narmada-parikrama',
      gallery: 'gallery',
      blogs: 'blogs',
      about: 'about',
      contact: 'contact'
    };

    const targetId = sectionIds[page];
    const element = targetId ? document.getElementById(targetId) : null;

    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      if (onChangePage) {
        onChangePage(page);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="bg-[#141414] text-white pt-24 pb-20 relative overflow-hidden border-t border-white/5">
      
      {/* Decorative colored top border bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-600 via-yellow-500 to-orange-500 opacity-80" />

      {/* Visual background ambient details */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-rose-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-64 h-64 bg-rose-600/5 rounded-full blur-2xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-16 relative z-10 pb-12">
        
        {/* Top Newsletter banner row */}
        <div id="footer-newsletter-banner" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/[0.03] p-6 md:p-10 rounded-3xl border border-white/5">
          <div className="lg:col-span-6 space-y-2">
            <span className="text-[10px] text-yellow-500 font-mono font-bold uppercase tracking-widest block">Dosti Elite Club</span>
            <h4 className="font-serif text-xl md:text-2xl font-bold tracking-tight">Subscribe to Exclusive Luxury Travel Deals</h4>
            <p className="text-xs text-blue-200/60 leading-relaxed">
              Join over 5,000+ travel enthusiasts and receive pristine, off-beat tour itineraries and early bird packages straight to your inbox.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div id="footer-newsletter-success" className="bg-green-500/10 border border-green-500/30 rounded-2xl p-4 text-center text-green-400 text-xs font-bold uppercase tracking-wider animate-fade-in">
                🎉 Welcome to the club! Check your inbox shortly.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2.5">
                <input
                  id="footer-input-newsletter"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white placeholder-gray-400 px-4 py-3 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-rose-600 transition-all font-medium"
                />
                <button
                  id="btn-footer-subscribe"
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs tracking-wider uppercase transition-all shadow-md flex items-center gap-1 cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 5-Column Directory links */}
        <div id="footer-links-grid" className="grid grid-cols-2 lg:grid-cols-12 gap-8 text-xs">
          
          {/* Brand Col */}
          <div id="footer-col-brand" className="space-y-4 col-span-2 lg:col-span-3">
            <div className="flex items-center gap-2 group cursor-pointer" onClick={() => handlePageNavigate('home')}>
              <Logo size="sm" scrolled={false} className="group-hover:scale-105 transition-transform duration-300" />
              <h5 className="font-serif text-base font-bold text-white tracking-tight">Dosti Tours</h5>
            </div>
            
            <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
              Authorized premium travel organizers since 2016. Sourcing verified five-star hotels, safe private SUV transits, and queue-free pilgrimage darshans.
            </p>

            <div className="flex items-center gap-2.5 pt-2 text-yellow-500">
              <ShieldCheck className="w-4 h-4 fill-yellow-500/10" />
              <span className="text-[10px] font-mono tracking-wider font-bold uppercase">Govt. Certified Operator</span>
            </div>
          </div>

          {/* Column: Group Tours: Domestic */}
          <div id="footer-col-domestic" className="space-y-4 col-span-1 lg:col-span-2">
            <h6 className="font-serif text-sm font-bold tracking-tight text-white">Group Tours: Domestic</h6>
            <div className="flex flex-col gap-2.5 text-gray-400 font-medium">
              <button onClick={() => handlePageNavigate('packages')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Kashmir Scenic
              </button>
              <button onClick={() => handlePageNavigate('packages')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Himachal Meadows
              </button>
              <button onClick={() => handlePageNavigate('packages')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Kerala Hills & Waters
              </button>
              <button onClick={() => handlePageNavigate('packages')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Tamil Nadu Spiritual
              </button>
              <button onClick={() => handlePageNavigate('packages')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Ladakh SUV Roadtrip
              </button>
              <button onClick={() => handlePageNavigate('packages')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Sikkim Snowpeaks
              </button>
            </div>
          </div>

          {/* Column: Northeast Special */}
          <div id="footer-col-northeast" className="space-y-4 col-span-1 lg:col-span-2">
            <h6 className="font-serif text-sm font-bold tracking-tight text-white">Northeast Special</h6>
            <div className="flex flex-col gap-2.5 text-gray-400 font-medium">
              <button onClick={() => handlePageNavigate('home')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Assam & Meghalaya
              </button>
              <button onClick={() => handlePageNavigate('home')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Sikkim Pristine
              </button>
              <button onClick={() => handlePageNavigate('home')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Nagaland Culture
              </button>
              <button onClick={() => handlePageNavigate('home')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Glimpse of 7 Sisters
              </button>
            </div>
          </div>

          {/* Column: International */}
          <div id="footer-col-international" className="space-y-4 col-span-1 lg:col-span-2">
            <h6 className="font-serif text-sm font-bold tracking-tight text-white">International</h6>
            <div className="flex flex-col gap-2.5 text-gray-400 font-medium">
              <button onClick={() => handlePageNavigate('packages')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Scenic Europe
              </button>
              <button onClick={() => handlePageNavigate('packages')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Southeast Asia
              </button>
              <button onClick={() => handlePageNavigate('packages')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Dubai Skylines
              </button>
              <button onClick={() => handlePageNavigate('packages')} className="text-left hover:text-white transition-colors cursor-pointer flex items-center">
                <span className="text-rose-600 mr-1 font-bold font-mono">&gt;</span> Maldives Lagoons
              </button>
            </div>
          </div>

          {/* Column: Quick Links & Contact */}
          <div id="footer-col-contact" className="space-y-4 col-span-1 lg:col-span-3">
            <h6 className="font-serif text-sm font-bold tracking-tight text-white">Contact & Quick Links</h6>
            <div className="flex flex-col gap-2 text-gray-400 font-medium">
              <span className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-rose-600 flex-shrink-0 pt-0.5" />
                <span>Thane HQ: Shop 4, Shreeji Arcade, Thane West, Mumbai</span>
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>+91 98332 99110</span>
              </span>
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>info@dostitours.com</span>
              </span>
              <div className="pt-2 flex flex-col gap-1 text-[11px] text-gray-500">
                <button onClick={() => handlePageNavigate('about')} className="text-left hover:text-white">About Us</button>
                <button onClick={() => handlePageNavigate('blogs')} className="text-left hover:text-white">Blogs</button>
                <button onClick={() => handlePageNavigate('contact')} className="text-left hover:text-white">Contact</button>
              </div>
            </div>
          </div>

        </div>

        {/* Center horizontal divider line with Cursive Logo in the middle */}
        <div className="flex items-center justify-between gap-6 w-full max-w-5xl mx-auto pt-8">
          <div className="h-[1px] bg-white/10 flex-1" />
          
          {/* Centered Dosti Tours Logo */}
          <div className="flex flex-col items-center text-center select-none shrink-0 relative px-6 py-2">
            <span 
              className="font-cursive text-white text-4xl md:text-5xl font-normal tracking-wide drop-shadow-md leading-none"
              style={{ fontFamily: '"Yellowtail", "Caveat", cursive' }}
            >
              Dosti
            </span>
            <span className="font-sans text-[11px] md:text-xs font-black uppercase tracking-[0.25em] text-[#FFD338] leading-none mt-2">
              tours
            </span>
          </div>
          
          <div className="h-[1px] bg-white/10 flex-1" />
        </div>

        {/* Centered Social icons in circles */}
        <div className="flex items-center justify-center gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-white hover:text-rose-600 hover:bg-white/[0.08] transition-all cursor-pointer shadow-md" aria-label="Facebook link">
            <Facebook className="w-4.5 h-4.5 fill-current" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-white hover:text-rose-600 hover:bg-white/[0.08] transition-all cursor-pointer shadow-md" aria-label="Instagram link">
            <Instagram className="w-4.5 h-4.5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-white hover:text-rose-600 hover:bg-white/[0.08] transition-all cursor-pointer shadow-md" aria-label="Linkedin link">
            <Linkedin className="w-4.5 h-4.5 fill-current" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-white hover:text-rose-600 hover:bg-white/[0.08] transition-all cursor-pointer shadow-md" aria-label="Youtube link">
            <Youtube className="w-4.5 h-4.5 fill-current" />
          </a>
        </div>

        {/* Centered email link */}
        <div className="text-center">
          <a 
            href="mailto:info@dostitours.com" 
            className="text-rose-600 hover:text-rose-500 font-serif text-[14px] font-bold italic tracking-wider transition-colors cursor-pointer inline-block"
          >
            info@dostitours.com
          </a>
        </div>

        {/* Copyright notice and legal seal */}
        <div className="text-center space-y-2 relative z-10 pb-8">
          <p className="text-[11px] text-gray-400 font-sans tracking-wide">
            © 2025 <span className="text-rose-600 font-extrabold hover:underline cursor-pointer">Dosti Tours</span>. All Rights Reserved.
          </p>
          <p className="font-mono text-[9px] text-white/20 tracking-wider">
            REGD GSTIN: 23AABCD1234F1Z0 | Jabalpur - Mumbai - Srinagar Offices
          </p>
        </div>

      </div>

      {/* World monuments silhouette SVG background at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 w-full pointer-events-none select-none z-0 overflow-hidden h-44 md:h-56 opacity-35">
        <svg
          viewBox="0 0 1200 120"
          fill="currentColor"
          className="w-full h-full text-white/30"
          preserveAspectRatio="none"
        >
          {/* Flying airplane on left */}
          <path d="M 80,45 L 105,38 L 103,34 L 88,41 L 82,32 L 80,33 L 84,41 L 76,43 L 73,39 L 71,40 L 74,45 Z" />
          
          {/* Pyramids */}
          <polygon points="120,120 150,85 180,120" />
          <polygon points="160,120 190,75 220,120" />
          <polygon points="200,120 220,95 240,120" />
          
          {/* Torii Gate */}
          <rect x="260" y="100" width="4" height="20" />
          <rect x="280" y="100" width="4" height="20" />
          <rect x="254" y="96" width="36" height="4" />
          <rect x="250" y="90" width="44" height="4" />
          
          {/* Taj Mahal */}
          <rect x="340" y="100" width="28" height="20" />
          <path d="M 344,100 C 344,88 364,88 364,100 Z" />
          <rect x="353" y="82" width="2" height="6" />
          <circle cx="354" cy="80" r="1.5" />
          <path d="M 341,100 C 341,94 347,94 347,100 Z" />
          <path d="M 361,100 C 361,94 367,94 367,100 Z" />
          <rect x="330" y="85" width="3" height="35" />
          <rect x="329" y="82" width="5" height="3" />
          <rect x="375" y="85" width="3" height="35" />
          <rect x="374" y="82" width="5" height="3" />
          
          {/* Dutch Windmill */}
          <path d="M 410,120 L 418,95 L 432,95 L 440,120 Z" />
          <circle cx="425" cy="100" r="2" />
          <line x1="425" y1="100" x2="405" y2="90" stroke="currentColor" strokeWidth="1.5" />
          <line x1="425" y1="100" x2="445" y2="110" stroke="currentColor" strokeWidth="1.5" />
          <line x1="425" y1="100" x2="415" y2="120" stroke="currentColor" strokeWidth="1.5" />
          <line x1="425" y1="100" x2="435" y2="80" stroke="currentColor" strokeWidth="1.5" />

          {/* Leaning Tower of Pisa */}
          <g transform="rotate(-6, 500, 120)">
            <rect x="490" y="65" width="24" height="55" rx="1" />
            <line x1="490" y1="75" x2="514" y2="75" stroke="currentColor" strokeWidth="1" />
            <line x1="490" y1="85" x2="514" y2="85" stroke="currentColor" strokeWidth="1" />
            <line x1="490" y1="95" x2="514" y2="95" stroke="currentColor" strokeWidth="1" />
            <line x1="490" y1="105" x2="514" y2="105" stroke="currentColor" strokeWidth="1" />
            <rect x="495" y="58" width="14" height="7" />
          </g>

          {/* Eiffel Tower */}
          <path d="M 560,120 Q 580,110 580,85 L 583,40 L 585,40 L 588,85 Q 588,110 608,120 L 598,120 Q 584,105 584,120 Z" />
          <line x1="574" y1="98" x2="594" y2="98" stroke="currentColor" strokeWidth="2.5" />
          <line x1="580" y1="75" x2="588" y2="75" stroke="currentColor" strokeWidth="2" />
          <line x1="582" y1="55" x2="586" y2="55" stroke="currentColor" strokeWidth="1.5" />

          {/* Statue of Liberty */}
          <rect x="645" y="110" width="16" height="10" />
          <rect x="648" y="100" width="10" height="10" />
          <path d="M 650,100 L 650,75 C 650,70 656,70 656,75 L 656,100 Z" />
          <line x1="648" y1="80" x2="644" y2="72" stroke="currentColor" strokeWidth="2.5" />
          <line x1="658" y1="80" x2="662" y2="65" stroke="currentColor" strokeWidth="2" />
          <polygon points="660,65 664,65 662,61" />
          <path d="M 649,74 L 657,74" stroke="currentColor" strokeWidth="1.5" />
          <path d="M 651,71 L 655,77" stroke="currentColor" strokeWidth="1" />

          {/* Big Ben */}
          <rect x="700" y="50" width="14" height="70" />
          <polygon points="698,50 716,50 707,35" />
          <circle cx="707" cy="60" r="3.5" />

          {/* Christ the Redeemer */}
          <rect x="760" y="115" width="8" height="5" />
          <path d="M 762,115 L 762,80 L 766,80 L 766,115 Z" />
          <line x1="752" y1="85" x2="776" y2="85" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <circle cx="764" cy="76" r="3.5" />

          {/* Pagoda */}
          <rect x="815" y="110" width="22" height="10" />
          <path d="M 811,110 Q 815,108 817,102 L 835,102 Q 837,108 841,110 Z" />
          <rect x="820" y="96" width="12" height="6" />
          <path d="M 816,96 Q 820,94 822,89 L 830,89 Q 832,94 836,96 Z" />
          <rect x="823" y="85" width="6" height="4" />
          <path d="M 820,85 Q 823,83 824,80 L 828,80 Q 829,83 832,85 Z" />
          <line x1="826" y1="80" x2="826" y2="72" stroke="currentColor" strokeWidth="1.5" />

          {/* Atomium */}
          <line x1="885" y1="120" x2="885" y2="70" stroke="currentColor" strokeWidth="2" />
          <line x1="865" y1="100" x2="905" y2="100" stroke="currentColor" strokeWidth="2" />
          <line x1="870" y1="85" x2="900" y2="115" stroke="currentColor" strokeWidth="1.5" />
          <line x1="870" y1="115" x2="900" y2="85" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="885" cy="70" r="5" />
          <circle cx="885" cy="120" r="5" />
          <circle cx="865" cy="100" r="5" />
          <circle cx="905" cy="100" r="5" />
          <circle cx="870" cy="85" r="4" />
          <circle cx="900" cy="115" r="4" />
          <circle cx="870" cy="115" r="4" />
          <circle cx="900" cy="85" r="4" />
          <circle cx="885" cy="95" r="6" />

          {/* Burj Al Arab / Skyscrapers */}
          <path d="M 945,120 L 945,65 Q 965,85 965,120 Z" />
          <line x1="945" y1="65" x2="965" y2="120" stroke="currentColor" strokeWidth="1.5" />
          <line x1="945" y1="80" x2="954" y2="80" stroke="currentColor" strokeWidth="1" />
          <line x1="945" y1="95" x2="959" y2="95" stroke="currentColor" strokeWidth="1" />
          <rect x="980" y="45" width="16" height="75" />
          <rect x="1005" y="30" width="12" height="90" />
          <line x1="1011" y1="30" x2="1011" y2="15" stroke="currentColor" strokeWidth="1" />
          <rect x="1025" y="55" width="20" height="65" />
          
        </svg>
      </div>

    </footer>
  );
}
