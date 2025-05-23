// src/components/home/UpcomingEvents.tsx
import React from 'react';
import EventCard from '../common/EventCard';
import { Event } from '../../types';
import { ChevronRight } from 'lucide-react';

// Props interface for the UpcomingEvents component
interface UpcomingEventsProps {
  events: Event[];
}

// UpcomingEvents component displays a list of upcoming alumni events
// This can be used on the homepage to promote future gatherings
const UpcomingEvents: React.FC<UpcomingEventsProps> = ({ events }) => {
  // Take the first 3 events
  const upcomingEvents = events.slice(0, 3);

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Upcoming Events</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Join us for these upcoming alumni events and reconnect with your classmates and teachers.
          </p>
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {/* View all button */}
        <div className="text-center mt-10">
          <a
            href="/events"
            className="inline-flex items-center text-primary-600 font-medium hover:text-primary-800 transition-colors"
          >
            View All Events
            <ChevronRight className="ml-1 h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;