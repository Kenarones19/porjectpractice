import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import AlumniDirectoryPage from './pages/AlumniDirectoryPage';
import EventsPage from './pages/EventsPage';
import NewsPage from './pages/NewsPage';
import Layout from './components/layout/Layout';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Function to handle navigation
  const handleNavigation = (path: string) => {
    switch (path) {
      case '/':
        setCurrentPage('home');
        break;
      case '/alumni/directory':
        setCurrentPage('alumni-directory');
        break;
      case '/alumni/batches':
        setCurrentPage('alumni-batches');
        break;
      case '/alumni/achievements':
        setCurrentPage('alumni-achievements');
        break;
      case '/events':
        setCurrentPage('events');
        break;
      case '/news':
        setCurrentPage('news');
        break;
      case '/contact':
        setCurrentPage('contact');
        break;
      default:
        setCurrentPage('home');
    }
  };

  // Listen for navigation events
  useEffect(() => {
    // Initial navigation
    handleNavigation(window.location.pathname);

    // Handle browser back/forward buttons
    const handlePopState = () => {
      handleNavigation(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);

    // Handle link clicks
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (anchor && anchor.href && anchor.href.startsWith(window.location.origin)) {
        e.preventDefault();
        const path = anchor.pathname;
        window.history.pushState({}, '', path);
        handleNavigation(path);
      }
    };

    document.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  // Render the appropriate page based on the current route
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'alumni-directory':
        return <AlumniDirectoryPage />;
      case 'alumni-batches':
        return <div className="container-custom py-16">
          <h1 className="text-3xl font-bold mb-6">Alumni Batches</h1>
          <p>Alumni batches page content will be added here.</p>
        </div>;
      case 'alumni-achievements':
        return <div className="container-custom py-16">
          <h1 className="text-3xl font-bold mb-6">Alumni Achievements</h1>
          <p>Alumni achievements page content will be added here.</p>
        </div>;
      case 'events':
        return <EventsPage />;
      case 'news':
        return <NewsPage />;
      case 'contact':
        return <div className="container-custom py-16">
          <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
          <p>Contact page content will be added here.</p>
        </div>;
      default:
        return <HomePage />;
    }
  };

  return (
    <Layout>
      {renderPage()}
    </Layout>
  );
}

export default App;