/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { TourPackage, Booking } from '../types';
import { INITIAL_PACKAGES } from '../data';
import { Check, ArrowLeft, ArrowRight, ShieldCheck, CreditCard, Calendar, Users, FileText, CheckCircle2, Ticket, Printer, X, Sparkles } from 'lucide-react';

interface BookingFormProps {
  initialPackageId?: string | null;
  onClose: () => void;
  onBookingSuccess?: (newBooking: Booking) => void;
}

export default function BookingForm({ initialPackageId, onClose, onBookingSuccess }: BookingFormProps) {
  const [step, setStep] = useState(1);
  const [selectedPkg, setSelectedPkg] = useState<TourPackage>(
    INITIAL_PACKAGES.find((p) => p.id === initialPackageId) || INITIAL_PACKAGES[0]
  );
  
  // Form States
  const [travelerName, setTravelerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travelersCount, setTravelersCount] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);

  // Set selected package if initialPackageId changes
  useEffect(() => {
    if (initialPackageId) {
      const pkg = INITIAL_PACKAGES.find((p) => p.id === initialPackageId);
      if (pkg) {
        setSelectedPkg(pkg);
      }
    }
  }, [initialPackageId]);

  // Validation functions
  const validateStep = (currentStep: number) => {
    const errs: Record<string, string> = {};
    if (currentStep === 1) {
      if (!selectedPkg) errs.package = 'Please select a tour package';
    } else if (currentStep === 2) {
      if (!travelerName.trim()) errs.name = 'Full Name is required';
      if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errs.email = 'Valid Email is required';
      if (!phone.trim() || phone.length < 8) errs.phone = 'Valid Contact Number is required';
    } else if (currentStep === 3) {
      if (!travelDate) errs.date = 'Please select a travel date';
      const today = new Date();
      const chosen = new Date(travelDate);
      if (chosen < today) {
        errs.date = 'Travel date must be in the future';
      }
      if (travelersCount < 1) errs.count = 'Minimum 1 traveler required';
    } else if (currentStep === 4) {
      if (paymentMethod === 'card') {
        if (!cardNumber.replace(/\s/g, '')) errs.cardNumber = 'Card Number is required';
        if (!cardExpiry) errs.cardExpiry = 'Expiry date required';
        if (!cardCvv || cardCvv.length < 3) errs.cardCvv = 'Valid CVV required';
      } else {
        if (!upiId.includes('@')) errs.upiId = 'Valid UPI ID is required (e.g., name@okaxis)';
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handlePayment = async () => {
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    // Simulate luxury transaction gateway delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const bookingId = 'DT-' + Math.floor(100000 + Math.random() * 900000);
    const totalPrice = selectedPkg.startingPrice * travelersCount;

    const newBooking: Booking = {
      id: bookingId,
      travelerName,
      email,
      phone,
      packageId: selectedPkg.id,
      packageName: selectedPkg.title,
      travelDate,
      travelersCount,
      status: 'Confirmed',
      totalPrice,
      bookingDate: new Date().toISOString().split('T')[0],
      paymentStatus: 'Paid',
      specialRequests: specialRequests || undefined,
    };

    // Save to local storage database
    const savedBookingsStr = localStorage.getItem('dosti_bookings');
    let localBookings: Booking[] = [];
    if (savedBookingsStr) {
      try {
        localBookings = JSON.parse(savedBookingsStr);
      } catch (e) {
        localBookings = [];
      }
    }
    localBookings.unshift(newBooking);
    localStorage.setItem('dosti_bookings', JSON.stringify(localBookings));

    // Create a corresponding auto-lead for inquiries too if it doesn't exist
    const inquiryId = 'INQ-' + Math.floor(10000 + Math.random() * 90000);
    const newInquiry = {
      id: inquiryId,
      name: travelerName,
      email,
      phone,
      destination: selectedPkg.title,
      message: `System Generated Booking Reference: ${bookingId}. Guest has completed payment of ₹${totalPrice.toLocaleString()}.`,
      status: 'Closed',
      date: new Date().toISOString().split('T')[0],
    };
    const savedInqsStr = localStorage.getItem('dosti_inquiries');
    let localInqs = [];
    if (savedInqsStr) {
      try {
        localInqs = JSON.parse(savedInqsStr);
      } catch (e) {
        localInqs = [];
      }
    }
    localInqs.unshift(newInquiry);
    localStorage.setItem('dosti_inquiries', JSON.stringify(localInqs));

    setCreatedBooking(newBooking);
    setIsSubmitting(false);
    setStep(5);

    if (onBookingSuccess) {
      onBookingSuccess(newBooking);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const currentPrice = selectedPkg.startingPrice * travelersCount;

  return (
    <div className="fixed inset-0 bg-blue-950/70 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden text-gray-800 flex flex-col md:flex-row relative max-h-[90vh] md:max-h-none">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Dynamic Progress Banner */}
        <div className="md:w-1/3 bg-gradient-to-br from-[#0A2E5D] to-[#041226] text-white p-6 md:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-36 h-36 bg-yellow-500/5 rounded-full blur-xl" />

          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-1.5 text-yellow-400 font-mono text-xs tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Dosti Luxury Concierge
            </div>
            
            <div className="space-y-1">
              <h3 className="font-serif text-2xl font-bold text-white leading-tight">
                Your Premium Journey Begins
              </h3>
              <p className="text-xs text-blue-200/80">
                Unlock five-star itineraries, private guides, and customized VIP travel arrangements.
              </p>
            </div>

            {/* Stepper Steps UI */}
            <div className="space-y-4 pt-4 hidden md:block">
              {[
                { s: 1, label: 'Select Package', icon: <FileText className="w-4 h-4" /> },
                { s: 2, label: 'Traveler Details', icon: <Users className="w-4 h-4" /> },
                { s: 3, label: 'Choose Dates', icon: <Calendar className="w-4 h-4" /> },
                { s: 4, label: 'Payment Gateway', icon: <CreditCard className="w-4 h-4" /> },
                { s: 5, label: 'Boarding Pass', icon: <Ticket className="w-4 h-4" /> },
              ].map((item) => (
                <div 
                  key={item.s} 
                  className={`flex items-center gap-3 text-xs font-medium transition-all duration-300 ${
                    step === item.s 
                      ? 'text-yellow-400 font-semibold translate-x-2' 
                      : step > item.s 
                      ? 'text-green-400 line-through' 
                      : 'text-blue-200/50'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg border ${
                    step === item.s 
                      ? 'border-yellow-400 bg-yellow-400/10' 
                      : step > item.s 
                      ? 'border-green-400 bg-green-400/10' 
                      : 'border-white/10'
                  }`}>
                    {item.icon}
                  </div>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 pt-6 border-t border-white/10 mt-6 md:mt-0">
            <span className="text-[10px] text-gray-400 block uppercase tracking-wider font-mono">Current Selection</span>
            <span className="text-sm font-medium line-clamp-2 text-white">{selectedPkg.title}</span>
            <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/5 text-xs text-yellow-400">
              <span>{travelersCount} Traveler{travelersCount > 1 ? 's' : ''}</span>
              <span className="font-bold text-base">₹{currentPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form Inputs */}
        <div className="md:w-2/3 p-6 md:p-10 flex flex-col justify-between overflow-y-auto max-h-[70vh] md:max-h-[85vh]">
          
          {/* Step 1: Package Selection */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-xs text-blue-600 font-mono tracking-wider uppercase font-bold">Step 1 of 4</span>
                <h4 className="text-2xl font-serif font-bold text-blue-950">Select Your Luxury Package</h4>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Choose Destination Package</label>
                <select
                  value={selectedPkg.id}
                  onChange={(e) => {
                    const found = INITIAL_PACKAGES.find((p) => p.id === e.target.value);
                    if (found) setSelectedPkg(found);
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50 text-sm font-medium"
                >
                  {INITIAL_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      [{pkg.category}] {pkg.title} - Starting ₹{pkg.startingPrice.toLocaleString()}
                    </option>
                  ))}
                </select>
                {errors.package && <p className="text-xs text-red-500 font-medium">{errors.package}</p>}
              </div>

              {/* Package Snapshot Display */}
              <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100 flex gap-4 items-start">
                <img 
                  src={selectedPkg.image} 
                  alt={selectedPkg.title} 
                  className="w-24 h-24 rounded-xl object-cover shadow-sm flex-shrink-0" 
                />
                <div className="space-y-1.5">
                  <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full uppercase">
                    {selectedPkg.category} Package
                  </span>
                  <h5 className="font-serif text-sm font-bold text-blue-950 leading-tight">{selectedPkg.title}</h5>
                  <p className="text-xs text-gray-500 line-clamp-2">{selectedPkg.description}</p>
                  <div className="text-xs font-semibold text-blue-900 pt-1">
                    Duration: {selectedPkg.duration} | Base Price: ₹{selectedPkg.startingPrice.toLocaleString()} / person
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Luxury Package Inclusions</span>
                <div className="grid grid-cols-2 gap-2">
                  {selectedPkg.inclusions.map((inc, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                      <div className="p-0.5 rounded-full bg-green-100 text-green-700">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Traveler Details */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-xs text-blue-600 font-mono tracking-wider uppercase font-bold">Step 2 of 4</span>
                <h4 className="text-2xl font-serif font-bold text-blue-950">Primary Guest Information</h4>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Full Name (As on Passport/Aadhaar)</label>
                  <input
                    type="text"
                    placeholder="E.g., Rajesh Kumar Sharma"
                    value={travelerName}
                    onChange={(e) => setTravelerName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                  />
                  {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Email Address</label>
                    <input
                      type="email"
                      placeholder="E.g., rajesh@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                    />
                    {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Contact Number</label>
                    <input
                      type="tel"
                      placeholder="E.g., +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                    />
                    {errors.phone && <p className="text-xs text-red-500 font-medium">{errors.phone}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Special Notes or Assistance (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="E.g., Require wheelchair assistance, ground floor rooms, specific dietary requests..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Date & Passengers */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-xs text-blue-600 font-mono tracking-wider uppercase font-bold">Step 3 of 4</span>
                <h4 className="text-2xl font-serif font-bold text-blue-950">Schedule Your Travel Date</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Select Start Date</label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm bg-gray-55"
                  />
                  {errors.date && <p className="text-xs text-red-500 font-medium">{errors.date}</p>}
                  <p className="text-[11px] text-gray-400">
                    Recommended seasons for {selectedPkg.title}: <strong className="text-blue-900">{selectedPkg.bestTime}</strong>
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Number of Travelers</label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setTravelersCount((prev) => Math.max(1, prev - 1))}
                      className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-lg font-bold text-gray-700 flex items-center justify-center transition-colors"
                    >
                      -
                    </button>
                    <span className="text-lg font-bold text-blue-950 w-8 text-center">{travelersCount}</span>
                    <button
                      type="button"
                      onClick={() => setTravelersCount((prev) => Math.min(20, prev + 1))}
                      className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-lg font-bold text-gray-700 flex items-center justify-center transition-colors"
                    >
                      +
                    </button>
                  </div>
                  {errors.count && <p className="text-xs text-red-500 font-medium">{errors.count}</p>}
                  <p className="text-[11px] text-gray-400">Groups of 6+ enjoy an additional 5% discount at tour checkout.</p>
                </div>
              </div>

              {/* Fine Print Security Trust */}
              <div className="bg-yellow-50 border border-yellow-200/50 rounded-2xl p-4 flex gap-3 items-start">
                <ShieldCheck className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                <div className="text-xs text-yellow-800 space-y-0.5">
                  <strong className="font-bold">Dosti Security Guarantee</strong>
                  <p>Your booking stays fully modifiable or cancelable with 100% full refund up to 7 days before departure. No questions asked.</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Secure Payment Gateway */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-xs text-blue-600 font-mono tracking-wider uppercase font-bold">Step 4 of 4</span>
                <h4 className="text-2xl font-serif font-bold text-blue-950">Complete Secure Deposit</h4>
              </div>

              {/* Price Summary Panel */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-2">
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>Base Price (1 Traveler)</span>
                  <span>₹{selectedPkg.startingPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>Count of Travelers</span>
                  <span>x {travelersCount}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>Luxury Tax & Fuel Surcharge</span>
                  <span className="text-green-600 font-medium">Included (Free)</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-gray-200 text-sm font-bold text-blue-950">
                  <span>Total Luxury Invoice</span>
                  <span className="text-lg text-blue-700">₹{currentPrice.toLocaleString()}</span>
                </div>
              </div>

              {/* Payment Method Tabs */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-3 rounded-xl border text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-blue-600 bg-blue-50 text-blue-800'
                      : 'border-gray-200 hover:bg-gray-50 text-gray-500'
                  }`}
                >
                  <CreditCard className="w-4 h-4" /> Credit / Debit Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`py-3 rounded-xl border text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === 'upi'
                      ? 'border-blue-600 bg-blue-50 text-blue-800'
                      : 'border-gray-200 hover:bg-gray-50 text-gray-500'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" /> UPI NetBanking
                </button>
              </div>

              {/* Dynamic Inputs depending on method */}
              {paymentMethod === 'card' ? (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Card Number</label>
                    <input
                      type="text"
                      placeholder="4111 2222 3333 4444"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())}
                      maxLength={19}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-mono"
                    />
                    {errors.cardNumber && <p className="text-xs text-red-500 font-medium">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        maxLength={5}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-mono"
                      />
                      {errors.cardExpiry && <p className="text-xs text-red-500 font-medium">{errors.cardExpiry}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">CVV Code</label>
                      <input
                        type="password"
                        placeholder="•••"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        maxLength={3}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-mono"
                      />
                      {errors.cardCvv && <p className="text-xs text-red-500 font-medium">{errors.cardCvv}</p>}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">UPI ID / Virtual Payment Address</label>
                    <input
                      type="text"
                      placeholder="E.g., customer@okaxis"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                    />
                    {errors.upiId && <p className="text-xs text-red-500 font-medium">{errors.upiId}</p>}
                  </div>
                  <p className="text-[11px] text-gray-400">Open your BHIM, Google Pay, PhonePe, or Paytm app to authorize the incoming transaction.</p>
                </div>
              )}
            </div>
          )}

          {/* Step 5: High Fidelity Confirmation Boarding Pass */}
          {step === 5 && createdBooking && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="p-3 bg-green-50 rounded-full text-green-600 animate-bounce">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-blue-950">Luxury Tour Booking Confirmed!</h4>
                <p className="text-xs text-gray-500">
                  Your boarding pass is compiled successfully. A copy has been dispatched to <strong className="text-blue-900">{createdBooking.email}</strong>.
                </p>
              </div>

              {/* Premium Boarding Pass Styled Box */}
              <div id="printable-ticket" className="border-2 border-dashed border-blue-900/30 rounded-3xl overflow-hidden bg-gradient-to-r from-blue-50 to-indigo-50/50 text-gray-800 shadow-lg relative">
                
                {/* Decorative Side Notches */}
                <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-white border-r border-gray-200 -translate-y-1/2" />
                <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-white border-l border-gray-200 -translate-y-1/2" />

                {/* Ticket Header */}
                <div className="bg-[#0A2E5D] text-white px-6 py-4 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <span className="font-serif font-extrabold text-sm tracking-wide text-yellow-400 uppercase">Dosti Tour And Travels</span>
                    <span className="block text-[9px] font-mono uppercase text-blue-200 tracking-widest">Premium Flight-Inclusive Package</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-blue-200 font-mono block uppercase">Boarding Pass Ref</span>
                    <span className="text-sm font-mono font-bold text-white">{createdBooking.id}</span>
                  </div>
                </div>

                {/* Ticket Details */}
                <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs border-b border-dashed border-blue-900/10">
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-mono tracking-wider">Primary Passenger</span>
                    <strong className="text-blue-950 text-sm font-medium">{createdBooking.travelerName}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-mono tracking-wider">Scheduled Departure</span>
                    <strong className="text-blue-950 text-sm font-medium">{createdBooking.travelDate}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-mono tracking-wider">Total Passengers</span>
                    <strong className="text-blue-950 text-sm font-medium">{createdBooking.travelersCount} Adult(s)</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-mono tracking-wider">Total Status</span>
                    <span className="inline-block px-2 py-0.5 bg-green-100 text-green-800 rounded text-[10px] font-bold uppercase">
                      {createdBooking.status}
                    </span>
                  </div>
                </div>

                {/* Ticket Body / Dest and Barcode */}
                <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 block uppercase font-mono">Confirmed Route</span>
                    <strong className="text-blue-950 font-serif text-lg leading-tight block">{createdBooking.packageName}</strong>
                    <div className="text-[11px] text-gray-500">
                      Inclusions: AC Transport, Premium Hotels, Pure Veg Meals, Daily Sightseeing.
                    </div>
                  </div>

                  {/* QR Code and Barcode Simulator */}
                  <div className="flex flex-col items-center gap-2 flex-shrink-0 bg-white p-3 rounded-2xl shadow-inner">
                    {/* Simulated barcode */}
                    <div className="h-10 w-36 flex items-end gap-[2px]">
                      {Array.from({ length: 28 }).map((_, idx) => {
                        const heights = [4, 8, 10, 6, 9, 3, 7];
                        const widthClass = idx % 3 === 0 ? 'w-[1px]' : idx % 5 === 0 ? 'w-[3px]' : 'w-[2px]';
                        return (
                          <div
                            key={idx}
                            className="bg-blue-950 rounded-full"
                            style={{ height: `${heights[idx % heights.length] * 4}px`, width: widthClass === 'w-[3px]' ? '3px' : widthClass === 'w-[2px]' ? '2px' : '1px' }}
                          />
                        );
                      })}
                    </div>
                    <span className="text-[9px] font-mono text-gray-400 tracking-widest uppercase">{createdBooking.id}X-DOSTI</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stepper Navigation Actions */}
          <div className="flex justify-between items-center pt-8 border-t border-gray-100 mt-6 relative z-10">
            {step < 5 ? (
              <>
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={handleBack}
                  className={`flex items-center gap-2 text-xs font-bold tracking-wider uppercase px-4 py-2.5 rounded-xl transition-all ${
                    step === 1
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-blue-950 hover:bg-gray-100'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                {step === 4 ? (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handlePayment}
                    className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold tracking-wider uppercase px-6 py-3 rounded-xl shadow-lg shadow-yellow-500/20 transition-all text-xs"
                  >
                    {isSubmitting ? 'Securing Gateway...' : 'Pay & Confirm Booking'} <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-2 bg-[#0A2E5D] hover:bg-[#072244] text-white font-bold tracking-wider uppercase px-6 py-3 rounded-xl shadow-lg shadow-blue-900/10 transition-all text-xs"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </>
            ) : (
              <div className="flex gap-4 w-full justify-center">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-[#0A2E5D] font-bold tracking-wider uppercase px-5 py-3 rounded-xl transition-all text-xs"
                >
                  <Printer className="w-4 h-4" /> Print Ticket
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex items-center gap-2 bg-[#0A2E5D] hover:bg-[#072244] text-white font-bold tracking-wider uppercase px-5 py-3 rounded-xl shadow-lg shadow-blue-900/10 transition-all text-xs"
                >
                  Close & View Itinerary
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
