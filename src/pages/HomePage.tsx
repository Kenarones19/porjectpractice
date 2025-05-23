// src/pages/HomePage.tsx
import React from 'react';
import Layout from '../components/layout/Layout';
import Hero from '../components/home/Hero';
import FeaturedAlumni from '../components/home/FeaturedAlumni';
import UpcomingEvents from '../components/home/UpcomingEvents';
import LatestNews from '../components/home/LatestNews';
import Stats from '../components/home/Stats';
import { mockAlumni, mockEvents, mockNews } from '../data/mockData';

// HomePage component displays the landing page for the alumni system
const HomePage: React.FC = () => {
  return (
    <Layout>
      {/* Hero section with search and call-to-action */}
      <Hero />
      
      {/* Stats section */}
      <Stats />
      
      {/* Featured alumni section */}
      <FeaturedAlumni alumni={mockAlumni} />
      
      {/* Upcoming events section */}
      <UpcomingEvents events={mockEvents} />
      
      {/* Latest news section */}
      <LatestNews news={mockNews} />
    </Layout>
  );
};

export default HomePage;