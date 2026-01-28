import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, AlertCircle } from 'lucide-react';
import { productAPI } from '../api/client';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    category: 'drink',
    price: '',
    stock: '',
    requires_furniture: false,
  });

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAll(selectedCategory || undefined);
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
      };
      if (editingId) {
        await productAPI.update(editingId, data);
      } else {
        await productAPI.create(data);
      }
      setFormData({ name: '', category: 'drink', price: '', stock: '', requires_furniture: false });
      setShowForm(false);
      setEditingId(null);
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      requires_furniture: product.requires_furniture,
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await productAPI.delete(id);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const categoryEmojis = { drink: '🍸', food: '🍽️', appetizer: '🍟' };
  const lowStockThreshold = 5;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Products Management</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({ name: '', category: 'drink', price: '', stock: '', requires_furniture: false });
          }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      {showForm && (
        <div className="card mb-6 bg-gradient-to-r from-blue-50 to-indigo-50">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Product Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-base"
                required
              />
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="input-base"
              >
                <option value="drink">Drink</option>
                <option value="food">Food</option>
                <option value="appetizer">Appetizer</option>
              </select>
              <input
                type="number"
                placeholder="Price"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="input-base"
                required
              />
              <input
                type="number"
                placeholder="Stock"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="input-base"
                required
              />
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.requires_furniture}
                onChange={(e) => setFormData({ ...formData, requires_furniture: e.target.checked })}
                className="w-4 h-4"
              />
              <span>Requires Furniture (needed to deliver)</span>
            </label>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary">
                {editingId ? 'Update' : 'Add'} Product
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData({ name: '', category: 'drink', price: '', stock: '', requires_furniture: false });
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory('')}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            selectedCategory === '' ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-300'
          }`}
        >
          All Products
        </button>
        {['drink', 'food', 'appetizer'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
              selectedCategory === cat ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-300'
            }`}
          >
            <span>{categoryEmojis[cat]}</span>
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className={`card hover:shadow-lg transition-all ${
                product.stock <= lowStockThreshold ? 'ring-2 ring-red-400' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{categoryEmojis[product.category]}</span>
                    <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600">Category: {product.category}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(product)}
                    className="p-2 hover:bg-blue-100 rounded-lg transition"
                  >
                    <Edit2 size={18} className="text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition"
                  >
                    <Trash2 size={18} className="text-red-600" />
                  </button>
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Price:</span>
                  <span className="font-semibold">${product.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm items-center">
                  <span className="text-gray-600">Stock:</span>
                  <span
                    className={`font-semibold ${
                      product.stock <= lowStockThreshold ? 'text-red-600' : 'text-green-600'
                    }`}
                  >
                    {product.stock} units
                  </span>
                </div>
                {product.stock <= lowStockThreshold && (
                  <div className="flex items-center gap-2 text-red-600 text-sm mt-2">
                    <AlertCircle size={16} />
                    <span>Low stock!</span>
                  </div>
                )}
                {product.requires_furniture && (
                  <span className="inline-block badge-warning text-xs mt-2">Requires Furniture</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
