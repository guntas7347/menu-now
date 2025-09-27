import Link from "next/link";
import {
  ListRestart as Restaurant,
  Users,
  ShoppingCart,
  Menu,
  Smartphone,
  UserCheck,
  Calculator,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Restaurant className="h-16 w-16 text-orange-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Spice Garden Restaurant
          </h1>
          <p className="text-xl text-gray-600">
            Complete Menu & Billing Management System
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Staff Dashboard */}
          <Link href="/staff" className="group">
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border-l-4 border-blue-500">
              <div className="flex items-center mb-4">
                <Users className="h-8 w-8 text-blue-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">
                  Staff Dashboard
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Manage menus, pricing, deals, and restaurant operations
              </p>
              <span className="text-blue-600 font-medium group-hover:text-blue-800">
                Access Dashboard →
              </span>
            </div>
          </Link>

          {/* Billing Counter */}
          <Link href="/billing" className="group">
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border-l-4 border-green-500">
              <div className="flex items-center mb-4">
                <Calculator className="h-8 w-8 text-green-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">
                  Billing Counter
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Process orders, calculate bills, and manage transactions
              </p>
              <span className="text-green-600 font-medium group-hover:text-green-800">
                Open Billing →
              </span>
            </div>
          </Link>

          {/* Current Orders */}
          <Link href="/orders" className="group">
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border-l-4 border-orange-500">
              <div className="flex items-center mb-4">
                <ShoppingCart className="h-8 w-8 text-orange-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">
                  Current Orders
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                View and track all active customer orders
              </p>
              <span className="text-orange-600 font-medium group-hover:text-orange-800">
                View Orders →
              </span>
            </div>
          </Link>

          {/* Customer Menu */}
          <Link href="/menu" className="group">
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border-l-4 border-red-500">
              <div className="flex items-center mb-4">
                <Menu className="h-8 w-8 text-red-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">
                  Customer Menu
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Mobile-optimized menu for customer ordering
              </p>
              <span className="text-red-600 font-medium group-hover:text-red-800">
                View Menu →
              </span>
            </div>
          </Link>

          {/* Customer Login */}
          <Link href="/login" className="group">
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border-l-4 border-purple-500">
              <div className="flex items-center mb-4">
                <Smartphone className="h-8 w-8 text-purple-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">
                  Customer Login
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Mobile login for personalized ordering experience
              </p>
              <span className="text-purple-600 font-medium group-hover:text-purple-800">
                Customer Login →
              </span>
            </div>
          </Link>

          {/* QR Code Info */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-gray-500">
            <div className="flex items-center mb-4">
              <UserCheck className="h-8 w-8 text-gray-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900">
                QR Code Access
              </h3>
            </div>
            <p className="text-gray-600 mb-4">
              Customers can scan table QR codes to access the menu directly
            </p>
            <span className="text-gray-500">Scan & Order</span>
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="bg-orange-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                  <span className="text-orange-600 font-bold">1</span>
                </div>
                <p className="text-gray-600">
                  Customers scan QR code at their table
                </p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                  <span className="text-orange-600 font-bold">2</span>
                </div>
                <p className="text-gray-600">
                  Browse menu and place orders on mobile
                </p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                  <span className="text-orange-600 font-bold">3</span>
                </div>
                <p className="text-gray-600">
                  Staff processes orders and manages billing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
