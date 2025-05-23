// src/components/common/EventCard.tsx
import React from 'react';
import { Event } from '../../types';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

// Props interface for the EventCard component
interface EventCardProps {
  event: Event;
  onClick?: () => void;
}

// Helper function to format date
const formatDate = (dateString: string): string => {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

// EventCard component displays event information in a card format
const EventCard: React.FC<EventCardProps> = ({ event, onClick }) => {
  return (
    <div 
      className="card group cursor-pointer hover:translate-y-[-5px]"
      onClick={onClick}
    >
      {/* Event image */}
      <div className="h-48 overflow-hidden">
        <img 
          src={event.imageUrl || 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=600'} 
          alt={event.title} 
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <div className="p-5 space-y-4">
        {/* Event title */}
        <h3 className="text-lg font-semibold line-clamp-2">
          {event.title}
        </h3>
        
        {/* Event date and location */}
        <div className="space-y-2">
          <div className="flex items-center text-sm text-neutral-600">
            <Calendar className="h-4 w-4 text-primary-600 mr-2" />
            <span>{formatDate(event.date)}</span>
          </div>
          
          <div className="flex items-center text-sm text-neutral-600">
            <MapPin className="h-4 w-4 text-primary-600 mr-2" />
            <span>{event.location}</span>
          </div>
        </div>
        
        {/* Event description */}
        <p className="text-sm text-neutral-600 line-clamp-3">
          {event.description}
        </p>
        
        {/* Action buttons */}
        <div className="pt-2 flex space-x-2">
          <button className="flex-1 btn-primary text-sm">
            View Details
          </button>
          {event.registrationLink && (
            <a 
              href={event.registrationLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 btn-outline text-sm flex items-center justify-center"
            >
              Register
              <ExternalLink className="h-3.5 w-3.5 ml-1" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;