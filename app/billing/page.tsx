import { ArrowLeft, Plus, Minus, Trash2, Calculator, CreditCard, Banknote } from 'lucide-react';
import Link from 'next/link';

const menuItems = [
  { id: 1, name: "Butter Chicken", price: 320, category: "Main Course" },
  { id: 2, name: "Paneer Tikka", price: 280, category: "Appetizer" },
  { id: 3, name: "Chicken Biryani", price: 350, category: "Rice" },
  { id: 4, name: "Garlic Naan", price: 60, category: "Bread" },
  { id: 5, name: "Dal Makhani", price: 220, category: "Main Course" },
  { id: 6, name: "Gulab Jamun", price: 120, category: "Dessert" },
];

const currentBill = [
  { id: 1, name: "Butter Chicken", price: 320, quantity: 2, total: 640 },
  { id: 3, name: "Chicken Biryani", price: 350, quantity: 1, total: 350 },
  { id: 4, name: "Garlic Naan", price: 60, quantity: 4, total: 240 },
];

const subtotal = currentBill.reduce((sum, item) => sum + item.total, 0);
const tax = Math.round(subtotal * 0.18);
const total = subtotal + tax;

export default function BillingCounter() {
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
              <h1 className="text-2xl font-bold text-gray-900">Billing Counter</h1>
            </div>
            <div className="flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-3 py-2">
                <option>Table 5</option>
                <option>Table 1</option>
                <option>Table 3</option>
                <option>Takeaway</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Menu Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Menu Items</h2>
              </div>
              
              <div className="p-6">
                <div className="mb-6">
                  <input
                    type="text"
                    placeholder="Search menu items..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {menuItems.map((item) => (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 cursor-pointer">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <span className="text-lg font-bold text-green-600">₹{item.price}</span>
                      </div>
                      <p className="text-sm text-gray-500 mb-3">{item.category}</p>
                      <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center space-x-2">
                        <Plus className="h-4 w-4" />
                        <span>Add to Bill</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Current Bill */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow sticky top-6">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Current Bill</h2>
                <p className="text-sm text-gray-500">Table 5</p>
              </div>
              
              <div className="p-6">
                {currentBill.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No items added</p>
                ) : (
                  <div className="space-y-4 mb-6">
                    {currentBill.map((item) => (
                      <div key={item.id} className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          <p className="text-sm text-gray-500">₹{item.price} each</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <button className="p-1 rounded-full hover:bg-gray-100">
                              <Minus className="h-4 w-4 text-gray-600" />
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button className="p-1 rounded-full hover:bg-gray-100">
                              <Plus className="h-4 w-4 text-gray-600" />
                            </button>
                          </div>
                          <div className="w-16 text-right">
                            <span className="font-medium">₹{item.total}</span>
                          </div>
                          <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {currentBill.length > 0 && (
                  <>
                    <div className="border-t border-gray-200 pt-4 space-y-2">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>₹{subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax (18%):</span>
                        <span>₹{tax}</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
                        <span>Total:</span>
                        <span>₹{total}</span>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 flex items-center justify-center space-x-2">
                        <CreditCard className="h-5 w-5" />
                        <span>Pay by Card</span>
                      </button>
                      <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center space-x-2">
                        <Banknote className="h-5 w-5" />
                        <span>Cash Payment</span>
                      </button>
                      <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 flex items-center justify-center space-x-2">
                        <Calculator className="h-5 w-5" />
                        <span>Split Bill</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}