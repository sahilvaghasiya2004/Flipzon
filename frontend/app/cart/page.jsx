'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState({ items: [], total: '0.00' });
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const res = await api.get('/api/cart');
      setCart(res.data);
    } catch (err) {
      if (err.response?.status === 401) router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const updateQty = async (itemId, quantity) => {
    if (quantity < 1) return;
    await api.put(`/api/cart/item/${itemId}`, { quantity });
    fetchCart();
  };

  const removeItem = async (itemId) => {
    await api.delete(`/api/cart/item/${itemId}`);
    fetchCart();
  };

  const clearCart = async () => {
    await api.delete('/api/cart/clear');
    fetchCart();
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading cart...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Your Cart</h1>
        {cart.items.length > 0 && (
          <button
            onClick={clearCart}
            className="text-sm text-red-500 hover:text-red-700"
          >
            Clear cart
          </button>
        )}
      </div>

      {cart.items.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p>Your cart is empty.</p>
          <button
            onClick={() => router.push('/')}
            className="mt-4 text-sm text-gray-900 underline"
          >
            Browse products
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {cart.items.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-4"
              >
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    ₹{parseFloat(item.price).toFixed(0)} each
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQty(item.id, item.quantity - 1)}
                    className="w-7 h-7 border border-gray-300 rounded text-gray-600 hover:bg-gray-100"
                  >
                    −
                  </button>
                  <span className="text-sm w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQty(item.id, item.quantity + 1)}
                    className="w-7 h-7 border border-gray-300 rounded text-gray-600 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
                <p className="text-sm font-semibold text-gray-900 w-16 text-right">
                  ₹{parseFloat(item.subtotal).toFixed(0)}
                </p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-gray-400 hover:text-red-500 text-lg leading-none"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-white border border-gray-200 rounded-lg p-4 flex justify-between items-center">
            <span className="text-gray-600 font-medium">Total</span>
            ₹{cart.total}
          </div>

          <button className="mt-4 w-full bg-gray-900 text-white py-3 rounded text-sm hover:bg-gray-700">
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}