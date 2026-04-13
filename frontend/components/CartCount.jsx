import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import api from "@/lib/api";

export default function CartCount() {
  const { cartCount, loading, refreshCart } = useCart();

  const fetchCartCount = useCallback(async () => {
    try {
      const res = await api.get("/api/cart");
      const count = res.data.items.reduce((sum, item) => sum + item.quantity, 0);
      // context updates
    } catch (err) {
      // 0
    }
  }, []);

  useEffect(() => {
    const handleAddToCart = () => refreshCart();
    window.addEventListener('cartUpdated', handleAddToCart);
    return () => window.removeEventListener('cartUpdated', handleAddToCart);
  }, [refreshCart]);

  if (loading) return <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 3.5a2 2 0 01-2 1.5h15a2 2 0 002-1.5L21 13m-2 0h-2M3 3h18" /></svg>;

  return (
    <div className="relative">
      <Link href="/cart">
        <svg className="w-6 h-6 text-gray-700 hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 3.5a2 2 0 01-2 1.5h15a2 2 0 002-1.5L21 13m-2 0h-2M3 3h18" />
        </svg>
      </Link>
      {cartCount > 0 && (
        <span className="absolute -top-2 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold min-w-[1.25rem]">
          {cartCount}
        </span>
      )}
    </div>
  );
}

