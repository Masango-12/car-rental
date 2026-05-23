'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import BuySearchBar from '@/components/buy/BuySearchBar';
import BuyFiltersSidebar from '@/components/buy/BuyFiltersSidebar';
import BuyCarCard from '@/components/buy/BuyCarCard';
import BuyInformation from '@/components/buy/BuyInformation';
import BuyModal from '@/components/buy/BuyModal';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import { SlidersHorizontal } from 'lucide-react';

export const dynamic = 'force-dynamic';

// Mock data for available cars for sale
const mockCars = [
  {
    id: '1',
    name: 'Toyota Prado 2024',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80',
    ],
    price: 35000000,
    transmission: 'Automatic',
    fuelType: 'Diesel',
    seats: 7,
    airConditioning: true,
    availability: 'Available' as const,
    rating: 4.8,
    reviews: 124,
    location: 'Yaoundé',
    engine: '2.8L 4-Cylinder',
    horsepower: 180,
    fuelConsumption: '8.5L/100km',
    deposit: 300000,
    mileageLimit: 200,
    fuelPolicy: 'Full to Full',
    returnCondition: 'Same condition as pickup',
    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Cruise Control', 'Keyless Entry'],
    mileage: 15000,
    year: 2024,
    condition: 'New',
  },
  {
    id: '2',
    name: 'BMW X5 2024',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=400&q=80',
    price: 45000000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    airConditioning: true,
    availability: 'Available' as const,
    rating: 4.7,
    reviews: 89,
    location: 'Douala',
    engine: '3.0L 6-Cylinder',
    horsepower: 335,
    fuelConsumption: '10.2L/100km',
    deposit: 400000,
    mileageLimit: 200,
    fuelPolicy: 'Full to Full',
    returnCondition: 'Same condition as pickup',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80',
    ],
    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Cruise Control', 'Keyless Entry', 'Premium Sound System'],
    mileage: 8000,
    year: 2024,
    condition: 'New',
  },
  {
    id: '3',
    name: 'Mercedes-Benz C-Class 2024',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=400&q=80',
    price: 38000000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    airConditioning: true,
    availability: 'Available' as const,
    rating: 4.9,
    reviews: 156,
    location: 'Buea',
    engine: '2.0L 4-Cylinder Turbo',
    horsepower: 255,
    fuelConsumption: '7.8L/100km',
    deposit: 350000,
    mileageLimit: 200,
    fuelPolicy: 'Full to Full',
    returnCondition: 'Same condition as pickup',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
    ],
    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Cruise Control', 'Keyless Entry', 'Premium Sound System'],
    mileage: 12000,
    year: 2024,
    condition: 'New',
  },
  {
    id: '4',
    name: 'Honda CR-V 2023',
    image: 'https://images.unsplash.com/photo-1568844293986-8c8b25c8e8b0?auto=format&fit=crop&w=800&q=80',
    price: 25000000,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    seats: 5,
    airConditioning: true,
    availability: 'Available' as const,
    rating: 4.6,
    reviews: 203,
    location: 'Yaoundé',
    engine: '2.0L 4-Cylinder Hybrid',
    horsepower: 212,
    fuelConsumption: '6.2L/100km',
    deposit: 240000,
    mileageLimit: 250,
    fuelPolicy: 'Full to Full',
    returnCondition: 'Same condition as pickup',
    images: [
      'https://images.unsplash.com/photo-1568844293986-8c8b25c8e8b0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80',
    ],
    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Cruise Control', 'Keyless Entry', 'Eco Mode'],
    mileage: 35000,
    year: 2023,
    condition: 'Used',
  },
  {
    id: '5',
    name: 'Ford F-150 2024',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80',
    price: 42000000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    airConditioning: true,
    availability: 'Sold' as const,
    rating: 4.5,
    reviews: 78,
    location: 'Douala',
    engine: '3.5L V6',
    horsepower: 400,
    fuelConsumption: '12.5L/100km',
    deposit: 420000,
    mileageLimit: 150,
    fuelPolicy: 'Full to Full',
    returnCondition: 'Same condition as pickup',
    images: [
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    ],
    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Cruise Control', 'Keyless Entry', 'Towing Package', 'Bed Liner'],
    mileage: 5000,
    year: 2024,
    condition: 'New',
  },
  {
    id: '6',
    name: 'Audi Q7 2024',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
    price: 48000000,
    transmission: 'Automatic',
    fuelType: 'Diesel',
    seats: 7,
    airConditioning: true,
    availability: 'Available' as const,
    rating: 4.8,
    reviews: 112,
    location: 'Bamenda',
    engine: '3.0L V6 TDI',
    horsepower: 286,
    fuelConsumption: '7.9L/100km',
    deposit: 450000,
    mileageLimit: 200,
    fuelPolicy: 'Full to Full',
    returnCondition: 'Same condition as pickup',
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80',
    ],
    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Cruise Control', 'Keyless Entry', 'Sunroof', 'Leather Seats', 'Third Row Seating'],
    mileage: 20000,
    year: 2024,
    condition: 'New',
  },
];

export default function BuyCarsPage() {
  const searchParams = useSearchParams();
  const [selectedCar, setSelectedCar] = useState<typeof mockCars[0] | null>(null);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const [filteredCars, setFilteredCars] = useState(mockCars);

  // Apply category filter from URL on mount
  const categoryParam = searchParams?.get('category');
  const filteredByCategory = useMemo(() => {
    if (categoryParam && categoryParam !== 'all') {
      let filtered = [...mockCars];
      filtered = filtered.filter(car => {
        const type = categoryParam.toLowerCase();
        if (type === 'suv') return car.seats >= 7;
        if (type === 'sedan') return car.seats === 5;
        if (type === 'luxury') return car.price >= 40000000;
        if (type === 'truck') return car.name.toLowerCase().includes('truck') || car.name.toLowerCase().includes('f-150');
        if (type === 'van') return car.seats >= 7; // Assuming vans have 7+ seats
        if (type === 'electric') return car.fuelType.toLowerCase() === 'hybrid' || car.fuelType.toLowerCase().includes('electric');
        return true;
      });
      return filtered;
    }
    return mockCars;
  }, [categoryParam]);

  // Use filteredByCategory if category is set, otherwise use filteredCars from search/filter
  const displayCars = categoryParam ? filteredByCategory : filteredCars;

  const handleSearch = (searchParams: {
    search: string;
    brand: string;
    priceRange: string;
    vehicleType: string;
    year: string;
    transmission: string;
  }) => {
    let filtered = [...mockCars];

    // Filter by search term
    if (searchParams.search) {
      filtered = filtered.filter(car =>
        car.name.toLowerCase().includes(searchParams.search.toLowerCase())
      );
    }

    // Filter by brand
    if (searchParams.brand && searchParams.brand !== 'All Brands') {
      filtered = filtered.filter(car =>
        car.name.toLowerCase().includes(searchParams.brand.toLowerCase())
      );
    }

    // Filter by price range
    if (searchParams.priceRange && searchParams.priceRange !== 'All Prices') {
      const [min, max] = searchParams.priceRange.split('-').map(Number);
      filtered = filtered.filter(car => car.price >= min && car.price <= max);
    }

    // Filter by vehicle type
    if (searchParams.vehicleType && searchParams.vehicleType !== 'All Types') {
      filtered = filtered.filter(car => {
        const type = searchParams.vehicleType.toLowerCase();
        if (type === 'suv') return car.seats >= 7;
        if (type === 'sedan') return car.seats === 5;
        if (type === 'luxury') return car.price >= 40000000;
        if (type === 'truck') return car.name.toLowerCase().includes('truck') || car.name.toLowerCase().includes('f-150');
        return true;
      });
    }

    // Filter by year
    if (searchParams.year && searchParams.year !== 'All Years') {
      filtered = filtered.filter(car => car.year === parseInt(searchParams.year));
    }

    // Filter by transmission
    if (searchParams.transmission && searchParams.transmission !== 'All') {
      filtered = filtered.filter(car =>
        car.transmission.toLowerCase() === searchParams.transmission.toLowerCase()
      );
    }

    setFilteredCars(filtered);
  };

  const handleFilterChange = (filters: {
    priceRange: string;
    brand: string;
    fuelType: string;
    transmission: string;
    condition: string;
    vehicleType: string;
    mileage: string;
    year: string;
  }) => {
    let filtered = [...mockCars];

    // Filter by price range
    if (filters.priceRange && filters.priceRange !== 'All Prices') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filtered = filtered.filter(car => car.price >= min && car.price <= max);
    }

    // Filter by brand
    if (filters.brand && filters.brand !== 'All Brands') {
      filtered = filtered.filter(car =>
        car.name.toLowerCase().includes(filters.brand.toLowerCase())
      );
    }

    // Filter by fuel type
    if (filters.fuelType && filters.fuelType !== 'All') {
      filtered = filtered.filter(car =>
        car.fuelType.toLowerCase() === filters.fuelType.toLowerCase()
      );
    }

    // Filter by transmission
    if (filters.transmission && filters.transmission !== 'All') {
      filtered = filtered.filter(car =>
        car.transmission.toLowerCase() === filters.transmission.toLowerCase()
      );
    }

    // Filter by condition
    if (filters.condition && filters.condition !== 'All') {
      filtered = filtered.filter(car =>
        car.condition.toLowerCase() === filters.condition.toLowerCase()
      );
    }

    // Filter by vehicle type
    if (filters.vehicleType && filters.vehicleType !== 'All Types') {
      filtered = filtered.filter(car => {
        const type = filters.vehicleType.toLowerCase();
        if (type === 'suv') return car.seats >= 7;
        if (type === 'sedan') return car.seats === 5;
        if (type === 'luxury') return car.price >= 40000000;
        if (type === 'truck') return car.name.toLowerCase().includes('truck') || car.name.toLowerCase().includes('f-150');
        return true;
      });
    }

    // Filter by mileage
    if (filters.mileage && filters.mileage !== 'All') {
      const maxMileage = parseInt(filters.mileage);
      filtered = filtered.filter(car => car.mileage <= maxMileage);
    }

    // Filter by year
    if (filters.year && filters.year !== 'All Years') {
      filtered = filtered.filter(car => car.year === parseInt(filters.year));
    }

    setFilteredCars(filtered);
  };

  const handleViewDetails = (carId: string) => {
    const car = mockCars.find((c) => c.id === carId);
    if (car) {
      setSelectedCar(car);
      window.location.href = `/buy-cars/${carId}`;
    }
  };

  const handleBuyNow = (carId: string) => {
    const car = mockCars.find((c) => c.id === carId);
    if (car) {
      setSelectedCar(car);
      setIsBuyModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <div className="bg-linear-to-r from-blue-600 to-blue-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">Buy Cars</h1>
            <p className="text-xl text-blue-100">
              Find your perfect vehicle from our extensive collection
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <BuySearchBar onSearch={handleSearch} />

        {/* Filters and Cars Grid */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setIsFilterSidebarOpen(true)}
            className="lg:hidden fixed bottom-4 right-4 z-50 bg-blue-600 text-white p-4 rounded-full shadow-lg"
          >
            <SlidersHorizontal className="h-6 w-6" />
          </button>

          {/* Filters Sidebar */}
          <div className="lg:w-64 shrink-0">
            <BuyFiltersSidebar
              onFilterChange={handleFilterChange}
              isOpen={isFilterSidebarOpen}
              onClose={() => setIsFilterSidebarOpen(false)}
            />
          </div>

          {/* Cars Grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Available Vehicles</h2>
              <span className="text-gray-600">{displayCars.length} vehicles</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayCars.map((car) => (
                <BuyCarCard
                  key={car.id}
                  car={car}
                  onViewDetails={handleViewDetails}
                  onBuyNow={handleBuyNow}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Buy Information Section */}
        <div className="mt-12">
          <BuyInformation />
        </div>
      </div>

      {/* Buy Modal */}
      {selectedCar && (
        <BuyModal
          isOpen={isBuyModalOpen}
          onClose={() => setIsBuyModalOpen(false)}
          car={selectedCar}
        />
      )}

      <Footer />
      </main>
    </div>
  );
}
