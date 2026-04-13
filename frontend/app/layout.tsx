import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from '@/context/CartContext';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: "Flipzon",
  description: "Full-stack ecommerce application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}

