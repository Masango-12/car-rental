'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Star } from 'lucide-react';

const featuredVehicles = [
  {
    id: 1,
    name: 'BMW X5 2024',
    type: 'SUV',
    price: 48000,
    salePrice: 27000000,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=400&q=80',
    available: true,
    features: ['5 Seats', 'Automatic', 'Petrol'],
    isForSale: false
  },
  {
    id: 2,
    name: 'Toyota Prado 2024',
    type: 'SUV',
    price: 45000,
    salePrice: 33000000,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80',
    available: true,
    features: ['7 Seats', 'Automatic', 'Diesel'],
    isForSale: true
  },
  {
    id: 3,
    name: 'Mercedes-Benz C-Class 2024',
    type: 'Sedan',
    price: 39000,
    salePrice: 21000000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&q=80',
    available: true,
    features: ['5 Seats', 'Automatic', 'Hybrid'],
    isForSale: false
  },
  {
    id: 4,
    name: 'Honda CR-V 2024',
    type: 'SUV',
    price: 33000,
    salePrice: 22800000,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=400&q=80',
    available: false,
    features: ['5 Seats', 'Automatic', 'Hybrid'],
    isForSale: false
  },
  {
    id: 5,
    name: 'Ford F-150 2024',
    type: 'Truck',
    price: 54000,
    salePrice: 36000000,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1583121274602-3e962d0f246b?auto=format&fit=crop&w=400&q=80',
    available: true,
    features: ['5 Seats', 'Automatic', 'Petrol'],
    isForSale: true
  },
  {
    id: 6,
    name: 'Range Rover Sport',
    type: 'SUV',
    price: 120000,
    salePrice: 45000000,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=400&q=80',
    available: true,
    features: ['5 Seats', 'Automatic', 'Petrol'],
    isForSale: true
  }
];

export default function FeaturedVehicles() {
  const router = useRouter();

  const handleRentNow = () => {
    router.push('/rent-cars');
  };

  const handleViewDetails = (vehicle: typeof featuredVehicles[0]) => {
    if (vehicle.isForSale) {
      router.push(`/buy-cars/${vehicle.id}`);
    } else {
      router.push(`/rent-cars/${vehicle.id}`);
    }
  };

  const handleBuyNow = (vehicle: typeof featuredVehicles[0]) => {
    router.push(`/buy-cars/${vehicle.id}`);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Vehicles
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular vehicles available for rent and purchase
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredVehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Vehicle Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {!vehicle.available && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Unavailable
                  </div>
                )}
                {vehicle.isForSale && (
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    For Sale
                  </div>
                )}
              </div>

              {/* Vehicle Details */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{vehicle.name}</h3>
                    <p className="text-gray-600">{vehicle.type}</p>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{vehicle.rating}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {vehicle.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      {vehicle.isForSale ? (
                        <div>
                          <p className="text-2xl font-bold text-blue-600">
                            {vehicle.salePrice.toLocaleString()}XAF
                          </p>
                          <p className="text-sm text-gray-600">Purchase Price</p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-2xl font-bold text-blue-600">
                            {vehicle.price.toLocaleString()}XAF/day
                          </p>
                          <p className="text-sm text-gray-600">Rental Price</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {vehicle.isForSale ? (
                    <>
                      <button
                        onClick={() => handleBuyNow(vehicle)}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 font-medium"
                      >
                        Buy Now
                      </button>
                      <button
                        onClick={() => handleViewDetails(vehicle)}
                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300 font-medium"
                      >
                        View Details
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={handleRentNow}
                        className={`flex-1 px-4 py-2 rounded-lg transition-colors duration-300 font-medium ${
                          vehicle.available
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                        disabled={!vehicle.available}
                      >
                        Rent Now
                      </button>
                      <button
                        onClick={() => handleViewDetails(vehicle)}
                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300 font-medium"
                      >
                        View Details
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 font-semibold">
            View All Vehicles
          </button>
        </motion.div>
      </div>
    </section>
  );
}
