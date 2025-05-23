import React, { useState } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavigation = (path: string) => {
    setIsOpen(false);
    window.history.pushState({}, '', path);
    const navEvent = new PopStateEvent('popstate');
    window.dispatchEvent(navEvent);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo and school name */}
          <button onClick={() => handleNavigation('/')} className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-primary-800">SIIT SHS</span>
          </button>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <button onClick={() => handleNavigation('/')} className="nav-link">
              Home
            </button>
            <button onClick={() => handleNavigation('/alumni/directory')} className="nav-link">
              Alumni Directory
            </button>
            <button onClick={() => handleNavigation('/alumni/batches')} className="nav-link">
              Batches
            </button>
            <button onClick={() => handleNavigation('/alumni/achievements')} className="nav-link">
              Achievements
            </button>
            <button onClick={() => handleNavigation('/events')} className="nav-link">
              Events
            </button>
            <button onClick={() => handleNavigation('/news')} className="nav-link">
              News
            </button>
            <button onClick={() => handleNavigation('/contact')} className="nav-link">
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
            className="mobile-nav-link"
          >
            Home
          </button>
          <button
            onClick={() => handleNavigation('/alumni/directory')}
            className="mobile-nav-link"
          >
            Alumni Directory
          </button>
          <button
            onClick={() => handleNavigation('/alumni/batches')}
            className="mobile-nav-link"
          >
            Batches
          </button>
          <button
            onClick={() => handleNavigation('/alumni/achievements')}
            className="mobile-nav-link"
          >
            Achievements
          </button>
          <button
            onClick={() => handleNavigation('/events')}
            className="mobile-nav-link"
          >
            Events
          </button>
          <button
            onClick={() => handleNavigation('/news')}
            className="mobile-nav-link"
          >
            News
          </button>
          <button
            onClick={() => handleNavigation('/contact')}
            className="mobile-nav-link"
          >
            Contact
          </button>
          <button className="w-full mt-3 btn-primary">
            Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;