// src/components/home/FeaturedAlumni.tsx
import React from 'react';
import AlumniCard from '../common/AlumniCard';
import { Alumni } from '../../types';
import { ChevronRight } from 'lucide-react';

// Props interface for the FeaturedAlumni component
interface FeaturedAlumniProps {
  alumni: Alumni[];
}

// FeaturedAlumni component displays a selection of notable alumni
// This can be used on the homepage to highlight successful alumni
const FeaturedAlumni: React.FC<FeaturedAlumniProps> = ({ alumni }) => {
  // Take only the first 4 alumni to display
  const featuredAlumni = alumni.slice(0, 4);

  return (
    <section className="py-16 bg-neutral-50">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Featured Alumni</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Meet some of our distinguished alumni who have made significant contributions in their respective fields.
          </p>
        </div>

        {/* Alumni cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredAlumni.map((alumnus) => (
            <AlumniCard key={alumnus.id} alumni={alumnus} />
          ))}
        </div>

        {/* View all button */}
        <div className="text-center mt-10">
          <a
            href="/alumni/directory"
            className="inline-flex items-center text-primary-600 font-medium hover:text-primary-800 transition-colors"
          >
            View All Alumni
            <ChevronRight className="ml-1 h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedAlumni;