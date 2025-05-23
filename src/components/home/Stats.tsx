// src/components/home/Stats.tsx
import React from 'react';
import { Users, Award, Calendar, GraduationCap } from 'lucide-react';

// Stats component displays key numbers about the alumni network
// You can customize the statistics to reflect your actual alumni data
const Stats: React.FC = () => {
  // Array of statistics to display
  const stats = [
    {
      id: 1,
      value: '5,000+',
      label: 'Alumni',
      icon: <Users className="h-6 w-6 text-primary-600" />,
    },
    {
      id: 2,
      value: '20+',
      label: 'Graduation Batches',
      icon: <GraduationCap className="h-6 w-6 text-primary-600" />,
    },
    {
      id: 3,
      value: '500+',
      label: 'Notable Achievements',
      icon: <Award className="h-6 w-6 text-primary-600" />,
    },
    {
      id: 4,
      value: '50+',
      label: 'Annual Events',
      icon: <Calendar className="h-6 w-6 text-primary-600" />,
    },
  ];

  return (
    <section className="py-16 bg-primary-700">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.id} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-primary-600 mb-2">{stat.value}</div>
              <div className="text-neutral-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;