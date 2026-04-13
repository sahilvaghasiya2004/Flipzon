import { useState } from "react";
import api from "@/lib/api";
import Link from "next/link";

export default function ProductCard({ product }) {
  const [imageError, setImageError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const addToCart = async () => {
    setLoading(true);
    setAdded(false);
    try {
      await api.post("/api/cart/add", { product_id: product.id, quantity: 1 });
      window.dispatchEvent(new CustomEvent('cartUpdated'));
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      // User needs to login
    } finally {
      setLoading(false);
    }
  };

  const handleImageError = (e) => {
    if (!imageError) {
      setImageError(true);
      e.target.src = 'https://via.placeholder.com/300x300/6B7280/ffffff?text=No+Image';
      e.target.onerror = null;
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all group">
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden">
          <img
            src={imageError ? 'https://via.placeholder.com/300x300/6B7280/ffffff?text=No+Image' : product.image_url}
            alt={product.name}
            className="w-full h-48 object-cover transition-transform group-hover:scale-105"
            onError={handleImageError}
          />
        </div>
        <div className="p-5">
          <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full uppercase tracking-wide">
            {product.category}
          </span>
          <h3 className="text-lg font-semibold text-gray-900 mt-2 line-clamp-2 leading-tight">
            {product.name}
          </h3>
          <p className="text-xl font-bold text-gray-900 mt-2">
            ₹{parseFloat(product.price).toFixed(0)}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {product.stock > 0 ? `Stock: ${product.stock}` : "Out of stock"}
          </p>
        </div>
      </Link>
      {product.stock > 0 && (
        <button
          onClick={addToCart}
          disabled={loading}
          className={`w-full py-3 font-semibold text-sm rounded-b-xl transition-all duration-200 ${
            loading
              ? "bg-blue-400 text-white cursor-not-allowed" 
              : added
              ? "bg-green-500 text-white shadow-lg transform scale-105" 
              : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1 shadow-md"
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Adding...
            </span>
          ) : added ? (
            "✓ Added to Cart!"
          ) : (
            "🛒 Add to Cart"
          )}
        </button>
      )}
      {product.stock === 0 && (
        <div className="w-full py-3 bg-gray-100 rounded-b-xl">
          <span className="text-sm text-gray-500 font-medium block text-center">
            Out of Stock
          </span>
        </div>
      )}
    </div>
  );
}

