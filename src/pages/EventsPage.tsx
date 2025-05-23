// src/pages/EventsPage.tsx
import React from 'react';
import Layout from '../components/layout/Layout';
import EventCard from '../components/common/EventCard';
import { mockEvents } from '../data/mockData';
import { Calendar } from 'lucide-react';

// EventsPage component displays a list of upcoming and past alumni events
const EventsPage: React.FC = () => {
  // Get current date for filtering events
  const currentDate = new Date();
  
  // Split events into upcoming and past
  const upcomingEvents = mockEvents.filter(
    event => new Date(event.date) >= currentDate
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const pastEvents = mockEvents.filter(
    event => new Date(event.date) < currentDate
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Layout>
      {/* Page header */}
      <div className="bg-primary-800 text-white py-12">
        <div className="container-custom">
          <div className="flex items-center mb-4">
            <Calendar className="h-8 w-8 mr-3" />
            <h1 className="text-3xl font-bold">Alumni Events</h1>
          </div>
          <p className="text-primary-100 max-w-2xl">
            Stay connected with the SIIT community through our various events. Join us for reunions, networking opportunities, and more.
          </p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="container-custom py-8">
        {/* Upcoming events section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>
          
          {upcomingEvents.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-neutral-600">No upcoming events scheduled at this time.</p>
              <p className="text-neutral-500 text-sm mt-2">Check back later for new events or subscribe to our newsletter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </section>
        
        {/* Past events section */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Past Events</h2>
          
          {pastEvents.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-neutral-600">No past events to display.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default EventsPage;