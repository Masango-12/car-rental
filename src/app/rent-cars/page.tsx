'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import BuySearchBar from '@/components/buy/BuySearchBar';
import CarCard from '@/components/rental/CarCard';
import VehicleDetails from '@/components/rental/VehicleDetails';
import BookingModal from '@/components/rental/BookingModal';
import RentalInformation from '@/components/rental/RentalInformation';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';

export const dynamic = 'force-dynamic';

// Mock data for available cars
const mockCars = [
  {
    id: '1',
    name: 'Toyota Prado 2024',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
    price: 45000,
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
    images: [
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80',
    ],
    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Cruise Control', 'Keyless Entry'],
  },
  {
    id: '2',
    name: 'BMW X5 2024',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=400&q=80',
    price: 72000,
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
  },
  {
    id: '3',
    name: 'Mercedes-Benz C-Class 2024',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=400&q=80',
    price: 60000,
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
  },
  {
    id: '4',
    name: 'Honda CR-V 2024',
    image: 'https://images.unsplash.com/photo-1568844293986-8c8b25c8e8b0?auto=format&fit=crop&w=800&q=80',
    price: 33000,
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
  },
  {
    id: '5',
    name: 'Ford F-150 2024',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80',
    price: 51000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    airConditioning: true,
    availability: 'Booked' as const,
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
  },
  {
    id: '6',
    name: 'Audi Q7 2024',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
    price: 66000,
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
  },
];

export default function RentCarsPage() {
  const searchParams = useSearchParams();
  const [selectedCar, setSelectedCar] = useState<typeof mockCars[0] | null>(null);
  const [isVehicleDetailsOpen, setIsVehicleDetailsOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [filteredCars, setFilteredCars] = useState(mockCars);
  const [sortBy, setSortBy] = useState('price-low');

  // Apply category filter from URL on mount
  const categoryParam = searchParams?.get('category');
  const filteredByCategory = useMemo(() => {
    if (categoryParam && categoryParam !== 'all') {
      let filtered = [...mockCars];
      filtered = filtered.filter(car => {
        const type = categoryParam.toLowerCase();
        if (type === 'suv') return car.seats >= 7;
        if (type === 'sedan') return car.seats === 5;
        if (type === 'luxury') return car.price >= 60000;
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
        if (type === 'luxury') return car.price >= 60000;
        if (type === 'truck') return car.name.toLowerCase().includes('truck') || car.name.toLowerCase().includes('f-150');
        return true;
      });
    }

    // Filter by year
    if (searchParams.year && searchParams.year !== 'All Years') {
      filtered = filtered.filter(car => car.name.includes(searchParams.year));
    }

    // Filter by transmission
    if (searchParams.transmission && searchParams.transmission !== 'All') {
      filtered = filtered.filter(car =>
        car.transmission.toLowerCase() === searchParams.transmission.toLowerCase()
      );
    }

    setFilteredCars(filtered);
  };

  const handleSort = (sortValue: string) => {
    setSortBy(sortValue);
    const sorted = [...filteredCars];

    switch (sortValue) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        sorted.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        break;
    }

    setFilteredCars(sorted);
  };

  const handleViewDetails = (carId: string) => {
    const car = mockCars.find((c) => c.id === carId);
    if (car) {
      setSelectedCar(car);
      setIsVehicleDetailsOpen(true);
    }
  };

  const handleRentNow = (carId: string) => {
    const car = mockCars.find((c) => c.id === carId);
    if (car) {
      setSelectedCar(car);
      setIsBookingModalOpen(true);
    }
  };

  const handleBookVehicle = (bookingData: { carId: string; pickupDate: string; returnDate: string; pickupLocation: string; totalPrice: number; insurance: boolean }) => {
    console.log('Booking data:', bookingData);
    setIsBookingModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Search Bar */}
          <BuySearchBar onSearch={handleSearch} />

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Available Cars */}
            <div className="w-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Available Cars ({displayCars.length})
                </h2>
                <select
                  value={sortBy}
                  onChange={(e) => handleSort(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="price-low">Sort by: Price (Low to High)</option>
                  <option value="price-high">Sort by: Price (High to Low)</option>
                  <option value="rating">Sort by: Rating</option>
                  <option value="newest">Sort by: Newest</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {displayCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    onViewDetails={handleViewDetails}
                    onRentNow={handleRentNow}
                  />
                ))}
              </div>

              {displayCars.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg">No cars found matching your criteria.</p>
                  <button
                    onClick={() => setFilteredCars(mockCars)}
                    className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Rental Information Section */}
          <RentalInformation />
        </div>
      </main>

      <Footer />

      {/* Vehicle Details Modal */}
      {selectedCar && (
        <VehicleDetails
          car={selectedCar}
          isOpen={isVehicleDetailsOpen}
          onClose={() => setIsVehicleDetailsOpen(false)}
          onBook={handleRentNow}
        />
      )}

      {/* Booking Modal */}
      {selectedCar && (
        <BookingModal
          car={selectedCar}
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          onConfirm={handleBookVehicle}
        />
      )}
    </div>
  );
}
