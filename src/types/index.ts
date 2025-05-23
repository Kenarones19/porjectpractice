// src/types/index.ts

// Define the structure for an Alumni profile
export interface Alumni {
  id: string;
  firstName: string;
  lastName: string;
  graduationYear: number;
  email?: string;
  phone?: string;
  address?: string;
  profileImage?: string;
  batch?: string;
  currentOccupation?: string;
  company?: string;
  bio?: string;
  achievements?: Achievement[];
  education?: Education[];
  socialLinks?: SocialLinks;
  isVerified?: boolean;
}

// Define the structure for achievements
export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: number;
  category?: string;
}

// Define the structure for educational background
export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: number;
  endYear?: number;
  isOngoing?: boolean;
}

// Define the structure for social media links
export interface SocialLinks {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  linkedin?: string;
  website?: string;
}

// Define the structure for events
export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl?: string;
  registrationLink?: string;
  attendees?: string[]; // Array of alumni IDs
}

// Define the structure for news/announcements
export interface News {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  category: string;
  imageUrl?: string;
  tags?: string[];
}

// Define the user role types
export enum UserRole {
  ADMIN = 'admin',
  ALUMNI = 'alumni',
  VISITOR = 'visitor'
}

// Define the user structure
export interface User {
  id: string;
  email: string;
  role: UserRole;
  alumniId?: string; // Reference to alumni profile if role is ALUMNI
}

// Define filter options for alumni search
export interface AlumniFilterOptions {
  graduationYear?: number;
  batch?: string;
  searchQuery?: string;
  sortBy?: 'name' | 'graduationYear' | 'recentlyAdded';
  sortOrder?: 'asc' | 'desc';
}