import { ArrowLeft, Plus, CreditCard as Edit3, Trash2, TrendingUp, Users, ShoppingBag, Star } from 'lucide-react';
import Link from 'next/link';

const menuItems = [
  { id: 1, name: "Butter Chicken", category: "Main Course", price: 320, status: "Active", orders: 45 },
  { id: 2, name: "Paneer Tikka", category: "Appetizer", price: 280, status: "Active", orders: 32 },
  { id: 3, name: "Biryani", category: "Rice", price: 350, status: "Active", orders: 67 },
  { id: 4, name: "Naan", category: "Bread", price: 60, status: "Active", orders: 89 },
  { id: 5, name: "Dal Makhani", category: "Main Course", price: 220, status: "Out of Stock", orders: 23 },
];

const deals = [
  { id: 1, name: "Family Combo", discount: "20%", items: "2 Main + 4 Naan + 2 Rice", active: true },
  { id: 2, name: "Lunch Special", discount: "15%", items: "1 Main + 1 Rice + 1 Naan", active: true },
  { id: 3, name: "Weekend Feast", discount: "25%", items: "3 Main + 6 Naan + Dessert", active: false },
];

export default function StaffDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Staff Dashboard</h1>
            </div>
            <div className="text-sm text-gray-500">
              Welcome, Manager • Today: {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Today's Revenue</p>
                <p className="text-2xl font-bold text-gray-900">₹15,240</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100">
                <ShoppingBag className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Orders Today</p>
                <p className="text-2xl font-bold text-gray-900">47</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-orange-100">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Tables</p>
                <p className="text-2xl font-bold text-gray-900">12/20</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100">
                <Star className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Rating</p>
                <p className="text-2xl font-bold text-gray-900">4.8</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Menu Management */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">Menu Items</h2>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700">
                  <Plus className="h-4 w-4" />
                  <span>Add Item</span>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {menuItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          item.status === 'Active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{item.category} • ₹{item.price} • {item.orders} orders</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-blue-600">
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Deals & Offers */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">Deals & Offers</h2>
                <button className="bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-orange-700">
                  <Plus className="h-4 w-4" />
                  <span>Add Deal</span>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {deals.map((deal) => (
                  <div key={deal.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-medium text-gray-900">{deal.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          deal.active 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {deal.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-blue-600">
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{deal.items}</p>
                    <p className="text-lg font-semibold text-orange-600">{deal.discount} OFF</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link href="/billing" className="p-4 border border-gray-200 rounded-lg text-center hover:border-blue-300 hover:bg-blue-50">
                <div className="text-blue-600 font-medium">Billing Counter</div>
                <div className="text-sm text-gray-600 mt-1">Process orders</div>
              </Link>
              <Link href="/orders" className="p-4 border border-gray-200 rounded-lg text-center hover:border-green-300 hover:bg-green-50">
                <div className="text-green-600 font-medium">View Orders</div>
                <div className="text-sm text-gray-600 mt-1">Track progress</div>
              </Link>
              <button className="p-4 border border-gray-200 rounded-lg text-center hover:border-orange-300 hover:bg-orange-50">
                <div className="text-orange-600 font-medium">Reports</div>
                <div className="text-sm text-gray-600 mt-1">Sales analytics</div>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg text-center hover:border-purple-300 hover:bg-purple-50">
                <div className="text-purple-600 font-medium">Settings</div>
                <div className="text-sm text-gray-600 mt-1">Restaurant config</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}