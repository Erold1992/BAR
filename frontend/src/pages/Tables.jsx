import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { tableAPI } from '../api/client';

export default function Tables() {
  const [tables, setTables] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ table_number: '', capacity: 4 });

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    try {
      const response = await tableAPI.getAll();
      setTables(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tables:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await tableAPI.update(editingId, formData);
      } else {
        await tableAPI.create(formData);
      }
      setFormData({ table_number: '', capacity: 4 });
      setShowForm(false);
      setEditingId(null);
      fetchTables();
    } catch (error) {
      console.error('Error saving table:', error);
    }
  };

  const handleEdit = (table) => {
    setFormData({ table_number: table.table_number, capacity: table.capacity });
    setEditingId(table.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await tableAPI.delete(id);
        fetchTables();
      } catch (error) {
        console.error('Error deleting table:', error);
      }
    }
  };

  const statusColors = {
    available: 'bg-green-100 text-green-800',
    occupied: 'bg-yellow-100 text-yellow-800',
    reserved: 'bg-blue-100 text-blue-800',
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Tables Management</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({ table_number: '', capacity: 4 });
          }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          Add Table
        </button>
      </div>

      {showForm && (
        <div className="card mb-6 bg-gradient-to-r from-blue-50 to-indigo-50">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Table Number"
                value={formData.table_number}
                onChange={(e) => setFormData({ ...formData, table_number: parseInt(e.target.value) })}
                className="input-base"
                required
              />
              <input
                type="number"
                placeholder="Capacity"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
                className="input-base"
                min="1"
                max="12"
                required
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary">
                {editingId ? 'Update' : 'Add'} Table
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData({ table_number: '', capacity: 4 });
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tables.map((table) => (
            <div
              key={table.id}
              className={`card hover:shadow-lg transition-all ${
                table.status === 'occupied' ? 'ring-2 ring-yellow-400' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Table #{table.table_number}</h3>
                  <p className="text-sm text-gray-600">Capacity: {table.capacity} people</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(table)}
                    className="p-2 hover:bg-blue-100 rounded-lg transition"
                  >
                    <Edit2 size={18} className="text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(table.id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition"
                  >
                    <Trash2 size={18} className="text-red-600" />
                  </button>
                </div>
              </div>
              <div className="mt-4">
                <span className={`badge ${statusColors[table.status]}`}>
                  {table.status.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
