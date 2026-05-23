'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Search, Filter } from 'lucide-react';

interface BuySearchBarProps {
  onSearch: (searchParams: SearchParams) => void;
}

interface SearchParams {
  search: string;
  brand: string;
  priceRange: string;
  vehicleType: string;
  year: string;
  transmission: string;
}

const brands = ['All Brands', 'Toyota', 'BMW', 'Mercedes', 'Honda', 'Ford', 'Audi', 'Porsche'];
const vehicleTypes = ['All Types', 'SUV', 'Sedan', 'Luxury', 'Sports', 'Truck', 'Van'];
const priceRanges = ['All Prices', '0-10M XAF', '10M-20M XAF', '20M-50M XAF', '50M+ XAF'];
const years = ['All Years', '2024', '2023', '2022', '2021', '2020', '2019'];
const transmissions = ['All', 'Automatic', 'Manual'];

export default function BuySearchBar({ onSearch }: BuySearchBarProps) {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    search: '',
    brand: 'All Brands',
    priceRange: 'All Prices',
    vehicleType: 'All Types',
    year: 'All Years',
    transmission: 'All',
  });

  const handleSearch = () => {
    onSearch(searchParams);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl p-6 mb-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Search Input */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Search Vehicle</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or model..."
              value={searchParams.search}
              onChange={(e) => setSearchParams({ ...searchParams, search: e.target.value })}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
            />
          </div>
        </div>

        {/* Brand */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
          <select
            value={searchParams.brand}
            onChange={(e) => setSearchParams({ ...searchParams, brand: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
          >
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
          <select
            value={searchParams.priceRange}
            onChange={(e) => setSearchParams({ ...searchParams, priceRange: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
          >
            {priceRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        {/* Vehicle Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Type</label>
          <select
            value={searchParams.vehicleType}
            onChange={(e) => setSearchParams({ ...searchParams, vehicleType: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
          >
            {vehicleTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Year */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
          <select
            value={searchParams.year}
            onChange={(e) => setSearchParams({ ...searchParams, year: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Transmission */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Transmission</label>
          <select
            value={searchParams.transmission}
            onChange={(e) => setSearchParams({ ...searchParams, transmission: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
          >
            {transmissions.map((trans) => (
              <option key={trans} value={trans}>
                {trans}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Search Button */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={handleSearch}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 font-semibold flex items-center space-x-2 shadow-lg"
        >
          <Search className="h-5 w-5" />
          <span>Find Cars</span>
        </button>
      </div>
    </motion.div>
  );
}
