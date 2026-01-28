import React from 'react';
import { Menu, X, LogOut, Settings, TrendingUp } from 'lucide-react';

export default function Sidebar({ isOpen, toggleSidebar, currentPage, setCurrentPage }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'orders', label: 'Orders', icon: '🛒' },
    { id: 'tables', label: 'Tables', icon: '🪑' },
    { id: 'products', label: 'Products', icon: '🍽️' },
    { id: 'staff', label: 'Staff', icon: '👥' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'vat', label: 'VAT Report', icon: '📋' },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 md:hidden bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-2 rounded-lg shadow-lg hover:shadow-xl transition-all"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-900 via-indigo-900 to-slate-900 text-white transition-transform duration-300 z-40 shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        <div className="p-6 border-b border-indigo-700/50 bg-gradient-to-r from-indigo-900/50 to-blue-900/50 backdrop-blur">
          <div className="flex items-center gap-2">
            <div className="text-3xl">🍺</div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-200 to-indigo-200 bg-clip-text text-transparent">BarPro</h1>
              <p className="text-xs text-indigo-300 mt-0.5">Management Pro</p>
            </div>
          </div>
        </div>

        <nav className="mt-8 space-y-1 px-3">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentPage(item.id);
                if (window.innerWidth < 768) toggleSidebar();
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                currentPage === item.id
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-500/50 scale-105'
                  : 'text-indigo-100 hover:bg-indigo-700/40 hover:text-white'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700 space-y-2">
          <button className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition">
            <Settings size={18} />
            <span>Settings</span>
          </button>
          <button className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
}
