// src/components/layout/Navbar.tsx
import React, { useState } from 'react';
import { Menu, X, ChevronDown, GraduationCap } from 'lucide-react';

// Navbar component with responsive design
// You can customize the links, logo, and colors as needed
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Function to toggle the mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Function to toggle the dropdown menu
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo and school name */}
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold text-primary-800">SIIT SHS</span>
            </a>
          </div>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="/" className="px-3 py-2 text-neutral-700 hover:text-primary-600 transition-colors">
              Home
            </a>
            <div className="relative">
              <button
                onClick={toggleDropdown}
                className="px-3 py-2 text-neutral-700 hover:text-primary-600 transition-colors flex items-center"
              >
                Alumni <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 animate-slide-down">
                  <a
                    href="/alumni/directory"
                    className="block px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-600"
                  >
                    Directory
                  </a>
                  <a
                    href="/alumni/batches"
                    className="block px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-600"
                  >
                    Batches
                  </a>
                  <a
                    href="/alumni/achievements"
                    className="block px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-600"
                  >
                    Achievements
                  </a>
                </div>
              )}
            </div>
            <a href="/events" className="px-3 py-2 text-neutral-700 hover:text-primary-600 transition-colors">
              Events
            </a>
            <a href="/news" className="px-3 py-2 text-neutral-700 hover:text-primary-600 transition-colors">
              News
            </a>
            <a href="/contact" className="px-3 py-2 text-neutral-700 hover:text-primary-600 transition-colors">
              Contact
            </a>
            <a href="/login" className="btn-primary ml-4">
              Login
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-neutral-500 hover:text-primary-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <div className="md:hidden bg-white pt-2 pb-4 px-4 animate-slide-down">
          <a
            href="/"
            className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            Home
          </a>
          <a
            href="/alumni/directory"
            className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            Alumni Directory
          </a>
          <a
            href="/alumni/batches"
            className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            Batches
          </a>
          <a
            href="/events"
            className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            Events
          </a>
          <a
            href="/news"
            className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            News
          </a>
          <a
            href="/contact"
            className="block px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            Contact
          </a>
          <a
            href="/login"
            className="block mt-3 px-3 py-2 text-center rounded-md text-base font-medium text-white bg-primary-600 hover:bg-primary-700"
          >
            Login
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;