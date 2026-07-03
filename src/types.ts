/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  startingPrice: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: 'Domestic' | 'International' | 'Pilgrimage' | 'Adventure' | 'Family' | 'Honeymoon' | 'Luxury';
  inclusions: string[];
  description: string;
  popular: boolean;
  featured: boolean;
  itinerary: string[];
  bestTime: string;
}

export interface Destination {
  id: string;
  name: string;
  image: string;
  weatherTemp: string;
  price: number;
  duration: string;
  description: string;
  category: 'Domestic' | 'International' | 'Pilgrimage';
  lat: number;
  lng: number; // For map / coordinates rendering
}

export interface Booking {
  id: string;
  travelerName: string;
  email: string;
  phone: string;
  packageId: string;
  packageName: string;
  travelDate: string;
  travelersCount: number;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  totalPrice: number;
  bookingDate: string;
  paymentStatus: 'Unpaid' | 'Paid';
  specialRequests?: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  destination: string;
  message: string;
  status: 'New' | 'Contacted' | 'Closed';
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Travel Tips' | 'Guides' | 'Pilgrimage' | 'Stories';
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  type: 'image' | 'video';
  category: 'Mountains' | 'Beaches' | 'Pilgrimage' | 'Nature' | 'Hotels';
}
