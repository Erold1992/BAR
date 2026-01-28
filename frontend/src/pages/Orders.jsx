import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Printer } from 'lucide-react';
import { orderAPI, tableAPI, productAPI, staffAPI } from '../api/client';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [tables, setTables] = useState([]);
  const [products, setProducts] = useState([]);
  const [staff, setStaff] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [formData, setFormData] = useState({
    table_id: '',
    staff_id: '',
    items: [],
  });
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, tablesRes, productsRes, staffRes] = await Promise.all([
        orderAPI.getAll({}),
        tableAPI.getAll(),
        productAPI.getAll(),
        staffAPI.getAll(),
      ]);
      setOrders(ordersRes.data);
      setTables(tablesRes.data);
      setProducts(productsRes.data);
      setStaff(staffRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleAddItem = () => {
    if (selectedProduct && selectedQuantity > 0) {
      setFormData({
        ...formData,
        items: [
          ...formData.items,
          {
            product_id: parseInt(selectedProduct),
            quantity: selectedQuantity,
          },
        ],
      });
      setSelectedProduct('');
      setSelectedQuantity(1);
    }
  };

  const handleRemoveItem = (index) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index),
    });
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    try {
      await orderAPI.create(formData);
      setFormData({ table_id: '', staff_id: '', items: [] });
      setShowForm(false);
      fetchData();
    } catch (error) {
      console.error('Error creating order:', error);
    }
  };

  const handleUpdateStatus = async (orderId, status) => {
    try {
      const response = await orderAPI.updateStatus(orderId, { status });
      console.log('Status updated successfully:', response.data);
      // Optimistically update the UI
      setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
      // Also fetch fresh data
      setTimeout(() => fetchData(), 500);
    } catch (error) {
      console.error('Error updating order status:', error);
      alert(`Failed to update order status: ${error.message}`);
    }
  };

  const handleCancelOrder = async (orderId) => {
    try {
      await orderAPI.delete(orderId);
      setOrders(orders.filter(o => o.id !== orderId));
      fetchData();
    } catch (error) {
      console.error('Error cancelling order:', error);
      alert(`Failed to cancel order: ${error.message}`);
    }
  };

  const handlePrint = (order) => {
    const printContent = `
      <html>
        <head>
          <title>Order Receipt - Table ${tables.find(t => t.id === order.table_id)?.table_number}</title>
          <style>
            body { font-family: Arial; padding: 20px; max-width: 400px; margin: 0 auto; }
            h2 { text-align: center; border-bottom: 2px solid #333; padding-bottom: 10px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { padding: 8px; text-align: left; border-bottom: 1px solid #ddd; }
            th { background-color: #f0f0f0; font-weight: bold; }
            .total { font-size: 16px; font-weight: bold; }
            .vat { color: #666; }
          </style>
        </head>
        <body>
          <h2>🍺 BarPro Receipt</h2>
          <p><strong>Table:</strong> ${tables.find(t => t.id === order.table_id)?.table_number}</p>
          <p><strong>Date:</strong> ${new Date(order.created_at).toLocaleString()}</p>
          <p><strong>Status:</strong> ${order.status.toUpperCase()}</p>
          
          <table>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
            ${order.items.map(item => `
              <tr>
                <td>${item.product_name}</td>
                <td>${item.quantity}</td>
                <td>$${item.unit_price.toFixed(2)}</td>
                <td>$${(item.quantity * item.unit_price).toFixed(2)}</td>
              </tr>
            `).join('')}
          </table>
          
          <div style="border-top: 2px solid #333; padding-top: 10px;">
            <div style="display: flex; justify-content: space-between;">
              <span>Subtotal:</span>
              <span>$${(order.total_amount - order.vat_amount).toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; color: #666;">
              <span>VAT (20%):</span>
              <span>$${order.vat_amount.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 18px; font-weight: bold; margin-top: 10px;">
              <span>Total:</span>
              <span>$${order.total_amount.toFixed(2)}</span>
            </div>
          </div>
          
          <p style="text-align: center; margin-top: 20px; color: #666;">Thank you for your visit!</p>
        </body>
      </html>
    `;
    const printWindow = window.open('', '', 'width=400,height=600');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  const getTableName = (tableId) => tables.find(t => t.id === tableId)?.table_number;
  const getProductName = (productId) => products.find(p => p.id === productId)?.name;
  const getStaffName = (staffId) => staff.find(s => s.id === staffId)?.name;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Orders Management</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setFormData({ table_id: '', staff_id: '', items: [] });
          }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          Create Order
        </button>
      </div>

      {showForm && (
        <div className="card mb-6 bg-gradient-to-r from-blue-50 to-indigo-50">
          <form onSubmit={handleCreateOrder} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                value={formData.table_id}
                onChange={(e) => setFormData({ ...formData, table_id: parseInt(e.target.value) })}
                className="input-base"
                required
              >
                <option value="">Select Table</option>
                {tables.map((table) => (
                  <option key={table.id} value={table.id}>
                    Table {table.table_number} (Capacity: {table.capacity})
                  </option>
                ))}
              </select>
              <select
                value={formData.staff_id}
                onChange={(e) => setFormData({ ...formData, staff_id: parseInt(e.target.value) || '' })}
                className="input-base"
              >
                <option value="">Select Staff (Optional)</option>
                {staff.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.position})
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <h3 className="font-semibold mb-3">Add Items</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-3">
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="input-base"
                >
                  <option value="">Select Product</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} (${product.price.toFixed(2)}) - Stock: {product.stock}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min="1"
                  value={selectedQuantity}
                  onChange={(e) => setSelectedQuantity(parseInt(e.target.value))}
                  className="input-base"
                  placeholder="Qty"
                />
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="btn-primary"
                >
                  Add Item
                </button>
              </div>

              {formData.items.length > 0 && (
                <div className="space-y-2 mt-4">
                  <h4 className="font-medium">Items:</h4>
                  {formData.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <span>
                        {getProductName(item.product_id)} x {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button type="submit" className="btn-primary" disabled={formData.items.length === 0}>
                Create Order
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setFormData({ table_id: '', staff_id: '', items: [] });
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Order #{order.id} - Table {getTableName(order.table_id)}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {new Date(order.created_at).toLocaleString()}
                  </p>
                </div>
                <span className={`badge ${
                  order.status === 'paid' ? 'badge-success' : 
                  order.status === 'completed' ? 'badge-info' : 
                  'badge-warning'
                }`}>
                  {order.status.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">Staff: {order.staff_id ? getStaffName(order.staff_id) : 'N/A'}</p>
                  <table className="w-full mt-2 text-sm">
                    <thead className="border-b">
                      <tr>
                        <th className="text-left">Item</th>
                        <th className="text-right">Qty</th>
                        <th className="text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map((item) => (
                        <tr key={item.id} className="border-b">
                          <td className="py-1">{item.product_name}</td>
                          <td className="text-right">{item.quantity}</td>
                          <td className="text-right">${(item.total).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-indigo-50 p-3 rounded-lg space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span className="font-semibold">${(order.total_amount - order.vat_amount).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-orange-600">
                    <span>VAT (20%):</span>
                    <span className="font-semibold">${order.vat_amount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t-2 pt-2">
                    <span>Total:</span>
                    <span className="text-indigo-600">${order.total_amount.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {order.status === 'pending' && (
                  <button
                    onClick={() => handleUpdateStatus(order.id, 'completed')}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all text-sm"
                  >
                    Mark Completed
                  </button>
                )}
                {order.status === 'completed' && (
                  <button
                    onClick={() => handleUpdateStatus(order.id, 'paid')}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-all text-sm"
                  >
                    ✓ Mark Paid
                  </button>
                )}
                <button
                  onClick={() => handlePrint(order)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-all text-sm flex items-center gap-2"
                >
                  <Printer size={16} />
                  Print Receipt
                </button>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to cancel this order?')) {
                      handleCancelOrder(order.id);
                    }
                  }}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-all text-sm"
                >
                  Cancel Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
