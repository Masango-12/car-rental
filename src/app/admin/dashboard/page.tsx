'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Car, 
  ShoppingCart, 
  TrendingUp, 
  DollarSign,
  Calendar,
  LogOut,
  MessageSquare
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();

  useEffect(() => {
    // Check if admin is logged in
    const adminSession = localStorage.getItem('adminSession');
    if (!adminSession) {
      router.push('/admin/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('adminSession');
    localStorage.removeItem('adminEmail');
    router.push('/admin/login');
  };

  // Mock data for dashboard
  const stats = [
    {
      title: 'Total Cars',
      value: '24',
      change: '+3 this month',
      icon: Car,
      color: 'bg-blue-500',
    },
    {
      title: 'Active Bookings',
      value: '18',
      change: '+5 this week',
      icon: Calendar,
      color: 'bg-green-500',
    },
    {
      title: 'Total Sales',
      value: '12',
      change: '+2 this month',
      icon: ShoppingCart,
      color: 'bg-purple-500',
    },
    {
      title: 'Revenue',
      value: '2.4M XAF',
      change: '+15% this month',
      icon: DollarSign,
      color: 'bg-yellow-500',
    },
  ];

  const recentBookings = [
    { id: '1', customer: 'John Doe', car: 'Toyota Prado 2024', date: '2024-05-23', status: 'Active', amount: '45000 XAF' },
    { id: '2', customer: 'Jane Smith', car: 'BMW X5 2024', date: '2024-05-22', status: 'Completed', amount: '72000 XAF' },
    { id: '3', customer: 'Mike Johnson', car: 'Mercedes C-Class', date: '2024-05-21', status: 'Pending', amount: '60000 XAF' },
    { id: '4', customer: 'Sarah Williams', car: 'Honda CR-V 2024', date: '2024-05-20', status: 'Active', amount: '33000 XAF' },
  ];

  const recentSales = [
    { id: '1', customer: 'Robert Brown', car: 'Toyota Prado 2024', date: '2024-05-23', status: 'Completed', amount: '35M XAF' },
    { id: '2', customer: 'Emily Davis', car: 'BMW X5 2024', date: '2024-05-22', status: 'Pending', amount: '45M XAF' },
    { id: '3', customer: 'David Wilson', car: 'Audi Q7 2024', date: '2024-05-21', status: 'Completed', amount: '48M XAF' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, Admin</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.title} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium">{stat.title}</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link href="/admin/cars" className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Car className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Manage Cars</h3>
                <p className="text-sm text-gray-600">Add, edit, or remove vehicles</p>
              </div>
            </div>
          </Link>

          <Link href="/admin/bookings" className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Bookings</h3>
                <p className="text-sm text-gray-600">View and manage rental bookings</p>
              </div>
            </div>
          </Link>

          <Link href="/admin/sales" className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Sales</h3>
                <p className="text-sm text-gray-600">Track vehicle sales</p>
              </div>
            </div>
          </Link>

          <Link href="/admin/messages" className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <MessageSquare className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Messages</h3>
                <p className="text-sm text-gray-600">Chat with clients</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Bookings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Recent Bookings</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{booking.customer}</p>
                      <p className="text-sm text-gray-600">{booking.car}</p>
                      <p className="text-xs text-gray-500">{booking.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{booking.amount}</p>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                        booking.status === 'Active' ? 'bg-green-100 text-green-800' :
                        booking.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Sales */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Recent Sales</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentSales.map((sale) => (
                  <div key={sale.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{sale.customer}</p>
                      <p className="text-sm text-gray-600">{sale.car}</p>
                      <p className="text-xs text-gray-500">{sale.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{sale.amount}</p>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                        sale.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {sale.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
