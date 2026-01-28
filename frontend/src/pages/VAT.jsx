import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../api/client';

export default function VAT() {
  const [period, setPeriod] = useState('month');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVAT();
  }, [period]);

  const fetchVAT = async () => {
    try {
      setLoading(true);
      const response = await analyticsAPI.getVAT(period);
      setData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching VAT:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading VAT report...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">VAT Report</h1>

      <div className="mb-6 flex flex-wrap gap-2">
        {['week', 'month', 'year'].map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              period === p ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-300'
            }`}
          >
            LAST {p.toUpperCase()}
          </button>
        ))}
      </div>

      {data && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card bg-gradient-to-br from-orange-50 to-yellow-50 border-2 border-orange-200">
              <p className="text-sm text-gray-600 font-medium">Total VAT (20%)</p>
              <p className="text-4xl font-bold text-orange-600 mt-2">
                ${data.total_vat.toFixed(2)}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Period: {new Date(data.start_date).toLocaleDateString()} to {new Date(data.end_date).toLocaleDateString()}
              </p>
            </div>

            <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
              <p className="text-sm text-gray-600 font-medium">Average Daily VAT</p>
              <p className="text-4xl font-bold text-blue-600 mt-2">
                ${(data.total_vat / (data.daily_vat_data?.length || 1)).toFixed(2)}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Over {data.daily_vat_data?.length || 0} days
              </p>
            </div>

            <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
              <p className="text-sm text-gray-600 font-medium">Days with Sales</p>
              <p className="text-4xl font-bold text-green-600 mt-2">
                {data.daily_vat_data?.filter(d => d.vat > 0).length || 0}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                {((data.daily_vat_data?.filter(d => d.vat > 0).length || 0) / (data.daily_vat_data?.length || 1) * 100).toFixed(0)}% of period
              </p>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">Daily VAT Breakdown</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b-2">
                  <tr>
                    <th className="text-left py-3 px-4">Date</th>
                    <th className="text-right py-3 px-4">VAT Amount</th>
                    <th className="text-right py-3 px-4">% of Period</th>
                  </tr>
                </thead>
                <tbody>
                  {data.daily_vat_data?.map((day, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{new Date(day.date).toLocaleDateString()}</td>
                      <td className="text-right py-3 px-4">
                        <span className="font-semibold text-orange-600">${day.vat.toFixed(2)}</span>
                      </td>
                      <td className="text-right py-3 px-4">
                        {((day.vat / data.total_vat) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h3 className="font-semibold text-yellow-900 mb-2">VAT Summary</h3>
              <p className="text-sm text-yellow-800">
                Total VAT collected during this period is <span className="font-bold">${data.total_vat.toFixed(2)}</span>.
                This represents a 20% tax on all sales. VAT is due to the government at the end of each reporting period.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
