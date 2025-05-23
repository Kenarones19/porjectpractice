// src/components/home/Hero.tsx
import React from 'react';
import { Search } from 'lucide-react';

// Hero component for the homepage
// This component displays a banner with a search box and key messaging
const Hero: React.FC = () => {
  return (
    <div className="relative bg-primary-900 text-white">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1326947/pexels-photo-1326947.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
          alt="SIIT Campus"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-primary-900/70"></div>
      </div>

      {/* Hero content */}
      <div className="container-custom relative z-10 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
            SIIT Senior High School Alumni Network
          </h1>
          <p className="text-lg md:text-xl mb-8 text-neutral-200 animate-slide-up">
            Reconnect with classmates, discover opportunities, and stay updated with the SIIT community.
          </p>

          {/* Search box */}
          <div className="max-w-xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-neutral-500" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-400 bg-white/90 text-neutral-900 placeholder:text-neutral-500"
                placeholder="Search alumni by name, batch, or profession..."
              />
            </div>
          </div>

          {/* Call-to-action buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <a
              href="/alumni/directory"
              className="btn-secondary font-medium text-neutral-900"
            >
              Browse Alumni
            </a>
            <a
              href="/login"
              className="btn bg-white text-primary-800 hover:bg-neutral-100 focus:ring-white"
            >
              Join the Network
            </a>
          </div>
        </div>
      </div>

      {/* Decorative wave shape at the bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
          <path
            fill="#F8FAFC"
            fillOpacity="1"
            d="M0,96L48,85.3C96,75,192,53,288,48C384,43,480,53,576,69.3C672,85,768,107,864,106.7C960,107,1056,85,1152,69.3C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;