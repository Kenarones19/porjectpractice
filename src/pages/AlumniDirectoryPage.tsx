// src/pages/AlumniDirectoryPage.tsx
import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import AlumniFilter from '../components/alumni/AlumniFilter';
import AlumniGrid from '../components/alumni/AlumniGrid';
import AlumniProfileModal from '../components/alumni/AlumniProfileModal';
import { Alumni, AlumniFilterOptions } from '../types';
import { mockAlumni } from '../data/mockData';
import { UsersRound } from 'lucide-react';

// AlumniDirectoryPage component displays a searchable and filterable directory of alumni
const AlumniDirectoryPage: React.FC = () => {
  // State for alumni list and filters
  const [alumni, setAlumni] = useState<Alumni[]>(mockAlumni);
  const [filteredAlumni, setFilteredAlumni] = useState<Alumni[]>(mockAlumni);
  const [selectedAlumni, setSelectedAlumni] = useState<Alumni | null>(null);
  
  // Extract available graduation years and batches from data
  const graduationYears = [...new Set(mockAlumni.map(a => a.graduationYear))].sort((a, b) => b - a);
  const batches = [...new Set(mockAlumni.map(a => a.batch).filter(Boolean) as string[])].sort();

  // Handle filter changes
  const handleFilterChange = (filters: AlumniFilterOptions) => {
    let result = [...alumni];
    
    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(a => 
        `${a.firstName} ${a.lastName}`.toLowerCase().includes(query) ||
        (a.currentOccupation && a.currentOccupation.toLowerCase().includes(query)) ||
        (a.company && a.company.toLowerCase().includes(query))
      );
    }
    
    // Filter by graduation year
    if (filters.graduationYear) {
      result = result.filter(a => a.graduationYear === filters.graduationYear);
    }
    
    // Filter by batch
    if (filters.batch) {
      result = result.filter(a => a.batch === filters.batch);
    }
    
    // Sort results
    if (filters.sortBy) {
      result.sort((a, b) => {
        switch (filters.sortBy) {
          case 'name':
            return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
          case 'graduationYear':
            return a.graduationYear - b.graduationYear;
          case 'recentlyAdded':
            // In a real application, you would have a 'createdAt' field to sort by
            return 0;
          default:
            return 0;
        }
      });
      
      // Apply sort order
      if (filters.sortOrder === 'desc') {
        result.reverse();
      }
    }
    
    setFilteredAlumni(result);
  };

  // Handle alumni selection for profile view
  const handleSelectAlumni = (alumni: Alumni) => {
    setSelectedAlumni(alumni);
  };

  // Close alumni profile modal
  const handleCloseModal = () => {
    setSelectedAlumni(null);
  };

  return (
    <Layout>
      {/* Page header */}
      <div className="bg-primary-800 text-white py-12">
        <div className="container-custom">
          <div className="flex items-center mb-4">
            <UsersRound className="h-8 w-8 mr-3" />
            <h1 className="text-3xl font-bold">Alumni Directory</h1>
          </div>
          <p className="text-primary-100 max-w-2xl">
            Browse and search for alumni from SIIT Senior High School. Connect with your former classmates and see where they are now.
          </p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="container-custom py-8">
        {/* Filter controls */}
        <AlumniFilter 
          onFilterChange={handleFilterChange}
          graduationYears={graduationYears}
          batches={batches}
        />
        
        {/* Results summary */}
        <div className="mb-6">
          <p className="text-neutral-600">
            Showing <span className="font-medium">{filteredAlumni.length}</span> alumni
            {filteredAlumni.length !== alumni.length && (
              <span> (filtered from {alumni.length})</span>
            )}
          </p>
        </div>
        
        {/* Alumni grid */}
        <AlumniGrid 
          alumni={filteredAlumni}
          onSelectAlumni={handleSelectAlumni}
        />
        
        {/* Alumni profile modal */}
        <AlumniProfileModal 
          alumni={selectedAlumni}
          onClose={handleCloseModal}
        />
      </div>
    </Layout>
  );
};

export default AlumniDirectoryPage;