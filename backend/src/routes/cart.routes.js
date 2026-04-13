const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { 
  getCart, 
  addToCart, 
  updateCartItem, 
  removeFromCart, 
  clearCart 
} = require('../controllers/cart.controller');

// GET /api/cart - Get user's cart
router.get('/', verifyToken, getCart);

// POST /api/cart/add - Add item to cart
router.post('/add', verifyToken, addToCart);

// PUT /api/cart/item/:itemId - Update item quantity
router.put('/item/:itemId', verifyToken, updateCartItem);

// DELETE /api/cart/item/:itemId - Remove item
router.delete('/item/:itemId', verifyToken, removeFromCart);

// DELETE /api/cart/clear - Clear entire cart
router.delete('/clear', verifyToken, clearCart);

module.exports = router;

