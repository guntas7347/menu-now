import { ArrowLeft, Plus, Minus, Star, Clock, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

// Sample data for customization
const menuItem = {
  id: 1,
  name: "Butter Chicken",
  description: "Tender chicken pieces cooked in a rich, creamy tomato-based gravy with aromatic spices and herbs. Served with your choice of bread or rice.",
  price: 320,
  image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg",
  rating: 4.8,
  time: "25-30 min",
  veg: false
};

const customizations = [
  {
    id: 'spice-level',
    title: 'Spice Level',
    required: true,
    options: [
      { id: 'mild', name: 'Mild', price: 0 },
      { id: 'medium', name: 'Medium', price: 0 },
      { id: 'hot', name: 'Hot', price: 0 },
      { id: 'extra-hot', name: 'Extra Hot', price: 0 },
    ]
  },
  {
    id: 'portion',
    title: 'Portion Size',
    required: true,
    options: [
      { id: 'regular', name: 'Regular', price: 0 },
      { id: 'large', name: 'Large', price: 50 },
      { id: 'jumbo', name: 'Jumbo', price: 100 },
    ]
  },
  {
    id: 'extras',
    title: 'Add Extras',
    required: false,
    options: [
      { id: 'extra-chicken', name: 'Extra Chicken', price: 80 },
      { id: 'extra-gravy', name: 'Extra Gravy', price: 40 },
      { id: 'cheese', name: 'Add Cheese', price: 30 },
      { id: 'cream', name: 'Extra Cream', price: 25 },
    ]
  },
  {
    id: 'sides',
    title: 'Recommended Sides',
    required: false,
    options: [
      { id: 'naan', name: 'Garlic Naan', price: 60 },
      { id: 'rice', name: 'Jeera Rice', price: 120 },
      { id: 'roti', name: 'Butter Roti (2 pcs)', price: 40 },
      { id: 'salad', name: 'Fresh Salad', price: 80 },
    ]
  }
];

export default function CustomizeItem({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/menu" className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">Customize</h1>
            <Link href="/cart" className="relative">
              <div className="bg-orange-600 p-2 rounded-full">
                <ShoppingCart className="h-5 w-5 text-white" />
              </div>
              <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                3
              </span>
            </Link>
          </div>
        </div>
      </header>

      <div className="pb-32">
        {/* Item Details */}
        <div className="bg-white">
          <img
            src={menuItem.image}
            alt={menuItem.name}
            className="w-full h-64 object-cover"
          />
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h1 className="text-2xl font-bold text-gray-900">{menuItem.name}</h1>
                  <div className={`w-4 h-4 rounded border-2 ${
                    menuItem.veg ? 'border-green-600' : 'border-red-600'
                  }`}>
                    <div className={`w-full h-full rounded ${
                      menuItem.veg ? 'bg-green-600' : 'bg-red-600'
                    }`}></div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span>{menuItem.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{menuItem.time}</span>
                  </div>
                </div>
              </div>
              <span className="text-2xl font-bold text-gray-900">₹{menuItem.price}</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">{menuItem.description}</p>
          </div>
        </div>

        {/* Customization Options */}
        <div className="mt-4 space-y-4">
          {customizations.map((section) => (
            <div key={section.id} className="bg-white">
              <div className="px-4 py-3 border-b">
                <h3 className="font-semibold text-gray-900">
                  {section.title}
                  {section.required && <span className="text-red-600 ml-1">*</span>}
                </h3>
              </div>
              <div className="px-4 py-2">
                <div className="space-y-2">
                  {section.options.map((option) => (
                    <label key={option.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-orange-300 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <input
                          type={section.required ? 'radio' : 'checkbox'}
                          name={section.id}
                          value={option.id}
                          className="text-orange-600 focus:ring-orange-500"
                        />
                        <span className="text-gray-900">{option.name}</span>
                      </div>
                      {option.price > 0 && (
                        <span className="text-gray-600">+₹{option.price}</span>
                      )}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Instructions */}
        <div className="mt-4 bg-white">
          <div className="px-4 py-3 border-b">
            <h3 className="font-semibold text-gray-900">Special Instructions</h3>
          </div>
          <div className="p-4">
            <textarea
              placeholder="Any special requests? (e.g., less oil, no onions, extra spicy)"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none"
            ></textarea>
          </div>
        </div>
      </div>

      {/* Bottom Add to Cart */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-gray-100 rounded-lg">
            <button className="p-2 text-gray-600 hover:text-gray-800">
              <Minus className="h-5 w-5" />
            </button>
            <span className="px-4 py-2 font-medium">1</span>
            <button className="p-2 text-gray-600 hover:text-gray-800">
              <Plus className="h-5 w-5" />
            </button>
          </div>
          
          <Link
            href="/cart"
            className="flex-1 bg-orange-600 text-white py-3 rounded-lg flex items-center justify-center space-x-2 font-medium hover:bg-orange-700"
          >
            <ShoppingCart className="h-5 w-5" />
            <span>Add to Cart • ₹370</span>
          </Link>
        </div>
      </div>
    </div>
  );
}