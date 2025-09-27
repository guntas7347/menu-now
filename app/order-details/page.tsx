import { CircleCheck as CheckCircle, Clock, MapPin, Phone, Utensils, Star } from 'lucide-react';
import Link from 'next/link';

const orderDetails = {
  id: '#ORD001',
  status: 'confirmed',
  estimatedTime: '25-30 min',
  total: 1198,
  items: [
    { name: "Butter Chicken (Large)", quantity: 2, price: 740 },
    { name: "Garlic Naan", quantity: 4, price: 280 },
    { name: "Jeera Rice", quantity: 1, price: 120 }
  ],
  customer: {
    name: "John Doe",
    phone: "+91 9876543210",
    table: "Table 5"
  },
  restaurant: {
    name: "Spice Garden Restaurant",
    address: "123 Food Street, City Center",
    phone: "+91 9876543200"
  }
};

export default function OrderDetails() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Success Header */}
      <div className="bg-green-50 px-4 py-8">
        <div className="text-center">
          <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
          <p className="text-gray-600">Your delicious meal is being prepared</p>
          <p className="text-lg font-semibold text-green-600 mt-2">Order {orderDetails.id}</p>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Order Status */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Order Status</h2>
            <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
              Preparing
            </span>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-green-600 rounded-full w-4 h-4 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div>
                <p className="font-medium text-gray-900">Order Confirmed</p>
                <p className="text-sm text-gray-500">Your order has been received</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-yellow-500 rounded-full w-4 h-4 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div>
                <p className="font-medium text-gray-900">Being Prepared</p>
                <p className="text-sm text-gray-500">Our chefs are cooking your order</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-gray-300 rounded-full w-4 h-4"></div>
              <div>
                <p className="font-medium text-gray-500">Ready for Serving</p>
                <p className="text-sm text-gray-400">Will be served to your table</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center space-x-2 text-orange-600">
            <Clock className="h-5 w-5" />
            <span className="font-medium">Estimated time: {orderDetails.estimatedTime}</span>
          </div>
        </div>

        {/* Delivery Details */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Details</h3>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-gray-500" />
              <div>
                <p className="font-medium text-gray-900">{orderDetails.customer.table} - Dine In</p>
                <p className="text-sm text-gray-500">{orderDetails.restaurant.address}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-gray-500" />
              <div>
                <p className="font-medium text-gray-900">{orderDetails.customer.name}</p>
                <p className="text-sm text-gray-500">{orderDetails.customer.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
          
          <div className="space-y-3 mb-4">
            {orderDetails.items.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Utensils className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-900">{item.name}</span>
                  <span className="text-gray-500">x{item.quantity}</span>
                </div>
                <span className="font-medium text-gray-900">₹{item.price}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between text-lg font-semibold">
              <span>Total Amount</span>
              <span>₹{orderDetails.total}</span>
            </div>
          </div>
        </div>

        {/* Restaurant Info */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Restaurant Details</h3>
          
          <div className="space-y-3">
            <div>
              <p className="font-medium text-gray-900">{orderDetails.restaurant.name}</p>
              <p className="text-sm text-gray-500">{orderDetails.restaurant.address}</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Phone className="h-4 w-4 text-gray-500" />
              <span className="text-gray-600">{orderDetails.restaurant.phone}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
              </div>
              <span className="text-sm text-gray-600">4.8 (2.1k reviews)</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link
            href="/menu"
            className="w-full bg-orange-600 text-white py-3 rounded-lg flex items-center justify-center font-medium hover:bg-orange-700"
          >
            Order Again
          </Link>
          
          <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50">
            Need Help?
          </button>
        </div>

        <div className="text-center text-gray-500 text-sm">
          <p>Thank you for choosing Spice Garden!</p>
          <p className="mt-1">We'll notify you when your order is ready</p>
        </div>
      </div>
    </div>
  );
}