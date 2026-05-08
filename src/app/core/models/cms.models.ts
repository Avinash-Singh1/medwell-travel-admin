// Core TypeScript interfaces for all CMS entities

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'editor';
}

export interface AuthResponse {
  success: boolean;
  token: string;
  admin: AdminUser;
}

// ── Tour ──────────────────────────────────────────────────

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TourImage {
  url: string;
  altText: string;
  isHero: boolean;
  isThumbnail: boolean;
  order: number;
}

export interface Tour {
  _id: string;
  image: string;
  title: string;
  rating: number;
  price: number;
  duration: string;
  type: string;
  category: string;
  state: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  tags: string[];
  itinerary: ItineraryDay[];
  images: TourImage[];
  seoTitle: string;
  seoDescription: string;
  status: 'draft' | 'published';
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

// ── Activity ──────────────────────────────────────────────

export interface ActivityRating {
  value: number;
  base: number;
  count: number;
  reviewLink: string;
}

export interface ActivityImage {
  url: string;
  altText: string;
  isHero: boolean;
  order: number;
}

export interface Activity {
  _id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  detailsLink: string;
  rating: ActivityRating;
  price: string;
  currency: string;
  per: string;
  durationIconClass: string;
  duration: string;
  buttonText: string;
  description: string;
  images: ActivityImage[];
  isFeatured: boolean;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
}

// ── CMS Service ───────────────────────────────────────────

export interface CmsService {
  _id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  currency: string;
  duration: string;
  category: 'destination' | 'package' | 'hotel' | 'other';
  status: 'draft' | 'published';
  isFeatured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

// ── Banner ────────────────────────────────────────────────

export interface Banner {
  _id: string;
  title: string;
  subtitle: string;
  price: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  cta2Text: string;
  cta2Link: string;
  cta2IsExternal: boolean;
  isActive: boolean;
  order: number;
  page: 'home' | 'destination' | 'about' | 'contact';
  createdAt: string;
  updatedAt: string;
}

// ── Media ─────────────────────────────────────────────────

export interface Media {
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  fullUrl: string;
  size: number;
  mimeType: string;
  altText: string;
  createdAt: string;
}

// ── Dashboard ─────────────────────────────────────────────

export interface DashboardStats {
  totalTours: number;
  publishedTours: number;
  draftTours: number;
  totalActivities: number;
  totalEnquiries: number;
  totalServices: number;
}

// ── Home Sections ─────────────────────────────────────────

export interface HomeCategory {
  _id: string;
  title: string;
  image: string;
  status: 'draft' | 'published';
  order: number;
  createdAt: string;
}

export interface HomeDestination {
  _id: string;
  title: string;
  image: string;
  listing: number;
  status: 'draft' | 'published';
  order: number;
  createdAt: string;
}

export interface HomeCity {
  _id: string;
  title: string;
  state: string;
  image: string;
  status: 'draft' | 'published';
  order: number;
  createdAt: string;
}

// ── Enquiry ───────────────────────────────────────────────

export interface TourEnquiry {
  _id: string;
  name: string;
  destination: string;
  phone: string;
  email: string;
  createdAt: string;
}

export interface ContactEnquiry {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  updatedAt: string;
}

// ── API Response wrappers ─────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
