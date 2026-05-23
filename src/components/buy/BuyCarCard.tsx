'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Heart, ArrowRight, MapPin, Calendar, Fuel, Gauge, Settings } from 'lucide-react';

interface BuyCarCardProps {
  car: {
    id: string;
    name: string;
    image: string;
    images: string[];
    price: number;
    transmission: string;
    fuelType: string;
    seats: number;
    airConditioning: boolean;
    availability: 'Available' | 'Sold' | 'Reserved';
    rating: number;
    reviews: number;
    location: string;
    engine: string;
    horsepower: number;
    fuelConsumption: string;
    deposit: number;
    mileageLimit: number;
    fuelPolicy: string;
    returnCondition: string;
    features: string[];
    mileage: number;
    year: number;
    condition: string;
  };
  onViewDetails: (carId: string) => void;
  onBuyNow: (carId: string) => void;
}

export default function BuyCarCard({ car, onViewDetails, onBuyNow }: BuyCarCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 cursor-pointer group"
      onClick={() => onViewDetails(car.id)}
    >
      {/* Image Section */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={car.image}
          alt={car.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-300"
        >
          <Heart
            className={`h-5 w-5 ${isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
          />
        </button>

        {/* Availability Badge */}
        <div className="absolute top-4 left-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              car.availability === 'Available'
                ? 'bg-green-500 text-white'
                : car.availability === 'Sold'
                ? 'bg-red-500 text-white'
                : 'bg-yellow-500 text-white'
            }`}
          >
            {car.availability}
          </span>
        </div>

        {/* Condition Badge */}
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold">
            {car.condition}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Vehicle Name */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
          {car.name}
        </h3>

        {/* Specs */}
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center space-x-1">
            <Settings className="h-4 w-4" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Fuel className="h-4 w-4" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Gauge className="h-4 w-4" />
            <span>{car.mileage.toLocaleString()} km</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-2xl font-bold text-blue-600">{car.price.toLocaleString()}XAF</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-yellow-500">★</span>
            <span className="text-sm font-semibold text-gray-700">{car.rating}</span>
            <span className="text-sm text-gray-500">({car.reviews})</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
          <MapPin className="h-4 w-4" />
          <span>{car.location}</span>
        </div>

        {/* Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(car.id);
            }}
            className="flex-1 py-2.5 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-300 font-semibold"
          >
            View Details
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBuyNow(car.id);
            }}
            className="flex-1 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 font-semibold flex items-center justify-center space-x-2"
            disabled={car.availability !== 'Available'}
          >
            <span>Buy Now</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
