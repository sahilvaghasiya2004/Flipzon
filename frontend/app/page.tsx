"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div className="p-8 text-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">🛍️ Flipzon</h1>

      <div className="space-x-4">
        <Link href="/login" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Login
        </Link>
        <Link href="/register" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
          Register
        </Link>
      </div>
    </div>
  );
}

