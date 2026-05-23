'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Car, Truck, Zap, Users, Package, Shield } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'SUVs',
    icon: Truck,
    description: 'Spacious and versatile',
    count: 45,
    color: 'bg-blue-500',
    type: 'suv',
  },
  {
    id: 2,
    name: 'Sedans',
    icon: Car,
    description: 'Comfortable and efficient',
    count: 38,
    color: 'bg-green-500',
    type: 'sedan',
  },
  {
    id: 3,
    name: 'Luxury Cars',
    icon: Shield,
    description: 'Premium experience',
    count: 22,
    color: 'bg-purple-500',
    type: 'luxury',
  },
  {
    id: 4,
    name: 'Trucks',
    icon: Package,
    description: 'Heavy duty capability',
    count: 18,
    color: 'bg-orange-500',
    type: 'truck',
  },
  {
    id: 5,
    name: 'Vans',
    icon: Users,
    description: 'Group transportation',
    count: 15,
    color: 'bg-red-500',
    type: 'van',
  },
  {
    id: 6,
    name: 'Electric Vehicles',
    icon: Zap,
    description: 'Eco-friendly driving',
    count: 12,
    color: 'bg-yellow-500',
    type: 'electric',
  },
];

export default function VehicleCategories() {
  const router = useRouter();

  const handleCategoryClick = (category: typeof categories[0]) => {
    // Navigate to rent-cars page with category filter
    // TODO: Backend API Endpoint: GET /api/cars?category={category.type}&type=rental
    router.push(`/rent-cars?category=${category.type}`);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Vehicle Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our wide range of vehicle categories to find your perfect ride
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => handleCategoryClick(category)}
              >
                <div className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  {/* Icon */}
                  <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>

                  {/* Category Name */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {category.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-3">
                    {category.description}
                  </p>

                  {/* Count */}
                  <div className="text-sm font-semibold text-blue-600">
                    {category.count} vehicles
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Browse All Categories Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 font-semibold">
            Browse All Categories
          </button>
        </motion.div>
      </div>
    </section>
  );
}
