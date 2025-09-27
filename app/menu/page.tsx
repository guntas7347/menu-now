import { Search, ShoppingCart, Star, Clock, Filter } from 'lucide-react';
import Link from 'next/link';

const categories = [
  { id: 'all', name: 'All', count: 24 },
  { id: 'appetizers', name: 'Appetizers', count: 6 },
  { id: 'main', name: 'Main Course', count: 8 },
  { id: 'rice', name: 'Rice & Biryani', count: 4 },
  { id: 'bread', name: 'Breads', count: 3 },
  { id: 'desserts', name: 'Desserts', count: 3 },
];

const menuItems = [
  {
    id: 1,
    name: "Butter Chicken",
    description: "Tender chicken in creamy tomato gravy",
    price: 320,
    image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg",
    category: "main",
    rating: 4.8,
    time: "25-30 min",
    bestseller: true,
    veg: false
  },
  {
    id: 2,
    name: "Paneer Tikka",
    description: "Grilled cottage cheese with aromatic spices",
    price: 280,
    image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg",
    category: "appetizers",
    rating: 4.6,
    time: "15-20 min",
    bestseller: false,
    veg: true
  },
  {
    id: 3,
    name: "Chicken Biryani",
    description: "Fragrant basmati rice with tender chicken",
    price: 350,
    image: "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
    category: "rice",
    rating: 4.9,
    time: "35-40 min",
    bestseller: true,
    veg: false
  },
  {
    id: 4,
    name: "Garlic Naan",
    description: "Fresh bread topped with garlic and butter",
    price: 60,
    image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg",
    category: "bread",
    rating: 4.7,
    time: "10-15 min",
    bestseller: false,
    veg: true
  },
  {
    id: 5,
    name: "Dal Makhani",
    description: "Rich and creamy black lentil curry",
    price: 220,
    image: "https://images.pexels.com/photos/4198018/pexels-photo-4198018.jpeg",
    category: "main",
    rating: 4.5,
    time: "20-25 min",
    bestseller: false,
    veg: true
  },
  {
    id: 6,
    name: "Gulab Jamun",
    description: "Traditional sweet dumplings in sugar syrup",
    price: 120,
    image: "https://images.pexels.com/photos/4449068/pexels-photo-4449068.jpeg",
    category: "desserts",
    rating: 4.4,
    time: "5-10 min",
    bestseller: false,
    veg: true
  },
];

export default function CustomerMenu() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Spice Garden</h1>
              <p className="text-sm text-gray-600">Table 5 • Dine In</p>
            </div>
            <Link href="/cart" className="relative">
              <div className="bg-orange-600 p-2 rounded-full">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
              <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                3
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Search */}
      <div className="px-4 py-4 bg-white border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search for dishes..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 py-4 bg-white border-b">
        <div className="flex space-x-2 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium ${
                category.id === 'all'
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="px-4 py-3 bg-white border-b">
        <button className="flex items-center space-x-2 text-gray-700">
          <Filter className="h-4 w-4" />
          <span className="text-sm">Filters</span>
        </button>
      </div>

      {/* Menu Items */}
      <div className="px-4 py-4">
        <div className="space-y-4">
          {menuItems.map((item) => (
            <Link key={item.id} href={`/customize/${item.id}`}>
              <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
                <div className="flex space-x-4">
                  <div className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-gray-900">{item.name}</h3>
                          <div className={`w-3 h-3 rounded border-2 ${
                            item.veg ? 'border-green-600' : 'border-red-600'
                          }`}>
                            <div className={`w-full h-full rounded ${
                              item.veg ? 'bg-green-600' : 'bg-red-600'
                            }`}></div>
                          </div>
                        </div>
                        {item.bestseller && (
                          <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full mt-1">
                            Bestseller
                          </span>
                        )}
                      </div>
                      <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">{item.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span>{item.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{item.time}</span>
                        </div>
                      </div>
                      
                      <button className="bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-700">
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Cart */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
        <Link
          href="/cart"
          className="w-full bg-orange-600 text-white py-3 rounded-lg flex items-center justify-center space-x-2 font-medium"
        >
          <ShoppingCart className="h-5 w-5" />
          <span>View Cart (3 items)</span>
          <span>₹890</span>
        </Link>
      </div>

      {/* Add padding to prevent content from being hidden behind the fixed cart */}
      <div className="h-20"></div>
    </div>
  );
}