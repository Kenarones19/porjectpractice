// src/components/layout/Footer.tsx
import React from 'react';
import { GraduationCap, Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react';

// Footer component with contact information, quick links, and social media
// You can customize the content, links, and design to match your school's brand
const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-white pt-12 pb-6">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* School information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-secondary-400" />
              <span className="text-xl font-bold">SIIT Senior High School</span>
            </div>
            <p className="text-neutral-300 max-w-xs">
              Cultivating excellence and nurturing future leaders since [Founding Year].
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-secondary-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-neutral-300 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/alumni/directory" className="text-neutral-300 hover:text-white transition-colors">
                  Alumni Directory
                </a>
              </li>
              <li>
                <a href="/events" className="text-neutral-300 hover:text-white transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="/news" className="text-neutral-300 hover:text-white transition-colors">
                  News & Announcements
                </a>
              </li>
              <li>
                <a href="/contact" className="text-neutral-300 hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="text-neutral-300 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact information */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-secondary-400">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <Mail className="h-5 w-5 text-neutral-400" />
                </div>
                <span className="text-neutral-300">alumni@siitshs.edu.ph</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <Phone className="h-5 w-5 text-neutral-400" />
                </div>
                <span className="text-neutral-300">(123) 456-7890</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="h-5 w-5 flex items-center justify-center text-neutral-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                </div>
                <span className="text-neutral-300">
                  123 Education Avenue, School District, City, Philippines
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 mt-8 border-t border-neutral-800 text-center text-neutral-400 text-sm">
          <p>&copy; {new Date().getFullYear()} SIIT Senior High School. All rights reserved.</p>
          <p className="mt-1">Developed by [Your Name/Organization] - Alumni System</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;