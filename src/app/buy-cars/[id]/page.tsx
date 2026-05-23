'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import BuyVehicleDetails from '@/components/buy/BuyVehicleDetails';
import BuyModal from '@/components/buy/BuyModal';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';

// Mock data - in a real app, this would come from an API
const mockCars: Record<string, {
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
  description?: string;
}> = {
  '1': {
    id: '1',
    name: 'Toyota Prado 2024',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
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
    description: 'Experience luxury and performance with this brand new Toyota Prado 2024. Featuring advanced safety features, premium interior, and powerful engine, this SUV is perfect for both city driving and off-road adventures.',
  },
  '2': {
    id: '2',
    name: 'BMW X5 2024',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80',
    ],
    price: 45000000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    airConditioning: true,
    availability: 'Available' as const,
    rating: 4.9,
    reviews: 89,
    location: 'Douala',
    engine: '3.0L V6',
    horsepower: 335,
    fuelConsumption: '10.2L/100km',
    deposit: 480000,
    mileageLimit: 150,
    fuelPolicy: 'Full to Full',
    returnCondition: 'Same condition as pickup',
    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Cruise Control', 'Keyless Entry', 'Sunroof', 'Leather Seats'],
    mileage: 8000,
    year: 2024,
    condition: 'New',
    description: 'The BMW X5 2024 combines luxury, performance, and versatility in one stunning package. With its powerful engine, advanced technology, and premium interior, this SUV delivers an exceptional driving experience.',
  },
  '3': {
    id: '3',
    name: 'Mercedes-Benz C-Class 2024',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
    ],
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
    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Cruise Control', 'Keyless Entry', 'Premium Sound System'],
    mileage: 12000,
    year: 2024,
    condition: 'New',
    description: 'The Mercedes-Benz C-Class 2024 represents the pinnacle of luxury sedans. With its elegant design, cutting-edge technology, and exceptional performance, this vehicle offers an unparalleled driving experience.',
  },
};

export default function VehicleDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  const carId = params.id as string;
  const car = mockCars[carId];

  if (!car) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Vehicle Not Found</h1>
          <button
            onClick={() => router.push('/buy-cars')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 font-semibold"
          >
            Back to Cars
          </button>
        </div>
      </div>
    );
  }

  const handleBack = () => {
    router.push('/buy-cars');
  };

  const handleBuyNow = () => {
    setIsBuyModalOpen(true);
  };

  const handleContactSeller = () => {
    // Contact seller logic would go here
    console.log('Contact seller');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <BuyVehicleDetails
        car={car}
        onBack={handleBack}
        onBuyNow={handleBuyNow}
        onContactSeller={handleContactSeller}
      />
      <BuyModal
        isOpen={isBuyModalOpen}
        onClose={() => setIsBuyModalOpen(false)}
        car={car}
      />
      <Footer />
    </div>
  );
}
