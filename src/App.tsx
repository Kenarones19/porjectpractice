// src/App.tsx
import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import AlumniDirectoryPage from './pages/AlumniDirectoryPage';
import EventsPage from './pages/EventsPage';
import NewsPage from './pages/NewsPage';

/**
 * Main App component that handles routing between different pages
 * This is a simple client-side router implementation
 * In a production application, you might want to use a routing library like React Router
 */
function App() {
  // State to track the current page
  const [currentPage, setCurrentPage] = useState('home');

  // Listen for navigation events
  React.useEffect(() => {
    // Function to handle navigation
    const handleNavigation = () => {
      const path = window.location.pathname;
      
      if (path === '/' || path === '') {
        setCurrentPage('home');
      } else if (path.includes('/alumni/directory')) {
        setCurrentPage('alumni');
      } else if (path.includes('/events')) {
        setCurrentPage('events');
      } else if (path.includes('/news')) {
        setCurrentPage('news');
      }
    };

    // Add event listener for popstate (browser back/forward buttons)
    window.addEventListener('popstate', handleNavigation);
    
    // Initial navigation check
    handleNavigation();

    // Override anchor clicks for client-side navigation
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (anchor && anchor.href && anchor.href.startsWith(window.location.origin) && !anchor.target) {
        e.preventDefault();
        
        const path = anchor.pathname;
        window.history.pushState({}, '', path);
        handleNavigation();
      }
    });

    // Cleanup
    return () => {
      window.removeEventListener('popstate', handleNavigation);
    };
  }, []);

  // Render the appropriate page based on the current path
  return (
    <>
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'alumni' && <AlumniDirectoryPage />}
      {currentPage === 'events' && <EventsPage />}
      {currentPage === 'news' && <NewsPage />}
    </>
  );
}

export default App;