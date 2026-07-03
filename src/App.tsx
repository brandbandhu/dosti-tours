/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BookingForm from './components/BookingForm';
import AdminConsole from './components/AdminConsole';
import Logo from './components/Logo';

// Pages
import Home from './pages/Home';
import PackagesPage from './pages/PackagesPage';
import NarmadaPage from './pages/NarmadaPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BlogsPage from './pages/BlogsPage';
import GalleryPage from './pages/GalleryPage';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [bookingPkgId, setBookingPkgId] = useState<string | null>(null);
  const [adminConsoleOpen, setAdminConsoleOpen] = useState(false);
  const [packageFilter, setPackageFilter] = useState<string | null>(null);
  
  const navigate = useNavigate();

  // Takeoff Loading effect (2.4 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenBooking = (pkgId?: string) => {
    setBookingPkgId(pkgId || 'pkg_narmada_full');
  };

  const handleCloseBooking = () => {
    setBookingPkgId(null);
  };

  const handleOpenAdmin = () => {
    setAdminConsoleOpen(true);
  };

  const handleCloseAdmin = () => {
    setAdminConsoleOpen(false);
  };

  const handleChangePage = (page: 'home' | 'packages' | 'about' | 'contact' | 'narmada' | 'blogs' | 'gallery', filterCategory?: string) => {
    if (filterCategory) {
      setPackageFilter(filterCategory);
    } else if (page !== 'packages') {
      setPackageFilter(null);
    }
    
    // Map page string to route path
    const routeMap = {
      home: '/',
      packages: '/packages',
      about: '/about',
      contact: '/contact',
      narmada: '/narmada',
      blogs: '/blogs',
      gallery: '/gallery'
    };
    navigate(routeMap[page]);
  };

  // Custom Search trigger coming from Hero section
  const handleHeroSearch = (filters: { destination: string; duration: string; budget: string; date: string }) => {
    // Map searched parameters to appropriate package category filters!
    let matchedCategory = '';
    if (filters.destination === 'Narmada') {
      matchedCategory = 'Pilgrimage';
    } else if (filters.destination === 'Dubai' || filters.destination === 'Bali' || filters.destination === 'Europe') {
      matchedCategory = 'International';
    } else if (filters.destination) {
      matchedCategory = 'Domestic';
    }
    handleChangePage('packages', matchedCategory || undefined);
  };

  const handleSelectDestinationFromGrid = (destName: string) => {
    let matchedCategory = 'Domestic';
    if (destName.toLowerCase().includes('narmada') || destName.toLowerCase().includes('char dham')) {
      matchedCategory = 'Pilgrimage';
    } else if (destName.toLowerCase().includes('dubai') || destName.toLowerCase().includes('bali') || destName.toLowerCase().includes('europe') || destName.toLowerCase().includes('singapore') || destName.toLowerCase().includes('thailand')) {
      matchedCategory = 'International';
    }

    handleChangePage('packages', matchedCategory);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-deep-blue text-white flex flex-col items-center justify-center p-6 z-50 overflow-hidden">
        {/* Background ambient stars */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ocean-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

        <div className="max-w-md w-full space-y-8 text-center relative z-10">
          {/* Animated Logo outline */}
          <div className="relative flex justify-center items-center h-32 mb-4">
            <div className="absolute w-28 h-28 rounded-full border border-gold/10 animate-ping" />
            <div className="p-2 rounded-full bg-white/5 border border-white/10 animate-bounce h-32 w-32 flex items-center justify-center">
              <Logo size="lg" scrolled={false} />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-3xl font-extrabold tracking-tight text-white">
              Dosti Tour And Travels
            </h2>
            <span className="text-[10px] text-gold font-mono tracking-widest uppercase block">
              Designing Your Premium Horizons
            </span>
          </div>

          {/* Slogan ticker */}
          <p className="text-xs text-blue-200/60 leading-relaxed font-serif italic max-w-xs mx-auto">
            "Jobs fill your pocket, but adventures fill your soul."
          </p>

          {/* Progress bar simulation */}
          <div className="h-1 w-48 bg-white/10 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-gold rounded-full animate-[progress_2.2s_ease-in-out_forwards]" style={{ width: '100%' }} />
          </div>
        </div>
      </div>
    );
  }

  // To determine active page for the Header, we check current path (Header will also use useLocation internally if needed, but we can pass a best-guess string)
  const currentPath = window.location.pathname;
  let activePage = 'home';
  if (currentPath.includes('packages')) activePage = 'packages';
  if (currentPath.includes('narmada')) activePage = 'narmada';
  if (currentPath.includes('about')) activePage = 'about';
  if (currentPath.includes('contact')) activePage = 'contact';
  if (currentPath.includes('blogs')) activePage = 'blogs';
  if (currentPath.includes('gallery')) activePage = 'gallery';

  return (
    <div className="min-h-screen text-slate-800 bg-deep-blue selection:bg-gold selection:text-deep-blue flex flex-col justify-between">
      
      {/* Header Sticky Navigation with Active Page Tracking */}
      <Header 
        activePage={activePage as any}
        onChangePage={handleChangePage}
        onOpenBooking={() => handleOpenBooking()} 
        onOpenAdmin={handleOpenAdmin}
      />

      {/* Primary Multi-Page Content Router */}
      <main className="bg-white flex-grow">
        <Routes>
          <Route path="/" element={
            <Home 
              handleHeroSearch={handleHeroSearch}
              handleSelectDestinationFromGrid={handleSelectDestinationFromGrid}
              handleOpenBooking={handleOpenBooking}
              packageFilter={packageFilter}
              setPackageFilter={setPackageFilter}
            />
          } />
          <Route path="/packages" element={
            <PackagesPage 
              handleOpenBooking={handleOpenBooking}
              packageFilter={packageFilter}
              setPackageFilter={setPackageFilter}
            />
          } />
          <Route path="/narmada" element={
            <NarmadaPage handleOpenBooking={handleOpenBooking} />
          } />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
      </main>

      {/* Footer credits and social items */}
      <Footer onChangePage={handleChangePage} />

      {/* MODAL: Multi-step booking flow */}
      {bookingPkgId && (
        <BookingForm 
          initialPackageId={bookingPkgId} 
          onClose={handleCloseBooking} 
        />
      )}

      {/* MODAL: Operations Console back office */}
      {adminConsoleOpen && (
        <AdminConsole 
          onClose={handleCloseAdmin} 
        />
      )}

    </div>
  );
}
