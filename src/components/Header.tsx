/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, ShieldAlert, Sparkles, MapPin, ArrowUp, Calendar } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  activePage: 'home' | 'packages' | 'about' | 'contact' | 'narmada' | 'blogs' | 'gallery';
  onChangePage: (page: 'home' | 'packages' | 'about' | 'contact' | 'narmada' | 'blogs' | 'gallery', filterCategory?: string) => void;
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

export default function Header({ activePage, onChangePage, onOpenBooking, onOpenAdmin }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll observer
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (pageId: 'home' | 'packages' | 'about' | 'contact' | 'narmada' | 'blogs' | 'gallery', categoryFilter?: string) => {
    setMobileMenuOpen(false);
    
    // Map page IDs to HTML element IDs for smooth scrolling on home page
    const sectionIds: Record<string, string> = {
      home: 'navbar',
      packages: 'packages',
      narmada: 'narmada-parikrama',
      gallery: 'gallery',
      blogs: 'blogs',
      about: 'about',
      contact: 'contact'
    };

    const targetId = sectionIds[pageId];

    if (activePage === 'home' && targetId) {
      const element = document.getElementById(targetId);
      if (element) {
        // Scroll with offset to account for sticky header
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // If category filter is passed (e.g. International / Domestic), let the Packages component know
        if (categoryFilter) {
          onChangePage('home', categoryFilter);
        }
        return;
      }
    }

    // Fallback: trigger page routing and scroll to top
    onChangePage(pageId, categoryFilter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-slate-100 text-deep-blue'
            : 'bg-transparent py-4 text-white'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          
          {/* Brand Logo & Slogan */}
          <div 
            id="header-logo-container"
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <Logo scrolled={scrolled} size="md" className="group-hover:scale-105 transition-transform duration-300" />
            <div>
              <h1 className={`font-serif text-lg md:text-xl font-black tracking-tight leading-none transition-colors duration-300 ${
                scrolled ? 'text-deep-blue' : 'text-white'
              }`}>
                DOSTI <span className="text-gold">TOUR & TRAVELS</span>
              </h1>
              <span className={`text-[9px] font-mono tracking-widest uppercase block mt-1 transition-colors duration-300 ${
                scrolled ? 'text-gray-500' : 'text-gold'
              }`}>
                Luxury Journey Planners
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link Menu */}
          <nav id="desktop-nav" className={`hidden lg:flex items-center gap-5 text-[12px] font-bold uppercase tracking-wider transition-colors duration-300 ${
            scrolled ? 'text-gray-700' : 'text-white/90'
          }`}>
            <button 
              id="nav-home"
              onClick={() => handleNavClick('home')} 
              className={`transition-colors py-1 cursor-pointer border-b-2 ${
                activePage === 'home' 
                  ? 'border-gold text-gold font-extrabold' 
                  : 'border-transparent ' + (scrolled ? 'hover:text-ocean-blue' : 'hover:text-gold')
              }`}
            >
              Home
            </button>
            <button 
              id="nav-packages"
              onClick={() => handleNavClick('packages')} 
              className={`transition-colors py-1 cursor-pointer border-b-2 ${
                activePage === 'packages' 
                  ? 'border-gold text-gold font-extrabold' 
                  : 'border-transparent ' + (scrolled ? 'hover:text-ocean-blue' : 'hover:text-gold')
              }`}
            >
              Packages
            </button>
            <button 
              id="nav-narmada"
              onClick={() => handleNavClick('narmada')} 
              className={`transition-colors py-1 flex items-center gap-1 cursor-pointer font-extrabold animate-pulse border-b-2 ${
                activePage === 'narmada'
                  ? 'border-gold text-gold'
                  : 'border-transparent ' + (scrolled ? 'text-rose-600 hover:text-rose-800' : 'text-yellow-300 hover:text-white')
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 fill-current" /> Narmada Parikrama
            </button>
            <button 
              id="nav-gallery"
              onClick={() => handleNavClick('gallery')} 
              className={`transition-colors py-1 cursor-pointer border-b-2 ${
                activePage === 'gallery' 
                  ? 'border-gold text-gold font-extrabold' 
                  : 'border-transparent ' + (scrolled ? 'hover:text-ocean-blue' : 'hover:text-gold')
              }`}
            >
              Gallery
            </button>
            <button 
              id="nav-blogs"
              onClick={() => handleNavClick('blogs')} 
              className={`transition-colors py-1 cursor-pointer border-b-2 ${
                activePage === 'blogs' 
                  ? 'border-gold text-gold font-extrabold' 
                  : 'border-transparent ' + (scrolled ? 'hover:text-ocean-blue' : 'hover:text-gold')
              }`}
            >
              Blogs
            </button>
            <button 
              id="nav-about"
              onClick={() => handleNavClick('about')} 
              className={`transition-colors py-1 cursor-pointer border-b-2 ${
                activePage === 'about' 
                  ? 'border-gold text-gold font-extrabold' 
                  : 'border-transparent ' + (scrolled ? 'hover:text-ocean-blue' : 'hover:text-gold')
              }`}
            >
              About
            </button>
            <button 
              id="nav-contact"
              onClick={() => handleNavClick('contact')} 
              className={`transition-colors py-1 cursor-pointer border-b-2 ${
                activePage === 'contact' 
                  ? 'border-gold text-gold font-extrabold' 
                  : 'border-transparent ' + (scrolled ? 'hover:text-ocean-blue' : 'hover:text-gold')
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Quick Actions (Call, Admin Toggle, Booking Modal Trigger) */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Operator Login Quick Trigger */}
            <button
              id="btn-admin-console"
              onClick={onOpenAdmin}
              className={`p-2 rounded-xl transition-all ${
                scrolled ? 'text-gray-500 hover:text-ocean-blue hover:bg-slate-100' : 'text-blue-200 hover:text-gold hover:bg-white/5'
              }`}
              title="Agent Back-Office Console"
            >
              <ShieldAlert className="w-4 h-4" />
            </button>

            {/* Premium Click to Call (using real number from PDF) */}
            <a 
              id="link-header-call"
              href="tel:+919594880123" 
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                scrolled ? 'bg-slate-100 hover:bg-slate-200 text-deep-blue' : 'bg-white/10 hover:bg-white/15 text-white'
              }`}
            >
              <Phone className={`w-3.5 h-3.5 ${scrolled ? 'text-ocean-blue' : 'text-gold'}`} />
              <span>+91 95948 80123</span>
            </a>

            {/* Call To Action Book Now */}
            <button
              id="btn-header-book"
              onClick={onOpenBooking}
              className={`px-4 py-2 rounded-xl font-extrabold text-xs tracking-wider uppercase transition-all shadow-lg active:scale-95 cursor-pointer ${
                scrolled 
                  ? 'bg-deep-blue hover:bg-blue-900 text-white shadow-deep-blue/10' 
                  : 'bg-gold hover:bg-amber-500 text-deep-blue shadow-gold/20'
              }`}
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Icon Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="btn-mobile-admin"
              onClick={onOpenAdmin}
              className={`p-2 rounded-lg ${scrolled ? 'text-deep-blue hover:text-ocean-blue' : 'text-white hover:text-gold'}`}
              title="Admin Back Office"
            >
              <ShieldAlert className="w-5 h-5" />
            </button>
            <button
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 transition-colors ${scrolled ? 'text-deep-blue hover:text-ocean-blue' : 'text-white hover:text-gold'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Side Action Shortcuts */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3 items-end">
        
        {/* Scroll to top button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-10 h-10 bg-white border-[2.5px] border-[#FF4D4D] rounded-full shadow-md hover:bg-red-50 transition-all flex items-center justify-center text-[#FF4D4D] mr-1"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          {/* Plan Your Trip Button */}
          <button
            onClick={onOpenBooking}
            className="px-5 py-2.5 bg-[#FF4D4D] hover:bg-[#ff3333] text-white rounded-full shadow-lg transition-all flex items-center gap-2 text-sm font-bold tracking-wide cursor-pointer"
          >
            <Calendar className="w-4 h-4" /> Plan Your Trip
          </button>

          {/* WhatsApp Floating Chat */}
          <a
            href="https://wa.me/919594880123"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-[#12C85D] hover:bg-[#10b353] text-white rounded-full shadow-lg transition-all hover:scale-110 flex items-center justify-center border border-white/20"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-6 h-6 fill-current" />
          </a>
        </div>
      </div>

      {/* Mobile Drawer Menu Layer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-blue-950/95 z-30 flex flex-col justify-center items-center text-center p-6 lg:hidden animate-fade-in">
          <div className="space-y-4 text-lg font-serif font-bold text-white uppercase tracking-wider flex flex-col">
            <button 
              onClick={() => handleNavClick('home')} 
              className={`py-2 cursor-pointer ${activePage === 'home' ? 'text-yellow-400 font-extrabold' : 'hover:text-yellow-400'}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick('packages')} 
              className={`py-2 cursor-pointer ${activePage === 'packages' ? 'text-yellow-400 font-extrabold' : 'hover:text-yellow-400'}`}
            >
              Packages
            </button>
            <button 
              onClick={() => handleNavClick('narmada')} 
              className={`py-2 flex items-center justify-center gap-1.5 cursor-pointer font-extrabold ${activePage === 'narmada' ? 'text-yellow-400' : 'text-yellow-300'}`}
            >
              <Sparkles className="w-4 h-4 fill-yellow-400 animate-pulse" /> Narmada Parikrama
            </button>
            <button 
              onClick={() => handleNavClick('gallery')} 
              className={`py-2 cursor-pointer ${activePage === 'gallery' ? 'text-yellow-400 font-extrabold' : 'hover:text-yellow-400'}`}
            >
              Gallery
            </button>
            <button 
              onClick={() => handleNavClick('blogs')} 
              className={`py-2 cursor-pointer ${activePage === 'blogs' ? 'text-yellow-400 font-extrabold' : 'hover:text-yellow-400'}`}
            >
              Blogs
            </button>
            <button 
              onClick={() => handleNavClick('about')} 
              className={`py-2 cursor-pointer ${activePage === 'about' ? 'text-yellow-400 font-extrabold' : 'hover:text-yellow-400'}`}
            >
              About
            </button>
            <button 
              onClick={() => handleNavClick('contact')} 
              className={`py-2 cursor-pointer ${activePage === 'contact' ? 'text-yellow-400 font-extrabold' : 'hover:text-yellow-400'}`}
            >
              Contact
            </button>

            <div className="pt-8 space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full px-6 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-[#0A2E5D] font-extrabold text-sm tracking-wider uppercase shadow-lg shadow-yellow-500/20 block cursor-pointer"
              >
                Book Now
              </button>
              
              <a
                href="tel:+919594880123"
                className="block text-xs font-mono text-gray-300 hover:text-white"
              >
                Call: +91 95948 80123 / 88282 24121
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
