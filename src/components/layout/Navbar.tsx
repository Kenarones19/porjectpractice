import React, { useState } from 'react';
import { Menu, X, ChevronDown, GraduationCap } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleNavigation = (path: string) => {
    setIsOpen(false);
    setDropdownOpen(false);
    window.history.pushState({}, '', path);
    const navEvent = new PopStateEvent('popstate');
    window.dispatchEvent(navEvent);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo and school name */}
          <div className="flex items-center">
            <button onClick={() => handleNavigation('/')} className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold text-primary-800">SIIT SHS</span>
            </button>
          </div>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <button onClick={() => handleNavigation('/')} className="px-3 py-2 text-neutral-700 hover:text-primary-600 transition-colors">
              Home
            </button>
            <div className="relative">
              <button
                onClick={toggleDropdown}
                className="px-3 py-2 text-neutral-700 hover:text-primary-600 transition-colors flex items-center"
              >
                Alumni <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 animate-slide-down">
                  <button
                    onClick={() => handleNavigation('/alumni/directory')}
                    className="block w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-600"
                  >
                    Directory
                  </button>
                  <button
                    onClick={() => handleNavigation('/alumni/batches')}
                    className="block w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-600"
                  >
                    Batches
                  </button>
                  <button
                    onClick={() => handleNavigation('/alumni/achievements')}
                    className="block w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-600"
                  >
                    Achievements
                  </button>
                </div>
              )}
            </div>
            <button onClick={() => handleNavigation('/events')} className="px-3 py-2 text-neutral-700 hover:text-primary-600 transition-colors">
              Events
            </button>
            <button onClick={() => handleNavigation('/news')} className="px-3 py-2 text-neutral-700 hover:text-primary-600 transition-colors">
              News
            </button>
            <button onClick={() => handleNavigation('/contact')} className="px-3 py-2 text-neutral-700 hover:text-primary-600 transition-colors">
              Contact
            </button>
            <button className="btn-primary ml-4">
              Login
            </button>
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
          <button
            onClick={() => handleNavigation('/')}
            className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            Home
          </button>
          <button
            onClick={() => handleNavigation('/alumni/directory')}
            className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            Alumni Directory
          </button>
          <button
            onClick={() => handleNavigation('/alumni/batches')}
            className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            Batches
          </button>
          <button
            onClick={() => handleNavigation('/events')}
            className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            Events
          </button>
          <button
            onClick={() => handleNavigation('/news')}
            className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            News
          </button>
          <button
            onClick={() => handleNavigation('/contact')}
            className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-neutral-700 hover:text-primary-600 hover:bg-primary-50"
          >
            Contact
          </button>
          <button className="block w-full mt-3 px-3 py-2 text-center rounded-md text-base font-medium text-white bg-primary-600 hover:bg-primary-700">
            Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;