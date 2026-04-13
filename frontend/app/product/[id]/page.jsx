'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '@/lib/api';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/api/products/${id}`);
        setProduct(res.data);
      } catch {
        router.push('/');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const updateQuantity = (delta) => {
    const newQty = Math.max(1, Math.min(product?.stock || 0, quantity + delta));
    setQuantity(newQty);
  };

  const handleImageError = (e) => {
    if (!imageError) {
      setImageError(true);
      e.target.src = 'https://via.placeholder.com/400x400/6B7280/ffffff?text=No+Image';
      e.target.onerror = null;
    }
  };

  const addToCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) return router.push('/login');

    setAdding(true);
    setMessage('');
    try {
      await api.post('/api/cart/add', { product_id: product.id, quantity });
      window.dispatchEvent(new CustomEvent('cartUpdated'));
      setMessage('Added to cart!');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage('Failed to add. Try again.');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;
  if (!product) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => router.back()}
        className="text-sm text-gray-500 hover:text-gray-800 mb-6 flex items-center gap-1"
      >
        ← Back
      </button>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col md:flex-row">
        <img
          src={imageError ? 'https://via.placeholder.com/400x400/6B7280/ffffff?text=No+Image' : product.image_url}
          alt={product.name}
          className="w-full md:w-80 h-72 md:h-auto object-cover"
          onError={handleImageError}
        />
        <div className="p-6 flex flex-col justify-between flex-1">
          <div>
            <span className="text-xs text-gray-400 uppercase tracking-wide">
              {product.category}
            </span>
            <h1 className="text-2xl font-semibold text-gray-900 mt-1">{product.name}</h1>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              ₹{parseFloat(product.price).toFixed(0)}
            </p>
            <p className="text-gray-500 text-sm mt-4 leading-relaxed">{product.description}</p>
            <p className="text-sm mt-3 text-gray-400">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-1 mb-4">
              <label className="text-sm text-black font-medium">Qty:</label>
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => updateQuantity(-1)}
                className="w-7 h-7 border border-gray-300 rounded-l flex items-center justify-center hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed text-xs text-black font-semibold"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-12 border-t border-b border-gray-300 text-center py-0.5 text-sm text-black [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-medium"
                />
                <button
                  type="button"
                  onClick={() => updateQuantity(1)}
                className="w-7 h-7 border border-gray-300 rounded-r flex items-center justify-center hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed text-xs text-black font-semibold"
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={addToCart}
              disabled={adding || product.stock === 0}
            className="w-full bg-blue-600 text-white py-2.5 rounded text-sm hover:bg-blue-700 disabled:opacity-50 transition shadow-md"
            >
              {adding ? 'Adding...' : 'Add to Cart'}
            </button>

            {message && (
              <p className="text-green-600 text-sm mt-2 text-center">{message}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

