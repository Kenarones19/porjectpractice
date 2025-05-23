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
        return (
          <div className="container-custom py-16">
            <h1 className="text-3xl font-bold mb-6">Alumni Batches</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-semibold mb-3">Batch {2020 - i}</h2>
                  <p className="text-neutral-600 mb-4">
                    View all alumni from the graduating class of {2020 - i}.
                  </p>
                  <button className="btn-primary w-full">View Batch</button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'alumni-achievements':
        return (
          <div className="container-custom py-16">
            <h1 className="text-3xl font-bold mb-6">Alumni Achievements</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Academic Excellence",
                  description: "Alumni who have achieved outstanding academic success in their further studies.",
                  count: 25
                },
                {
                  title: "Professional Success",
                  description: "Alumni who have made significant strides in their professional careers.",
                  count: 42
                },
                {
                  title: "Community Service",
                  description: "Alumni who have made notable contributions to their communities.",
                  count: 18
                },
                {
                  title: "Entrepreneurship",
                  description: "Alumni who have successfully started their own businesses.",
                  count: 15
                }
              ].map((achievement, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-semibold mb-2">{achievement.title}</h2>
                  <p className="text-neutral-600 mb-4">{achievement.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary-600">{achievement.count}</span>
                    <button className="btn-outline">View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'events':
        return <EventsPage />;
      case 'news':
        return <NewsPage />;
      case 'contact':
        return (
          <div className="container-custom py-16">
            <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg shadow-md p-6">
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="input"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="input"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-neutral-700 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      className="input"
                      placeholder="Message subject"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="input"
                      placeholder="Your message"
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        );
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