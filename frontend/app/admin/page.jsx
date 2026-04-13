'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const empty = { name: '', description: '', price: '', image_url: '', category: '', stock: '' };

export default function AdminPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user?.role !== 'admin') return router.push('/');
    // eslint-disable-next-line react-hooks/immutability
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await api.get('/products');
    setProducts(res.data);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, form);
        setMessage('Product updated!');
      } else {
        await api.post('/products', form);
        setMessage('Product created!');
      }
      setForm(empty);
      setEditingId(null);
      fetchProducts();
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Error saving product');
    }
  };

  const startEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description || '',
      price: product.price,
      image_url: product.image_url || '',
      category: product.category || '',
      stock: product.stock,
    });
    setEditingId(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    fetchProducts();
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Admin dashboard</h1>

      {/* Form */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <h2 className="text-base font-medium text-gray-900 mb-4">
          {editingId ? 'Edit product' : 'Add new product'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Name', key: 'name', type: 'text', required: true },
            { label: 'Price', key: 'price', type: 'number', required: true },
            { label: 'Category', key: 'category', type: 'text' },
            { label: 'Stock', key: 'stock', type: 'number' },
            { label: 'Image URL', key: 'image_url', type: 'text' },
          ].map(({ label, key, type, required }) => (
            <div key={key}>
              <label className="text-sm text-gray-600 block mb-1">{label}</label>
              <input
                type={type}
                required={required}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
          ))}
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600 block mb-1">Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
          <div className="md:col-span-2 flex gap-3 items-center">
            <button
              type="submit"
              className="bg-gray-900 text-white px-5 py-2 rounded text-sm hover:bg-gray-700"
            >
              {editingId ? 'Update product' : 'Add product'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setForm(empty); setEditingId(null); }}
                className="text-sm text-gray-500 underline"
              >
                Cancel
              </button>
            )}
            {message && <p className="text-green-600 text-sm">{message}</p>}
          </div>
        </form>
      </div>

      {/* Product list */}
      <div className="space-y-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-4"
          >
            <img
              src={p.image_url}
              alt={p.name}
              className="w-14 h-14 object-cover rounded"
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{p.name}</p>
              <p className="text-sm text-gray-500">{p.category} · ${parseFloat(p.price).toFixed(2)} · {p.stock} in stock</p>
            </div>
            <button
              onClick={() => startEdit(p)}
              className="text-sm text-blue-600 hover:text-blue-800 px-3 py-1 border border-blue-200 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => deleteProduct(p.id)}
              className="text-sm text-red-500 hover:text-red-700 px-3 py-1 border border-red-200 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}