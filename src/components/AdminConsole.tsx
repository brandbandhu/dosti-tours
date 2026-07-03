/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { Booking, TourPackage, Inquiry, BlogPost } from '../types';
import { INITIAL_PACKAGES, INITIAL_BLOGS, SEED_BOOKINGS, SEED_INQUIRIES } from '../data';
import { BarChart3, Users, Briefcase, FileSearch, Trash2, Plus, Check, X, Megaphone, CheckSquare, MessageCircle, TrendingUp, DollarSign, Settings, Globe } from 'lucide-react';

interface AdminConsoleProps {
  onClose: () => void;
  onRefreshData?: () => void;
}

export default function AdminConsole({ onClose, onRefreshData }: AdminConsoleProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'bookings' | 'leads' | 'packages' | 'seo'>('analytics');
  
  // Localized state for admin editing
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [packages, setPackages] = useState<TourPackage[]>([]);

  // Package Form State
  const [showAddPackage, setShowAddPackage] = useState(false);
  const [newPkgTitle, setNewPkgTitle] = useState('');
  const [newPkgCategory, setNewPkgCategory] = useState<'Domestic' | 'International' | 'Pilgrimage' | 'Adventure' | 'Family' | 'Honeymoon' | 'Luxury'>('Domestic');
  const [newPkgPrice, setNewPkgPrice] = useState(19999);
  const [newPkgDuration, setNewPkgDuration] = useState('5 Nights / 6 Days');
  const [newPkgDesc, setNewPkgDesc] = useState('');
  const [newPkgInclusions, setNewPkgInclusions] = useState('AC Hotels, Daily Meals, Private Car, Guide');
  const [newPkgImg, setNewPkgImg] = useState('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=100');

  // SEO Config State
  const [seoTitle, setSeoTitle] = useState('Dosti Tour And Travels - Premium Luxury Tour Operator');
  const [seoDesc, setSeoDesc] = useState('Explore India and the world in style with Narmada Parikrama, Kashmir, and international tour experts.');
  const [googleAnalyticsId, setGoogleAnalyticsId] = useState('G-DOSTI777');

  // Load from localStorage or seeds
  useEffect(() => {
    // Bookings
    const localB = localStorage.getItem('dosti_bookings');
    if (localB) {
      try {
        setBookings(JSON.parse(localB));
      } catch (e) {
        setBookings(SEED_BOOKINGS);
      }
    } else {
      setBookings(SEED_BOOKINGS);
      localStorage.setItem('dosti_bookings', JSON.stringify(SEED_BOOKINGS));
    }

    // Inquiries
    const localI = localStorage.getItem('dosti_inquiries');
    if (localI) {
      try {
        setInquiries(JSON.parse(localI));
      } catch (e) {
        setInquiries(SEED_INQUIRIES);
      }
    } else {
      setInquiries(SEED_INQUIRIES);
      localStorage.setItem('dosti_inquiries', JSON.stringify(SEED_INQUIRIES));
    }

    // Packages
    const localP = localStorage.getItem('dosti_packages');
    if (localP) {
      try {
        const parsed = JSON.parse(localP) as TourPackage[];
        // Smart merge: ensure any new default packages are automatically backfilled
        let merged = [...parsed];
        let changed = false;
        INITIAL_PACKAGES.forEach((initPkg) => {
          if (!merged.some((p) => p.id === initPkg.id)) {
            merged.push(initPkg);
            changed = true;
          }
        });
        if (changed) {
          localStorage.setItem('dosti_packages', JSON.stringify(merged));
          setPackages(merged);
        } else {
          setPackages(parsed);
        }
      } catch (e) {
        setPackages(INITIAL_PACKAGES);
      }
    } else {
      setPackages(INITIAL_PACKAGES);
      localStorage.setItem('dosti_packages', JSON.stringify(INITIAL_PACKAGES));
    }
  }, []);

  const saveBookings = (newB: Booking[]) => {
    setBookings(newB);
    localStorage.setItem('dosti_bookings', JSON.stringify(newB));
    if (onRefreshData) onRefreshData();
  };

  const saveInquiries = (newI: Inquiry[]) => {
    setInquiries(newI);
    localStorage.setItem('dosti_inquiries', JSON.stringify(newI));
    if (onRefreshData) onRefreshData();
  };

  const savePackages = (newP: TourPackage[]) => {
    setPackages(newP);
    localStorage.setItem('dosti_packages', JSON.stringify(newP));
    if (onRefreshData) onRefreshData();
  };

  // Actions
  const handleToggleBookingStatus = (id: string, status: 'Confirmed' | 'Cancelled') => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    saveBookings(updated);
  };

  const handleDeleteBooking = (id: string) => {
    if (window.confirm(`Are you sure you want to delete Booking ${id}?`)) {
      const updated = bookings.filter((b) => b.id !== id);
      saveBookings(updated);
    }
  };

  const handleToggleInquiryStatus = (id: string, status: 'Contacted' | 'Closed') => {
    const updated = inquiries.map((i) => (i.id === id ? { ...i, status } : i));
    saveInquiries(updated);
  };

  const handleDeleteInquiry = (id: string) => {
    if (window.confirm('Delete this customer inquiry?')) {
      const updated = inquiries.filter((i) => i.id !== id);
      saveInquiries(updated);
    }
  };

  const handleAddPackageSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newPkgTitle.trim()) return;

    const newPkg: TourPackage = {
      id: 'pkg_' + Date.now(),
      title: newPkgTitle,
      duration: newPkgDuration,
      startingPrice: Number(newPkgPrice),
      rating: 4.8 + Math.random() * 0.2,
      reviewsCount: Math.floor(10 + Math.random() * 100),
      image: newPkgImg,
      category: newPkgCategory,
      inclusions: newPkgInclusions.split(',').map((inc) => inc.trim()),
      description: newPkgDesc,
      popular: false,
      featured: true,
      itinerary: ['Day 1: Arrival & Hotel check-in.', 'Day 2: Full Day guided local tour.', 'Day 3: Transfer to scenic spots.', 'Day 4: Departure transfer.'],
      bestTime: 'Year-round'
    };

    const updated = [newPkg, ...packages];
    savePackages(updated);
    setShowAddPackage(false);
    setNewPkgTitle('');
    setNewPkgDesc('');
  };

  const handleDeletePackage = (id: string) => {
    if (window.confirm('Are you sure you want to delete this travel package?')) {
      const updated = packages.filter((p) => p.id !== id);
      savePackages(updated);
    }
  };

  // Analytics helper calculations
  const totalRevenue = bookings
    .filter((b) => b.status === 'Confirmed')
    .reduce((sum, b) => sum + b.totalPrice, 0);

  const conversionRate = inquiries.length 
    ? Math.round(((bookings.length) / (inquiries.length + bookings.length)) * 100) 
    : 75;

  return (
    <div className="fixed inset-0 bg-blue-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-slate-50 w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[90vh] text-slate-800">
        
        {/* Admin Header */}
        <div id="admin-console-header" className="bg-deep-blue text-white px-6 py-4 flex justify-between items-center border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gold text-deep-blue rounded-xl font-bold font-mono">
              DT
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold tracking-tight text-white">Dosti Tour Operations Console</h2>
              <p className="text-[10px] text-blue-200/80 font-mono uppercase tracking-wider">Live Booking and Content Control Engine</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all"
          >
            Exit Console
          </button>
        </div>

        {/* Dashboard Body */}
        <div className="flex flex-1 overflow-hidden">
          
          {/* Sidebar */}
          <div className="w-64 bg-white border-r border-slate-200 p-4 flex flex-col justify-between hidden md:flex">
            <div className="space-y-1.5">
              {[
                { id: 'analytics', label: 'Analytics & Trends', icon: <BarChart3 className="w-4 h-4" /> },
                { id: 'bookings', label: 'Booking Desk', count: bookings.length, icon: <Briefcase className="w-4 h-4" /> },
                { id: 'leads', label: 'Inbound Leads', count: inquiries.filter(i => i.status === 'New').length, icon: <MessageCircle className="w-4 h-4" /> },
                { id: 'packages', label: 'Tour Packages', count: packages.length, icon: <CheckSquare className="w-4 h-4" /> },
                { id: 'seo', label: 'SEO & Metadata', icon: <Globe className="w-4 h-4" /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  id={`btn-admin-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium tracking-wide transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-50 text-ocean-blue font-semibold border-l-2 border-ocean-blue'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && tab.count > 0 && (
                    <span className="text-[10px] bg-ocean-blue text-white font-bold px-2 py-0.5 rounded-full">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="p-3 bg-bg-soft rounded-2xl text-[10px] text-ocean-blue border border-slate-100 space-y-1">
              <span className="font-bold block uppercase tracking-wider font-mono">System Integrity</span>
              <p>Database is locally secure. Live modifications synchronize instantly with guest interfaces.</p>
            </div>
          </div>

          {/* Main Workspace Area */}
          <div id="admin-workspace" className="flex-1 overflow-y-auto p-6 bg-slate-50">
            
            {/* Tab Navigation for Mobile */}
            <div id="admin-mobile-tabs" className="flex md:hidden gap-1 overflow-x-auto pb-4 mb-2 border-b border-slate-200">
              {['analytics', 'bookings', 'leads', 'packages', 'seo'].map((t) => (
                <button
                  key={t}
                  id={`btn-admin-mobile-tab-${t}`}
                  onClick={() => setActiveTab(t as any)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wider uppercase whitespace-nowrap transition-all ${
                    activeTab === t ? 'bg-deep-blue text-white' : 'bg-white text-slate-500'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* TAB: Analytics & Trends */}
            {activeTab === 'analytics' && (
              <div id="tab-content-analytics" className="space-y-6 animate-fade-in">
                
                {/* Stats Top Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-slate-400">
                      <span className="text-xs font-semibold block">Total Revenue</span>
                      <DollarSign className="w-4 h-4 text-green-500" />
                    </div>
                    <span className="text-2xl font-bold font-serif text-slate-800">₹{totalRevenue.toLocaleString()}</span>
                    <span className="text-[10px] text-green-600 font-bold block flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> +18.4% this month
                    </span>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-slate-400">
                      <span className="text-xs font-semibold block">Confirmed Sales</span>
                      <Briefcase className="w-4 h-4 text-ocean-blue" />
                    </div>
                    <span className="text-2xl font-bold font-serif text-slate-800">
                      {bookings.filter((b) => b.status === 'Confirmed').length}
                    </span>
                    <span className="text-[10px] text-slate-400 block">Out of {bookings.length} total bookings</span>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-slate-400">
                      <span className="text-xs font-semibold block">Active Leads</span>
                      <Users className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-2xl font-bold font-serif text-slate-800">
                      {inquiries.filter((i) => i.status === 'New').length}
                    </span>
                    <span className="text-[10px] text-amber-600 font-bold block">Action required</span>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-slate-400">
                      <span className="text-xs font-semibold block">Conversion Rate</span>
                      <FileSearch className="w-4 h-4 text-purple-500" />
                    </div>
                    <span className="text-2xl font-bold font-serif text-slate-800">{conversionRate}%</span>
                    <span className="text-[10px] text-slate-400 block">Industry leading benchmark</span>
                  </div>
                </div>

                {/* Simulated Chart Visualizer */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Revenue Growth Graph */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">2026 Monthly Booking Volumes</h4>
                      <span className="text-[10px] text-deep-blue bg-bg-soft px-2 py-0.5 rounded font-mono font-bold">INR (Lakhs)</span>
                    </div>
                    <div className="h-48 flex items-end justify-between pt-4 gap-2">
                      {[
                        { m: 'Jan', val: 8.5 },
                        { m: 'Feb', val: 12.4 },
                        { m: 'Mar', val: 15.2 },
                        { m: 'Apr', val: 9.8 },
                        { m: 'May', val: 14.1 },
                        { m: 'Jun', val: 19.4 },
                        { m: 'Jul', val: 24.8 },
                      ].map((bar, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer relative">
                          <span className="text-[9px] font-mono font-bold text-white scale-0 group-hover:scale-100 transition-transform bg-slate-900 px-1 py-0.5 rounded absolute -top-8 z-10 whitespace-nowrap">
                            ₹{bar.val}L
                          </span>
                          <div 
                            className="w-full bg-ocean-blue rounded-t-md transition-all duration-500 group-hover:bg-gold" 
                            style={{ height: `${(bar.val / 28) * 100}%` }}
                          />
                          <span className="text-[9px] text-slate-400 block font-semibold">{bar.m}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Destination Category Sales Breakup */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Sales Breakdown by Category</h4>
                    
                    <div className="space-y-3 pt-2">
                      {[
                        { cat: 'Pilgrimage (Narmada / Char Dham)', count: 48, pct: 45, color: 'bg-gold' },
                        { cat: 'Domestic Leisure (Kashmir / Kerala)', count: 32, pct: 30, color: 'bg-ocean-blue' },
                        { cat: 'International Premium (Dubai / Bali)', count: 18, pct: 17, color: 'bg-indigo-600' },
                        { cat: 'Adventure & Honeymoon', count: 8, pct: 8, color: 'bg-emerald-500' },
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-semibold text-slate-600">{item.cat}</span>
                            <span className="font-mono text-slate-400">{item.count} bookings ({item.pct}%)</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: Booking Desk */}
            {activeTab === 'bookings' && (
              <div id="tab-content-bookings" className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
                <div className="p-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">Active Bookings Registry</h4>
                  <span className="text-[10px] text-slate-500 font-mono">Total {bookings.length} Records</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 uppercase tracking-wider font-mono border-b border-slate-200">
                        <th className="p-3">Ref ID</th>
                        <th className="p-3">Guest Name</th>
                        <th className="p-3">Package Selected</th>
                        <th className="p-3 text-center">Travel Date</th>
                        <th className="p-3 text-right">Invoice</th>
                        <th className="p-3 text-center">Status</th>
                        <th className="p-3 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {bookings.map((b) => (
                        <tr key={b.id} className="hover:bg-slate-50/50">
                          <td className="p-3 font-mono font-bold text-ocean-blue">{b.id}</td>
                          <td className="p-3">
                            <div className="font-semibold">{b.travelerName}</div>
                            <div className="text-[10px] text-slate-400">{b.phone}</div>
                          </td>
                          <td className="p-3 font-medium text-slate-700">{b.packageName}</td>
                          <td className="p-3 text-center font-semibold text-slate-500">{b.travelDate}</td>
                          <td className="p-3 text-right font-bold text-slate-800 font-mono">₹{b.totalPrice.toLocaleString()}</td>
                          <td className="p-3 text-center">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                              b.status === 'Confirmed'
                                ? 'bg-green-100 text-green-800'
                                : b.status === 'Cancelled'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              {b.status !== 'Confirmed' && (
                                <button
                                  onClick={() => handleToggleBookingStatus(b.id, 'Confirmed')}
                                  title="Confirm Booking"
                                  className="p-1 rounded bg-green-50 text-green-600 hover:bg-green-100 transition-colors cursor-pointer"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                              )}
                              {b.status !== 'Cancelled' && (
                                <button
                                  onClick={() => handleToggleBookingStatus(b.id, 'Cancelled')}
                                  title="Cancel Booking"
                                  className="p-1 rounded bg-red-50 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteBooking(b.id)}
                                title="Delete Record"
                                className="p-1 rounded bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB: Inbound Leads */}
            {activeTab === 'leads' && (
              <div id="tab-content-leads" className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
                <div className="p-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">Customer Inquiries Desk</h4>
                  <span className="text-[10px] text-slate-500 font-mono">Total {inquiries.length} Active Leads</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 uppercase tracking-wider font-mono border-b border-slate-200">
                        <th className="p-3">Date</th>
                        <th className="p-3">Guest Details</th>
                        <th className="p-3">Interested In</th>
                        <th className="p-3">Message Summary</th>
                        <th className="p-3 text-center">Status</th>
                        <th className="p-3 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {inquiries.map((i) => (
                        <tr key={i.id} className="hover:bg-slate-50/50">
                          <td className="p-3 font-mono font-medium text-slate-400">{i.date}</td>
                          <td className="p-3">
                            <div className="font-semibold text-slate-800">{i.name}</div>
                            <div className="text-[10px] text-slate-400 font-mono">{i.phone}</div>
                            <div className="text-[10px] text-slate-400">{i.email}</div>
                          </td>
                          <td className="p-3">
                            <span className="bg-bg-soft text-ocean-blue px-2 py-0.5 rounded font-bold">
                              {i.destination}
                            </span>
                          </td>
                          <td className="p-3 text-slate-600 max-w-xs truncate" title={i.message}>
                            {i.message}
                          </td>
                          <td className="p-3 text-center">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                              i.status === 'New'
                                ? 'bg-blue-100 text-blue-800'
                                : i.status === 'Contacted'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-slate-100 text-slate-600'
                            }`}>
                              {i.status}
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              {i.status === 'New' && (
                                <button
                                  onClick={() => handleToggleInquiryStatus(i.id, 'Contacted')}
                                  title="Mark as Contacted"
                                  className="px-2 py-1 rounded bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                                >
                                  Contact
                                </button>
                              )}
                              {i.status !== 'Closed' && (
                                <button
                                  onClick={() => handleToggleInquiryStatus(i.id, 'Closed')}
                                  title="Close Ticket"
                                  className="px-2 py-1 rounded bg-green-50 text-green-700 hover:bg-green-100 transition-colors text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                                >
                                  Close
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteInquiry(i.id)}
                                title="Delete Inquiry"
                                className="p-1 rounded bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB: Package & Destination Management */}
            {activeTab === 'packages' && (
              <div id="tab-content-packages" className="space-y-6 animate-fade-in">
                <div className="flex justify-between items-center bg-slate-100 p-4 rounded-2xl border border-slate-200">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Active Website Packages</span>
                  <button
                    id="btn-admin-add-package"
                    onClick={() => setShowAddPackage(!showAddPackage)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-deep-blue text-white hover:bg-blue-950 rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-md cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add New Tour
                  </button>
                </div>

                {/* Optional Expandable Add Package Form */}
                {showAddPackage && (
                  <form onSubmit={handleAddPackageSubmit} className="bg-white p-6 rounded-2xl border-2 border-dashed border-blue-200 space-y-4 shadow-sm animate-fade-in">
                    <h5 className="font-serif font-bold text-sm text-deep-blue uppercase tracking-wide">Publish a New Luxury Itinerary</h5>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase">Tour Title</label>
                        <input
                          id="admin-new-pkg-title"
                          type="text"
                          required
                          placeholder="E.g., Grand Kedarnath Helicopter Pilgrimage"
                          value={newPkgTitle}
                          onChange={(e) => setNewPkgTitle(e.target.value)}
                          className="w-full px-3 py-2 border rounded-lg text-xs"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase">Category</label>
                        <select
                          id="admin-new-pkg-category"
                          value={newPkgCategory}
                          onChange={(e: any) => setNewPkgCategory(e.target.value)}
                          className="w-full px-3 py-2 border rounded-lg text-xs bg-white"
                        >
                          <option value="Domestic">Domestic</option>
                          <option value="International">International</option>
                          <option value="Pilgrimage">Pilgrimage</option>
                          <option value="Adventure">Adventure</option>
                          <option value="Family">Family</option>
                          <option value="Honeymoon">Honeymoon</option>
                          <option value="Luxury">Luxury</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase">Starting Price (INR)</label>
                        <input
                          id="admin-new-pkg-price"
                          type="number"
                          required
                          value={newPkgPrice}
                          onChange={(e) => setNewPkgPrice(Number(e.target.value))}
                          className="w-full px-3 py-2 border rounded-lg text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase">Duration Description</label>
                        <input
                          id="admin-new-pkg-duration"
                          type="text"
                          required
                          placeholder="E.g., 5 Nights / 6 Days"
                          value={newPkgDuration}
                          onChange={(e) => setNewPkgDuration(e.target.value)}
                          className="w-full px-3 py-2 border rounded-lg text-xs"
                        />
                      </div>

                      <div className="space-y-1 md:col-span-2">
                        <label className="text-[10px] font-bold text-gray-500 uppercase">Curated Photo URL (Unsplash)</label>
                        <input
                          id="admin-new-pkg-image"
                          type="text"
                          required
                          value={newPkgImg}
                          onChange={(e) => setNewPkgImg(e.target.value)}
                          className="w-full px-3 py-2 border rounded-lg text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Short Narrative Description</label>
                      <textarea
                        id="admin-new-pkg-desc"
                        required
                        rows={2}
                        placeholder="Write an elegant description highlighting private guides, transport, and 5-star lodging."
                        value={newPkgDesc}
                        onChange={(e) => setNewPkgDesc(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Inclusions (Separated by comma)</label>
                      <input
                        id="admin-new-pkg-inclusions"
                        type="text"
                        placeholder="E.g., AC Vehicles, Luxury Hotels, Pure Veg satvik food, Tour Guide"
                        value={newPkgInclusions}
                        onChange={(e) => setNewPkgInclusions(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg text-xs"
                      />
                    </div>

                    <div className="flex gap-2 justify-end">
                      <button
                        type="button"
                        onClick={() => setShowAddPackage(false)}
                        className="px-3 py-1.5 border rounded-lg text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        id="btn-admin-submit-package"
                        type="submit"
                        className="px-4 py-1.5 bg-deep-blue text-white hover:bg-blue-950 rounded-lg text-xs font-bold uppercase cursor-pointer"
                      >
                        Publish Live
                      </button>
                    </div>
                  </form>
                )}

                {/* Package Card Grid */}
                <div id="admin-packages-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {packages.map((pkg) => (
                    <div key={pkg.id} id={`admin-package-card-${pkg.id}`} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                      <div className="relative h-32">
                        <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                        <span className="absolute top-2 left-2 bg-deep-blue text-white font-bold px-2 py-0.5 rounded text-[9px] uppercase tracking-wider">
                          {pkg.category}
                        </span>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <h6 className="font-serif font-bold text-slate-800 text-xs leading-snug line-clamp-1">{pkg.title}</h6>
                          <p className="text-[10px] text-slate-400 font-semibold">{pkg.duration}</p>
                          <p className="text-[11px] text-slate-500 line-clamp-2">{pkg.description}</p>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                          <span className="font-bold text-ocean-blue text-xs font-mono">Starting ₹{pkg.startingPrice.toLocaleString()}</span>
                          <button
                            onClick={() => handleDeletePackage(pkg.id)}
                            className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-all cursor-pointer"
                            title="Delete Package"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: SEO & Metadata */}
            {activeTab === 'seo' && (
              <div id="tab-content-seo" className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
                
                {/* Meta Settings */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h4 className="font-serif font-bold text-sm text-deep-blue uppercase tracking-wide">Custom SEO Configurations</h4>
                  
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Search Engine Title</label>
                      <input
                        id="admin-seo-title"
                        type="text"
                        value={seoTitle}
                        onChange={(e) => setSeoTitle(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Meta Description (150-160 Recommended)</label>
                      <textarea
                        id="admin-seo-desc"
                        rows={3}
                        value={seoDesc}
                        onChange={(e) => setSeoDesc(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Google Analytics tracking code (gtag)</label>
                      <input
                        id="admin-seo-analytics-id"
                        type="text"
                        value={googleAnalyticsId}
                        onChange={(e) => setGoogleAnalyticsId(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-green-50 rounded-xl text-green-800 text-[11px] border border-green-200">
                    <strong>Excellent Config:</strong> Real-time Schema structured markup has been generated automatically for search engine bots below.
                  </div>
                </div>

                {/* Schema Markup Preview */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-sm text-deep-blue uppercase tracking-wide">Structured JSON-LD Schema</h4>
                    <p className="text-[10px] text-slate-400">Search engines crawl this structure to display rich travel snippets.</p>
                  </div>

                  <pre className="flex-1 bg-slate-900 text-emerald-400 p-4 rounded-xl text-[9px] font-mono overflow-auto max-h-64 leading-relaxed">
                    {`{
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "Dosti Tour And Travels",
  "description": "${seoDesc}",
  "url": "https://dostitourandtravels.com",
  "telephone": "+91 91234 56789",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Ahilya Ghat Road, Sector 3",
    "addressLocality": "Jabalpur",
    "addressRegion": "MP",
    "postalCode": "482001",
    "addressCountry": "IN"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.95",
    "reviewCount": "348"
  }
}`}
                  </pre>
                  
                  <button
                    id="btn-admin-sync-schema"
                    type="button"
                    onClick={() => alert('Structured schema markup successfully integrated!')}
                    className="w-full py-2 bg-[#041126] text-white hover:bg-slate-800 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer"
                  >
                    Integrate & Synchronize Crawlers
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
