// src/components/common/AlumniCard.tsx
import React from 'react';
import { Alumni } from '../../types';
import { Building, Briefcase, CheckCircle } from 'lucide-react';

// Props interface for the AlumniCard component
interface AlumniCardProps {
  alumni: Alumni;
  onClick?: () => void;
}

// AlumniCard component displays an individual alumni in a card format
// Can be used in various sections like directory, spotlights, etc.
const AlumniCard: React.FC<AlumniCardProps> = ({ alumni, onClick }) => {
  return (
    <div 
      className="card group cursor-pointer hover:translate-y-[-5px]"
      onClick={onClick}
    >
      <div className="relative">
        {/* Profile image */}
        <div className="h-48 overflow-hidden">
          <img 
            src={alumni.profileImage || 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=600'} 
            alt={`${alumni.firstName} ${alumni.lastName}`} 
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        
        {/* Graduation year badge */}
        <div className="absolute top-3 right-3 bg-secondary-400 text-neutral-900 text-sm font-medium px-2.5 py-0.5 rounded-full">
          {alumni.graduationYear}
        </div>
        
        {/* Verification badge if verified */}
        {alumni.isVerified && (
          <div className="absolute bottom-3 right-3">
            <CheckCircle className="h-5 w-5 text-primary-600 bg-white rounded-full" />
          </div>
        )}
      </div>
      
      <div className="p-5 space-y-3">
        {/* Name */}
        <h3 className="text-lg font-semibold">
          {alumni.firstName} {alumni.lastName}
        </h3>
        
        {/* Batch */}
        <p className="text-sm text-neutral-500">
          {alumni.batch || `Batch ${alumni.graduationYear}`}
        </p>
        
        {/* Occupation and company if available */}
        {(alumni.currentOccupation || alumni.company) && (
          <div className="space-y-1.5">
            {alumni.currentOccupation && (
              <div className="flex items-center text-sm">
                <Briefcase className="h-4 w-4 text-neutral-400 mr-2" />
                <span>{alumni.currentOccupation}</span>
              </div>
            )}
            
            {alumni.company && (
              <div className="flex items-center text-sm">
                <Building className="h-4 w-4 text-neutral-400 mr-2" />
                <span>{alumni.company}</span>
              </div>
            )}
          </div>
        )}
        
        {/* Bio excerpt if available */}
        {alumni.bio && (
          <p className="text-sm text-neutral-600 line-clamp-2 mt-2">
            {alumni.bio}
          </p>
        )}
        
        {/* View profile button */}
        <div className="pt-2">
          <button className="w-full btn-outline text-sm">
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlumniCard;