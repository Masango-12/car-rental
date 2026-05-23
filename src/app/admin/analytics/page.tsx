'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft,
  TrendingUp,
  DollarSign,
  Car,
  Users,
  Calendar,
  Download,
  Filter
} from 'lucide-react';
import Link from 'next/link';

export default function Analytics() {
  const router = useRouter();
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  useEffect(() => {
    const adminSession = localStorage.getItem('adminSession');
    if (!adminSession) {
      router.push('/admin/login');
    }
  }, [router]);

  // Mock data for analytics
  const revenueData = [
    { period: 'Jan', revenue: 1500000, bookings: 45, sales: 3 },
    { period: 'Feb', revenue: 1800000, bookings: 52, sales: 4 },
    { period: 'Mar', revenue: 2200000, bookings: 58, sales: 5 },
    { period: 'Apr', revenue: 1900000, bookings: 48, sales: 3 },
    { period: 'May', revenue: 2400000, bookings: 65, sales: 6 },
  ];

  const topCars = [
    { name: 'Toyota Prado 2024', bookings: 25, revenue: 1125000 },
    { name: 'BMW X5 2024', bookings: 18, revenue: 1296000 },
    { name: 'Mercedes-Benz C-Class', bookings: 15, revenue: 900000 },
    { name: 'Honda CR-V 2024', bookings: 12, revenue: 396000 },
    { name: 'Audi Q7 2024', bookings: 10, revenue: 660000 },
  ];

  const locationStats = [
    { location: 'Yaoundé', bookings: 85, revenue: 3400000 },
    { location: 'Douala', bookings: 72, revenue: 2880000 },
    { location: 'Buea', bookings: 35, revenue: 1400000 },
    { location: 'Bamenda', bookings: 28, revenue: 1120000 },
  ];

  const kpis = [
    {
      title: 'Total Revenue',
      value: '9.8M XAF',
      change: '+15.3%',
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      title: 'Total Bookings',
      value: '220',
      change: '+12.5%',
      icon: Calendar,
      color: 'bg-blue-500',
    },
    {
      title: 'Cars Rented',
      value: '18',
      change: '+5.2%',
      icon: Car,
      color: 'bg-purple-500',
    },
    {
      title: 'Active Users',
      value: '156',
      change: '+8.7%',
      icon: Users,
      color: 'bg-orange-500',
    },
  ];

  const formatRevenue = (value: number) => {
    return `${(value / 1000000).toFixed(1)}M XAF`;
  };

  const maxRevenue = Math.max(...revenueData.map(d => d.revenue));

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/admin/dashboard" className="text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
                <p className="text-sm text-gray-600">Track your business performance</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value as '7d' | '30d' | '90d' | '1y')}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                  <option value="90d">Last 90 Days</option>
                  <option value="1y">Last Year</option>
                </select>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="h-4 w-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi) => (
            <div key={kpi.title} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${kpi.color}`}>
                  <kpi.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex items-center gap-1 text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-medium">{kpi.change}</span>
                </div>
              </div>
              <h3 className="text-gray-600 text-sm font-medium">{kpi.title}</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Revenue Overview</h2>
            <div className="space-y-4">
              {revenueData.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 text-sm text-gray-600">{data.period}</div>
                  <div className="flex-1">
                    <div className="h-8 bg-gray-100 rounded-lg overflow-hidden">
                      <div
                        className="h-full bg-linear-to-r from-blue-500 to-blue-600 rounded-lg transition-all duration-300"
                        style={{ width: `${(data.revenue / maxRevenue) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="w-24 text-right">
                    <p className="font-semibold text-gray-900">{formatRevenue(data.revenue)}</p>
                    <p className="text-xs text-gray-600">{data.bookings} bookings</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Performing Cars */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Cars</h2>
            <div className="space-y-4">
              {topCars.map((car, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{car.name}</p>
                    <p className="text-sm text-gray-600">{car.bookings} bookings</p>
                  </div>
                  <p className="font-semibold text-gray-900">{formatRevenue(car.revenue)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Location Performance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Performance by Location</h2>
            <div className="space-y-4">
              {locationStats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    <p className="font-medium text-gray-900">{stat.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatRevenue(stat.revenue)}</p>
                    <p className="text-sm text-gray-600">{stat.bookings} bookings</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking vs Sales */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Bookings vs Sales</h2>
            <div className="space-y-4">
              {revenueData.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 text-sm text-gray-600">{data.period}</div>
                  <div className="flex-1 flex gap-2">
                    <div className="flex-1">
                      <div className="h-6 bg-blue-100 rounded-lg overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-lg"
                          style={{ width: `${(data.bookings / 70) * 100}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{data.bookings} bookings</p>
                    </div>
                    <div className="flex-1">
                      <div className="h-6 bg-green-100 rounded-lg overflow-hidden">
                        <div
                          className="h-full bg-green-500 rounded-lg"
                          style={{ width: `${(data.sales / 10) * 100}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{data.sales} sales</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span className="text-sm text-gray-600">Bookings</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-sm text-gray-600">Sales</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
