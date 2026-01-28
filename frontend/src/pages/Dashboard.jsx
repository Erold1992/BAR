import React, { useState, useEffect } from 'react';
import { tableAPI, orderAPI, analyticsAPI } from '../api/client';
import { TrendingUp, Users, DollarSign, ShoppingCart } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalTables: 0,
    occupiedTables: 0,
    availableTables: 0,
    todaySales: 0,
    todayOrders: 0,
    todayVAT: 0,
  });
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [tablesRes, ordersRes, analyticsRes] = await Promise.all([
        tableAPI.getAll(),
        orderAPI.getAll({}),
        analyticsAPI.getDaily(),
      ]);

      const allTables = tablesRes.data;
      const allOrders = ordersRes.data;
      const todayAnalytics = analyticsRes.data;

      setTables(allTables);

      setStats({
        totalTables: allTables.length,
        occupiedTables: allTables.filter(t => t.status === 'occupied').length,
        availableTables: allTables.filter(t => t.status === 'available').length,
        todaySales: todayAnalytics.total_sales || 0,
        todayOrders: todayAnalytics.orders_count || 0,
        todayVAT: todayAnalytics.total_vat || 0,
      });

      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const StatCard = ({ label, value, icon: Icon, color, subtext }) => (
    <div className={`group relative bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden`}>
      <div className={`absolute inset-0 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{label}</p>
          <p className={`text-3xl font-bold mt-2 bg-gradient-to-r ${color} bg-clip-text text-transparent`}>{value}</p>
          {subtext && <p className="text-xs text-gray-500 mt-1">{subtext}</p>}
        </div>
        <div className={`rounded-lg p-3 bg-gradient-to-r ${color} text-white opacity-80 group-hover:opacity-100 transition-opacity`}>
          {Icon && <Icon size={24} />}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return <div className="flex items-center justify-center py-20"><div className="text-center"><div className="text-5xl mb-4">⏳</div><p className="text-xl text-gray-600">Loading Dashboard...</p></div></div>;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="md:flex md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Welcome to BarPro</h1>
          <p className="text-gray-600 mt-2 text-lg">Your comprehensive bar management system</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-2">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all">Refresh</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          label="Tables Available"
          value={stats.availableTables}
          Icon={ShoppingCart}
          color="from-green-500 to-emerald-600"
          subtext={`${stats.totalTables} total tables`}
        />
        <StatCard
          label="Tables Occupied"
          value={stats.occupiedTables}
          Icon={Users}
          color="from-orange-500 to-red-600"
          subtext={`${Math.round((stats.occupiedTables / stats.totalTables) * 100)}% occupancy`}
        />
        <StatCard
          label="Today's Sales"
          value={`$${stats.todaySales.toFixed(2)}`}
          Icon={DollarSign}
          color="from-blue-500 to-indigo-600"
          subtext={`${stats.todayOrders} orders`}
        />
        <StatCard
          label="Today's VAT"
          value={`$${stats.todayVAT.toFixed(2)}`}
          Icon={TrendingUp}
          color="from-yellow-500 to-orange-600"
          subtext="20% tax"
        />
        <StatCard
          label="Total Orders"
          value={stats.todayOrders}
          Icon={ShoppingCart}
          color="from-purple-500 to-pink-600"
          subtext="Today"
        />
        <StatCard
          label="Avg Order Value"
          value={`$${(stats.todaySales / Math.max(stats.todayOrders, 1)).toFixed(2)}`}
          Icon={DollarSign}
          color="from-teal-500 to-cyan-600"
          subtext="Per order"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">📊 Table Status Overview</h2>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-gray-700">Available Tables</span>
              <span className="font-bold text-green-600">{stats.availableTables}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <span className="text-gray-700">Occupied Tables</span>
              <span className="font-bold text-yellow-600">{stats.occupiedTables}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-gray-700">Total Tables</span>
              <span className="font-bold text-blue-600">{stats.totalTables}</span>
            </div>

            <div className="mt-4 w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-yellow-400"
                style={{ width: `${(stats.occupiedTables / stats.totalTables) * 100}%` }}
              />
            </div>
            <p className="text-center text-sm text-gray-600 mt-2">
              {Math.round((stats.occupiedTables / stats.totalTables) * 100)}% Occupancy Rate
            </p>
          </div>
        </div>

        <div className="card">
          <h2 className="text-2xl font-bold mb-4">💡 Quick Tips</h2>
          <ul className="space-y-3">
            <li className="flex gap-3 p-3 bg-blue-50 rounded-lg">
              <span>📌</span>
              <span className="text-sm text-gray-700">Check product stock regularly to prevent shortages</span>
            </li>
            <li className="flex gap-3 p-3 bg-green-50 rounded-lg">
              <span>📌</span>
              <span className="text-sm text-gray-700">Review daily sales and VAT reports for insights</span>
            </li>
            <li className="flex gap-3 p-3 bg-yellow-50 rounded-lg">
              <span>📌</span>
              <span className="text-sm text-gray-700">Manage staff to ensure adequate coverage</span>
            </li>
            <li className="flex gap-3 p-3 bg-purple-50 rounded-lg">
              <span>📌</span>
              <span className="text-sm text-gray-700">Monitor table furniture requirements</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="card mt-6">
        <h2 className="text-2xl font-bold mb-4">🪑 Table Status Grid</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {tables.map((table) => (
            <div
              key={table.id}
              className={`p-4 rounded-lg text-center font-semibold transition-all ${
                table.status === 'available'
                  ? 'bg-green-100 text-green-800'
                  : table.status === 'occupied'
                  ? 'bg-yellow-100 text-yellow-800 ring-2 ring-yellow-400'
                  : 'bg-blue-100 text-blue-800'
              }`}
            >
              <div className="text-xl">#{table.table_number}</div>
              <div className="text-xs mt-1 opacity-75">{table.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
