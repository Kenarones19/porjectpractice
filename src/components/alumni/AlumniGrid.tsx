// src/components/alumni/AlumniGrid.tsx
import React from 'react';
import AlumniCard from '../common/AlumniCard';
import { Alumni } from '../../types';

// Props interface for the AlumniGrid component
interface AlumniGridProps {
  alumni: Alumni[];
  onSelectAlumni: (alumni: Alumni) => void;
}

// AlumniGrid component displays a grid of alumni cards
// Used in the alumni directory page
const AlumniGrid: React.FC<AlumniGridProps> = ({ alumni, onSelectAlumni }) => {
  return (
    <div>
      {alumni.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-lg shadow-md">
          <p className="text-neutral-600">No alumni found matching your criteria.</p>
          <p className="text-neutral-500 text-sm mt-2">Try adjusting your filters or search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {alumni.map((alumnus) => (
            <AlumniCard 
              key={alumnus.id} 
              alumni={alumnus}
              onClick={() => onSelectAlumni(alumnus)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AlumniGrid;