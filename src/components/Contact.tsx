/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Mail, Phone, MessageSquare, MapPin, Send, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';
import { Inquiry } from '../types';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmitInquiry = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !destination) return;

    setIsSubmitting(true);
    // Simulate luxury API posting
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newInq: Inquiry = {
      id: 'INQ-' + Math.floor(10000 + Math.random() * 90000),
      name,
      email,
      phone,
      destination,
      message: message || 'No additional message left by guest.',
      status: 'New',
      date: new Date().toISOString().split('T')[0],
    };

    // Store in database
    const savedInqsStr = localStorage.getItem('dosti_inquiries');
    let localInqs: Inquiry[] = [];
    if (savedInqsStr) {
      try {
        localInqs = JSON.parse(savedInqsStr);
      } catch (e) {
        localInqs = [];
      }
    }
    localInqs.unshift(newInq);
    localStorage.setItem('dosti_inquiries', JSON.stringify(localInqs));

    setIsSubmitting(false);
    setSuccess(true);
    
    // Clear Form Fields
    setName('');
    setEmail('');
    setPhone('');
    setDestination('');
    setMessage('');

    // Clear success banner after delay
    setTimeout(() => {
      setSuccess(false);
    }, 6000);
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-16">
        
        {/* Header Block */}
        <div id="contact-header" className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-ocean-blue">
            <HelpCircle className="w-3.5 h-3.5 animate-bounce" /> Get In Touch
          </div>
          <h3 className="font-serif text-3xl md:text-5xl font-extrabold text-deep-blue tracking-tight leading-tight">
            Consult Our Luxury <span className="text-ocean-blue">Holiday Planners</span>
          </h3>
          <p className="text-xs md:text-sm text-gray-500 font-sans">
            Ready to design your ultimate holy pilgrimage or mountain escape? Submit your details to receive customized itineraries within 4 working hours.
          </p>
        </div>

        {/* Form and Info Grid */}
        <div id="contact-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Block: Contact Form */}
          <div id="contact-form-container" className="lg:col-span-7 bg-bg-soft p-6 md:p-10 rounded-3xl border border-slate-100 shadow-sm relative">
            
            {success && (
              <div id="contact-success-overlay" className="absolute inset-0 bg-white/95 rounded-3xl flex flex-col justify-center items-center text-center p-8 z-20 space-y-3 animate-fade-in">
                <div className="p-3 bg-green-50 rounded-full text-green-600">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h4 className="font-serif text-xl font-bold text-deep-blue">Inquiry Logged Successfully!</h4>
                <p className="text-xs text-gray-500 max-w-sm">
                  Our dedicated luxury travel designer will review your choices and compile customized itineraries directly onto your WhatsApp or Phone within 4 hours.
                </p>
                <button
                  id="btn-send-another-inquiry"
                  onClick={() => setSuccess(false)}
                  className="px-4 py-2 bg-deep-blue text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all hover:bg-blue-900"
                >
                  Send Another Inquiry
                </button>
              </div>
            )}

            <form onSubmit={handleSubmitInquiry} className="space-y-6">
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-deep-blue">Quick Holiday Inquiry Form</h4>
                <p className="text-xs text-gray-400">All fields marked with an asterisk are required.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Your Name *</label>
                  <input
                    id="contact-input-name"
                    type="text"
                    required
                    placeholder="E.g., Anand Patel"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs bg-white text-gray-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Contact Number (WhatsApp Preferred) *</label>
                  <input
                    id="contact-input-phone"
                    type="tel"
                    required
                    placeholder="E.g., +91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs bg-white text-gray-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Email Address (Optional)</label>
                  <input
                    id="contact-input-email"
                    type="email"
                    placeholder="E.g., anand@outlook.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs bg-white text-gray-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Select Destination Package *</label>
                  <select
                    id="contact-select-destination"
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs bg-white text-gray-800 cursor-pointer"
                  >
                    <option value="">Choose interest...</option>
                    <option value="Narmada Parikrama Pilgrimage">Narmada Parikrama Pilgrimage</option>
                    <option value="Kashmir Houseboat Tour">Kashmir Valley & Houseboat</option>
                    <option value="Ladakh Mountain Expedition">Ladakh Adventure Tour</option>
                    <option value="Kerala Backwaters Retreat">Kerala Hill & Backwater</option>
                    <option value="International (Dubai/Bali)">International (Dubai/Bali)</option>
                    <option value="Other Customized Pilgrimage">Other Customized Pilgrimage</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Your Custom Message / Requests (Optional)</label>
                <textarea
                  id="contact-textarea-message"
                  rows={4}
                  placeholder="Tell us about passenger age group, preference of hotels, or fasting requirements..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs bg-white text-gray-800"
                />
              </div>

              <button
                id="btn-submit-inquiry"
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-deep-blue hover:bg-blue-950 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? 'Logging Lead...' : 'Submit Inquiry Request'} <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Right Block: Offices, Addresses, and Virtual Map Card */}
          <div id="contact-info-container" className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            
            {/* Quick Contacts lists */}
            <div className="space-y-6">
              <h4 className="font-serif text-xl font-bold text-deep-blue">Corporate Headquarters</h4>
              
              <div className="space-y-4">
                {/* Office 1 */}
                <div id="info-office-jabalpur" className="flex gap-4 items-start">
                  <div className="p-2.5 bg-bg-soft text-ocean-blue rounded-2xl flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 text-xs">
                    <strong className="text-sm font-serif font-bold text-deep-blue">Jabalpur Office (Main)</strong>
                    <p className="text-gray-500 font-medium">Ahilya Ghat Road, Sector 3, Jabalpur, Madhya Pradesh - 482001</p>
                    <span className="block text-[10px] font-mono font-bold text-ocean-blue">Live coordinates: 22.17° N, 79.95° E</span>
                  </div>
                </div>

                {/* Office 2 */}
                <div id="info-office-mumbai" className="flex gap-4 items-start">
                  <div className="p-2.5 bg-gold/15 text-gold rounded-2xl flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 text-xs">
                    <strong className="text-sm font-serif font-bold text-deep-blue">Mumbai Booking Lounge</strong>
                    <p className="text-gray-500 font-medium">Shop 14, Royal Palace Arcade, Sector 8, Vashi, Navi Mumbai - 400703</p>
                    <span className="block text-[10px] font-mono font-bold text-gold">Live coordinates: 19.03° N, 73.02° E</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Virtual Office Map frame (Interactive visual representation) */}
            <div id="contact-virtual-map" className="bg-gradient-to-br from-deep-blue to-blue-950 text-white p-5 rounded-3xl border border-white/10 relative overflow-hidden shadow-md">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-3 relative z-10 text-xs">
                <div className="flex justify-between items-center text-[10px] font-mono text-gold">
                  <span>CENTRAL COORDINATES DESK</span>
                  <span>ONLINE ACTIVE</span>
                </div>
                
                {/* Simple stylized SVG grid representing a travel layout Map */}
                <div className="h-28 w-full bg-blue-950/40 border border-white/10 rounded-xl relative overflow-hidden flex items-center justify-center">
                  <svg className="w-full h-full opacity-20" viewBox="0 0 100 100">
                    <line x1="0" y1="25" x2="100" y2="25" stroke="white" strokeWidth="0.5" />
                    <line x1="0" y1="50" x2="100" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="0" y1="75" x2="100" y2="75" stroke="white" strokeWidth="0.5" />
                    <line x1="25" y1="0" x2="25" y2="100" stroke="white" strokeWidth="0.5" />
                    <line x1="50" y1="0" x2="50" y2="100" stroke="white" strokeWidth="0.5" />
                    <line x1="75" y1="0" x2="75" y2="100" stroke="white" strokeWidth="0.5" />
                  </svg>

                  {/* Jabalpur Head office Pin */}
                  <div className="absolute top-1/2 left-[45%] flex flex-col items-center animate-bounce">
                    <MapPin className="w-5 h-5 text-gold fill-current" />
                    <span className="text-[8px] font-bold bg-gold text-deep-blue px-1 rounded absolute top-full mt-1 font-mono">HQ</span>
                  </div>

                  {/* Mumbai booking pin */}
                  <div className="absolute top-[35%] left-[65%] flex flex-col items-center">
                    <MapPin className="w-4 h-4 text-blue-400 fill-current" />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-white/10 text-[10px] text-gray-300">
                  <span>Support: info@dostitravels.com</span>
                  <span>Holidays: +91 91234 56789</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
