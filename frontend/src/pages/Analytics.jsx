import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../api/client';

export default function Analytics() {
  const [period, setPeriod] = useState('day');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [period]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await analyticsAPI.getEntrance(period);
      setData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setLoading(false);
    }
  };

  const StatCard = ({ label, value, icon, color }) => (
    <div className={`card bg-gradient-to-br ${color} text-white`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm opacity-90">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <span className="text-4xl opacity-50">{icon}</span>
      </div>
    </div>
  );

  if (loading) {
    return <div className="text-center py-12">Loading analytics...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Analytics Dashboard</h1>

      <div className="mb-6 flex flex-wrap gap-2">
        {['day', 'week', 'month'].map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              period === p ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-300'
            }`}
          >
            {p.toUpperCase()}
          </button>
        ))}
      </div>

      {data && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Total Sales"
              value={`$${data.total_sales.toFixed(2)}`}
              icon="💰"
              color="from-green-500 to-green-600"
            />
            <StatCard
              label="Total Orders"
              value={data.total_orders}
              icon="📦"
              color="from-blue-500 to-blue-600"
            />
            <StatCard
              label="Average Per Day"
              value={`$${data.average_per_day.toFixed(2)}`}
              icon="📊"
              color="from-purple-500 to-purple-600"
            />
            <StatCard
              label="Period"
              value={period.toUpperCase()}
              icon="📅"
              color="from-orange-500 to-orange-600"
            />
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">Daily Breakdown</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b-2">
                  <tr>
                    <th className="text-left py-3 px-4">Date</th>
                    <th className="text-right py-3 px-4">Sales</th>
                    <th className="text-right py-3 px-4">Orders</th>
                    <th className="text-right py-3 px-4">Avg/Order</th>
                  </tr>
                </thead>
                <tbody>
                  {data.daily_data?.map((day, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{new Date(day.date).toLocaleDateString()}</td>
                      <td className="text-right py-3 px-4 font-semibold">${day.total_sales.toFixed(2)}</td>
                      <td className="text-right py-3 px-4">{day.orders_count}</td>
                      <td className="text-right py-3 px-4">
                        ${(day.total_sales / Math.max(day.orders_count, 1)).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
