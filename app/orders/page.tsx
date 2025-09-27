import { ArrowLeft, Clock, CircleCheck as CheckCircle, CircleAlert as AlertCircle, Users, Timer } from 'lucide-react';
import Link from 'next/link';

const orders = [
  {
    id: '#001',
    table: 'Table 5',
    customer: 'John Doe',
    phone: '+91 9876543210',
    items: ['Butter Chicken', 'Naan (2)', 'Biryani'],
    total: 850,
    status: 'preparing',
    time: '15 min ago',
    estimatedTime: '10 min'
  },
  {
    id: '#002',
    table: 'Table 12',
    customer: 'Sarah Wilson',
    phone: '+91 9876543211',
    items: ['Paneer Tikka', 'Dal Makhani', 'Roti (4)'],
    total: 680,
    status: 'ready',
    time: '8 min ago',
    estimatedTime: 'Ready'
  },
  {
    id: '#003',
    table: 'Takeaway',
    customer: 'Mike Johnson',
    phone: '+91 9876543212',
    items: ['Chicken Curry', 'Rice', 'Naan (3)', 'Lassi'],
    total: 920,
    status: 'new',
    time: '2 min ago',
    estimatedTime: '20 min'
  },
  {
    id: '#004',
    table: 'Table 8',
    customer: 'Priya Sharma',
    phone: '+91 9876543213',
    items: ['Veg Biryani', 'Raita', 'Gulab Jamun'],
    total: 450,
    status: 'completed',
    time: '25 min ago',
    estimatedTime: 'Delivered'
  },
  {
    id: '#005',
    table: 'Table 3',
    customer: 'David Chen',
    phone: '+91 9876543214',
    items: ['Fish Curry', 'Rice', 'Naan (2)'],
    total: 720,
    status: 'preparing',
    time: '12 min ago',
    estimatedTime: '8 min'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'new': return 'bg-blue-100 text-blue-800';
    case 'preparing': return 'bg-yellow-100 text-yellow-800';
    case 'ready': return 'bg-green-100 text-green-800';
    case 'completed': return 'bg-gray-100 text-gray-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'new': return <AlertCircle className="h-5 w-5 text-blue-600" />;
    case 'preparing': return <Clock className="h-5 w-5 text-yellow-600" />;
    case 'ready': return <CheckCircle className="h-5 w-5 text-green-600" />;
    case 'completed': return <CheckCircle className="h-5 w-5 text-gray-600" />;
    default: return <Clock className="h-5 w-5 text-gray-600" />;
  }
};

export default function CurrentOrders() {
  const activeOrders = orders.filter(order => order.status !== 'completed');
  const completedOrders = orders.filter(order => order.status === 'completed');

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
              <h1 className="text-2xl font-bold text-gray-900">Current Orders</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                Last updated: {new Date().toLocaleTimeString()}
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Refresh
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100">
                <AlertCircle className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">New Orders</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders.filter(o => o.status === 'new').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-100">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Preparing</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders.filter(o => o.status === 'preparing').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Ready</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders.filter(o => o.status === 'ready').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Active</p>
                <p className="text-2xl font-bold text-gray-900">{activeOrders.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Active Orders */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Orders</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activeOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg shadow border-l-4 border-l-orange-500">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg font-bold text-gray-900">{order.id}</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                    {getStatusIcon(order.status)}
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Table:</span>
                      <span className="font-medium">{order.table}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Customer:</span>
                      <span className="font-medium">{order.customer}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium">{order.phone}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Items:</h4>
                    <ul className="space-y-1">
                      {order.items.map((item, index) => (
                        <li key={index} className="text-gray-600 text-sm">• {item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div>
                      <span className="text-2xl font-bold text-green-600">₹{order.total}</span>
                      <p className="text-sm text-gray-500">{order.time}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <Timer className="h-4 w-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-900">{order.estimatedTime}</span>
                      </div>
                      <div className="mt-2 space-x-2">
                        {order.status === 'new' && (
                          <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                            Start Preparing
                          </button>
                        )}
                        {order.status === 'preparing' && (
                          <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                            Mark Ready
                          </button>
                        )}
                        {order.status === 'ready' && (
                          <button className="bg-purple-600 text-white px-3 py-1 rounded text-sm hover:bg-purple-700">
                            Complete Order
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Orders */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recently Completed</h2>
          <div className="bg-white rounded-lg shadow">
            <div className="divide-y divide-gray-200">
              {completedOrders.map((order) => (
                <div key={order.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="font-medium text-gray-900">{order.id}</span>
                      <span className="text-gray-600">{order.table}</span>
                      <span className="text-gray-600">{order.customer}</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                        Completed
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-green-600">₹{order.total}</span>
                      <p className="text-sm text-gray-500">{order.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}