// src/components/alumni/AlumniFilter.tsx
import React, { useState } from 'react';
import { AlumniFilterOptions } from '../../types';
import { Search, Filter, SortAsc, SortDesc } from 'lucide-react';

// Props interface for the AlumniFilter component
interface AlumniFilterProps {
  onFilterChange: (filters: AlumniFilterOptions) => void;
  graduationYears: number[]; // Available graduation years
  batches: string[]; // Available batches
}

// AlumniFilter component provides filtering and search functionality for alumni directory
const AlumniFilter: React.FC<AlumniFilterProps> = ({
  onFilterChange,
  graduationYears,
  batches,
}) => {
  // State for filter options
  const [filters, setFilters] = useState<AlumniFilterOptions>({
    searchQuery: '',
    graduationYear: undefined,
    batch: undefined,
    sortBy: 'name',
    sortOrder: 'asc',
  });

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFilters = { ...filters, searchQuery: e.target.value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  // Handle graduation year filter change
  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value ? parseInt(e.target.value) : undefined;
    const newFilters = { ...filters, graduationYear: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  // Handle batch filter change
  const handleBatchChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value || undefined;
    const newFilters = { ...filters, batch: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  // Handle sort by change
  const handleSortByChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as 'name' | 'graduationYear' | 'recentlyAdded';
    const newFilters = { ...filters, sortBy: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  // Toggle sort order
  const toggleSortOrder = () => {
    const newSortOrder = filters.sortOrder === 'asc' ? 'desc' : 'asc';
    const newFilters = { ...filters, sortOrder: newSortOrder };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  // Reset all filters
  const resetFilters = () => {
    const newFilters: AlumniFilterOptions = {
      searchQuery: '',
      graduationYear: undefined,
      batch: undefined,
      sortBy: 'name',
      sortOrder: 'asc',
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      {/* Search input */}
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-neutral-400" />
        </div>
        <input
          type="text"
          className="input pl-10"
          placeholder="Search by name, occupation, or company..."
          value={filters.searchQuery}
          onChange={handleSearchChange}
        />
      </div>

      {/* Filter controls */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Graduation Year filter */}
        <div>
          <label htmlFor="yearFilter" className="block text-sm font-medium text-neutral-700 mb-1">
            Graduation Year
          </label>
          <select
            id="yearFilter"
            className="input"
            value={filters.graduationYear || ''}
            onChange={handleYearChange}
          >
            <option value="">All Years</option>
            {graduationYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Batch filter */}
        <div>
          <label htmlFor="batchFilter" className="block text-sm font-medium text-neutral-700 mb-1">
            Batch
          </label>
          <select
            id="batchFilter"
            className="input"
            value={filters.batch || ''}
            onChange={handleBatchChange}
          >
            <option value="">All Batches</option>
            {batches.map((batch) => (
              <option key={batch} value={batch}>
                {batch}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By filter */}
        <div>
          <label htmlFor="sortByFilter" className="block text-sm font-medium text-neutral-700 mb-1">
            Sort By
          </label>
          <select
            id="sortByFilter"
            className="input"
            value={filters.sortBy}
            onChange={handleSortByChange}
          >
            <option value="name">Name</option>
            <option value="graduationYear">Graduation Year</option>
            <option value="recentlyAdded">Recently Added</option>
          </select>
        </div>

        {/* Sort Order and Reset buttons */}
        <div className="flex items-end space-x-2">
          <button
            className="btn border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50"
            onClick={toggleSortOrder}
            aria-label="Toggle sort order"
          >
            {filters.sortOrder === 'asc' ? (
              <SortAsc className="h-5 w-5" />
            ) : (
              <SortDesc className="h-5 w-5" />
            )}
          </button>
          <button
            className="btn border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50 flex items-center"
            onClick={resetFilters}
          >
            <Filter className="h-4 w-4 mr-1" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlumniFilter;