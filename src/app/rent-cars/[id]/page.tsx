'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, MapPin, Calendar, Users, Fuel, Settings, Shield, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import BookingModal from '@/components/rental/BookingModal';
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
  availability: 'Available' | 'Booked' | 'Limited';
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
    features: ['GPS Navigation', 'Bluetooth', 'USB Charging', 'Backup Camera', 'Cruise Control', 'Keyless Entry'],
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
    price: 72000,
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
  },
};

export default function VehicleDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const carId = params.id as string;
  const [selectedImage, setSelectedImage] = useState(0);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const car = mockCars[carId];

  if (!car) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Vehicle Not Found</h1>
              <button
                onClick={() => router.push('/rent-cars')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Back to Rentals
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : i < rating
            ? 'text-yellow-400 fill-current opacity-50'
            : 'text-gray-300'
        }`}
      />
    ));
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
          {/* Back Button */}
          <button
            onClick={() => router.push('/rent-cars')}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Rentals</span>
          </button>

          {/* Vehicle Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{car.name}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">{renderStars(car.rating)}</div>
              <span className="text-gray-600">{car.rating} ({car.reviews} reviews)</span>
              <span className="text-gray-400">•</span>
              <div className="flex items-center text-gray-600">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{car.location}</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="relative h-96 rounded-xl overflow-hidden mb-4">
                  <Image
                    src={car.images[selectedImage]}
                    alt={car.name}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto">
                  {car.images.map((image: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative h-20 w-32 rounded-lg overflow-hidden shrink-0 border-2 transition-colors ${
                        selectedImage === index ? 'border-blue-600' : 'border-transparent'
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${car.name} ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Quick Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                <div className="flex items-center space-x-2 p-4 bg-white rounded-lg shadow">
                  <Settings className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="text-xs text-gray-600">Transmission</div>
                    <div className="font-semibold text-gray-900">{car.transmission}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 p-4 bg-white rounded-lg shadow">
                  <Fuel className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="text-xs text-gray-600">Fuel Type</div>
                    <div className="font-semibold text-gray-900">{car.fuelType}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 p-4 bg-white rounded-lg shadow">
                  <Users className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="text-xs text-gray-600">Seats</div>
                    <div className="font-semibold text-gray-900">{car.seats}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 p-4 bg-white rounded-lg shadow">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="text-xs text-gray-600">Location</div>
                    <div className="font-semibold text-gray-900">{car.location}</div>
                  </div>
                </div>
              </motion.div>

              {/* Full Specifications */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white rounded-xl p-6 shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Engine</div>
                    <div className="font-semibold text-gray-900">{car.engine}</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Horsepower</div>
                    <div className="font-semibold text-gray-900">{car.horsepower} HP</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Fuel Consumption</div>
                    <div className="font-semibold text-gray-900">{car.fuelConsumption}</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Air Conditioning</div>
                    <div className="font-semibold text-gray-900">
                      {car.airConditioning ? 'Yes' : 'No'}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white rounded-xl p-6 shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Features</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {car.features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Rental Policies */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-white rounded-xl p-6 shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Rental Policies</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Shield className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Deposit Required</div>
                      <div className="text-sm text-gray-600">{car.deposit.toLocaleString()}XAF refundable deposit</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Clock className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Mileage Limit</div>
                      <div className="text-sm text-gray-600">{car.mileageLimit} km per day included</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Fuel className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Fuel Policy</div>
                      <div className="text-sm text-gray-600">{car.fuelPolicy}</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Return Condition</div>
                      <div className="text-sm text-gray-600">{car.returnCondition}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white rounded-xl p-6 shadow sticky top-24"
              >
                <div className="mb-6">
                  <div className="text-3xl font-bold text-blue-600">{car.price.toLocaleString()}XAF</div>
                  <div className="text-gray-600">/day</div>
                </div>

                <div className="mb-6">
                  <div className="text-sm text-gray-600 mb-2">Availability</div>
                  <div
                    className={`font-semibold ${
                      car.availability === 'Available' ? 'text-green-600' : 
                      car.availability === 'Booked' ? 'text-red-600' : 'text-yellow-600'
                    }`}
                  >
                    {car.availability}
                  </div>
                </div>

                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  disabled={car.availability === 'Booked'}
                  className={`w-full py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 transition-colors duration-300 mb-4 ${
                    car.availability === 'Booked'
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {car.availability === 'Booked' ? 'Currently Booked' : (
                    <>
                      <span>Rent This Car</span>
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </button>

                <div className="border-t border-gray-200 pt-4">
                  <div className="text-sm text-gray-600 mb-2">Need help?</div>
                  <div className="text-sm text-gray-900">Contact our support team</div>
                  <div className="text-sm text-blue-600">support@autohub.com</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Booking Modal */}
      <BookingModal
        car={car}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        onConfirm={handleBookVehicle}
      />
    </div>
  );
}
