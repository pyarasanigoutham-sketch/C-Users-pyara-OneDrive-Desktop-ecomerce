import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { User as UserIcon, Package, Heart, LogOut, Settings, MapPin } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

const Dashboard = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  // If not logged in, you shouldn't see dashboard
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    addToast('Successfully logged out', 'info');
    navigate('/login');
  };

  // Mock Orders Data
  const mockOrders = [
    { id: 'ORD-789312', date: 'Oct 24, 2026', total: 1299.99, status: 'Delivered', items: 2 },
    { id: 'ORD-789311', date: 'Sep 12, 2026', total: 45.00, status: 'Processing', items: 1 },
    { id: 'ORD-789310', date: 'Aug 05, 2026', total: 320.50, status: 'Shipped', items: 4 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return (
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold font-poppins text-premium-dark mb-6">Order History</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-100 text-gray-500 uppercase text-xs tracking-wider">
                    <th className="pb-4 font-semibold">Order ID</th>
                    <th className="pb-4 font-semibold">Date</th>
                    <th className="pb-4 font-semibold">Status</th>
                    <th className="pb-4 font-semibold">Total</th>
                    <th className="pb-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {mockOrders.map(order => (
                    <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-4 font-medium text-gray-900">{order.id}</td>
                      <td className="py-4 text-gray-600">{order.date}</td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'Processing' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 font-bold text-gray-900">{formatCurrency(order.total)} <span className="text-xs text-gray-500 font-normal">({order.items} items)</span></td>
                      <td className="py-4 text-right">
                        <button className="text-electric-orange hover:text-orange-600 font-medium transition-colors">View Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold font-poppins text-premium-dark mb-6">Profile Settings</h2>
            <form className="max-w-xl space-y-6" onSubmit={e => { e.preventDefault(); addToast('Profile updated!', 'success') }}>
               <div className="flex flex-col gap-1">
                 <label className="text-sm font-semibold text-gray-700">Full Name</label>
                 <input type="text" defaultValue={user.name} className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric-orange" />
               </div>
               <div className="flex flex-col gap-1">
                 <label className="text-sm font-semibold text-gray-700">Email Address (Read-only)</label>
                 <input type="email" defaultValue={user.email} disabled className="border border-gray-200 bg-gray-50 text-gray-500 rounded-xl px-4 py-3 cursor-not-allowed" />
               </div>
               <button type="submit" className="bg-premium-dark hover:bg-black text-white font-bold py-3 px-8 rounded-xl transition-all">
                  Save Changes
               </button>
            </form>
          </div>
        );
      case 'addresses': return (
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold font-poppins text-premium-dark">Saved Addresses</h2>
            <button className="text-sm font-semibold text-electric-orange hover:text-orange-600 border border-electric-orange px-4 py-2 rounded-lg hover:bg-orange-50 transition-all">+ Add New</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="border-2 border-electric-orange bg-orange-50 rounded-2xl p-6 relative">
                <span className="absolute top-4 right-4 text-xs font-bold text-electric-orange bg-orange-100 px-2 py-1 rounded">DEFAULT</span>
                <h3 className="font-bold text-gray-900 mb-2">{user.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                   123 Tech Avenue, Apt 4B<br />
                   Silicon Valley, CA 94025<br />
                   United States
                </p>
                <div className="flex gap-4">
                   <button className="text-sm font-semibold text-premium-dark hover:text-electric-orange transition-colors">Edit</button>
                   <button className="text-sm font-semibold text-gray-400 hover:text-red-500 transition-colors">Remove</button>
                </div>
             </div>
          </div>
        </div>
      );
      default:
        return <div>Section not found</div>;
    }
  };

  return (
    <div className="pb-16 max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-24">
          
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-100">
            <div className="w-14 h-14 bg-electric-orange text-white rounded-full flex items-center justify-center font-bold text-xl uppercase shadow-md font-poppins">
              {user.name?.charAt(0) || 'U'}
            </div>
            <div className="overflow-hidden">
              <h3 className="font-bold font-poppins text-premium-dark truncate">{user.name}</h3>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'orders' ? 'bg-premium-dark text-white shadow-md' : 'text-gray-600 hover:bg-gray-50 hover:text-premium-dark'}`}
            >
              <Package size={20} className={activeTab === 'orders' ? 'text-electric-orange' : 'text-gray-400'} /> Orders
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'profile' ? 'bg-premium-dark text-white shadow-md' : 'text-gray-600 hover:bg-gray-50 hover:text-premium-dark'}`}
            >
              <UserIcon size={20} className={activeTab === 'profile' ? 'text-electric-orange' : 'text-gray-400'} /> Profile
            </button>
            <button 
              onClick={() => setActiveTab('addresses')}
              className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'addresses' ? 'bg-premium-dark text-white shadow-md' : 'text-gray-600 hover:bg-gray-50 hover:text-premium-dark'}`}
            >
              <MapPin size={20} className={activeTab === 'addresses' ? 'text-electric-orange' : 'text-gray-400'} /> Addresses
            </button>
            
            <div className="border-t border-gray-100 my-2 pt-2"></div>
            
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl transition-all font-medium text-red-500 hover:bg-red-50"
            >
              <LogOut size={20} /> Sign Out
            </button>
          </nav>

        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        {renderContent()}
      </main>

    </div>
  );
};

export default Dashboard;
