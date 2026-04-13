-- Complete MySQL Setup for Ecommerce App
-- Run this ENTIRE file in MySQL Workbench / cmd

CREATE DATABASE IF NOT EXISTS task CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE task;

-- Users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url VARCHAR(500),
  category VARCHAR(100),
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Carts table
CREATE TABLE carts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Cart Items table
CREATE TABLE cart_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cart_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY unique_cart_product (cart_id, product_id)
);

-- Sample products
INSERT INTO products (name, description, price, image_url, category, stock) VALUES
('T-Shirt', 'Comfortable cotton t-shirt', 19.99, 'https://via.placeholder.com/300x300/4F46E5/ffffff?text=T-Shirt', 'clothing', 50),
('Jeans', 'Slim fit blue jeans', 49.99, 'https://via.placeholder.com/300x300/059669/ffffff?text=Jeans', 'clothing', 30),
('iPhone 15', 'Latest iPhone model', 799.99, 'https://via.placeholder.com/300x300/EF4444/ffffff?text=iPhone', 'electronics', 10);

-- Admin user (password: admin123)
INSERT INTO users (email, password_hash, name, role) VALUES 
('admin@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'admin');

SELECT '✅ Database setup complete! Tables created with sample data.' as status;
