import { ArrowLeft, Plus, Minus, Trash2, MapPin, Clock, CreditCard } from 'lucide-react';
import Link from 'next/link';

const cartItems = [
  {
    id: 1,
    name: "Butter Chicken",
    customizations: ["Medium Spice", "Large Portion", "Extra Chicken"],
    price: 370,
    quantity: 2,
    total: 740,
    image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg"
  },
  {
    id: 2,
    name: "Garlic Naan",
    customizations: ["Extra Butter"],
    price: 70,
    quantity: 4,
    total: 280,
    image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg"
  },
  {
    id: 3,
    name: "Jeera Rice",
    customizations: [],
    price: 120,
    quantity: 1,
    total: 120,
    image: "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg"
  }
];

const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0);
const deliveryFee = 0; // Free for dine-in
const tax = Math.round(subtotal * 0.18);
const total = subtotal + deliveryFee + tax;

export default function Cart() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/menu" className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">Your Order</h1>
            <div></div>
          </div>
        </div>
      </header>

      <div className="pb-40">
        {/* Order Details */}
        <div className="bg-white border-b">
          <div className="px-4 py-4">
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-gray-500" />
              <div>
                <p className="font-medium text-gray-900">Table 5 - Dine In</p>
                <p className="text-sm text-gray-500">Spice Garden Restaurant</p>
              </div>
            </div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="bg-white">
          <div className="px-4 py-3 border-b">
            <h2 className="font-semibold text-gray-900">Order Items</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {cartItems.map((item) => (
              <div key={item.id} className="px-4 py-4">
                <div className="flex space-x-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-gray-900">{item.name}</h3>
                      <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    
                    {item.customizations.length > 0 && (
                      <div className="mb-2">
                        <div className="flex flex-wrap gap-1">
                          {item.customizations.map((custom, index) => (
                            <span key={index} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                              {custom}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center bg-gray-100 rounded-lg">
                        <button className="p-2 text-gray-600 hover:text-gray-800">
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="px-3 py-1 font-medium">{item.quantity}</span>
                        <button className="p-2 text-gray-600 hover:text-gray-800">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">₹{item.total}</p>
                        <p className="text-sm text-gray-500">₹{item.price} each</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add More Items */}
        <div className="mt-4 bg-white">
          <Link href="/menu" className="flex items-center justify-center p-4 text-orange-600 hover:bg-orange-50">
            <Plus className="h-5 w-5 mr-2" />
            <span className="font-medium">Add more items</span>
          </Link>
        </div>

        {/* Bill Details */}
        <div className="mt-4 bg-white">
          <div className="px-4 py-3 border-b">
            <h3 className="font-semibold text-gray-900">Bill Details</h3>
          </div>
          
          <div className="px-4 py-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Item Total</span>
              <span className="text-gray-900">₹{subtotal}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery Fee</span>
              <span className="text-green-600">
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Taxes & Charges</span>
              <span className="text-gray-900">₹{tax}</span>
            </div>
            
            <div className="border-t border-gray-200 pt-3">
              <div className="flex justify-between">
                <span className="text-lg font-semibold text-gray-900">Total Amount</span>
                <span className="text-lg font-bold text-gray-900">₹{total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Time */}
        <div className="mt-4 bg-white">
          <div className="px-4 py-4 flex items-center space-x-3">
            <Clock className="h-5 w-5 text-green-600" />
            <div>
              <p className="font-medium text-gray-900">Estimated Time</p>
              <p className="text-sm text-gray-500">25-30 minutes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Payment Section */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-gray-900">Total: ₹{total}</span>
            <span className="text-sm text-gray-500">25-30 min</span>
          </div>
        </div>
        
        <Link
          href="/order-details"
          className="w-full bg-orange-600 text-white py-3 rounded-lg flex items-center justify-center space-x-2 font-medium hover:bg-orange-700"
        >
          <CreditCard className="h-5 w-5" />
          <span>Place Order</span>
        </Link>
      </div>
    </div>
  );
}