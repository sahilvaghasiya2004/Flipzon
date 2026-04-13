const pool = require('../config/db');

// helper — get or create cart for user
const getOrCreateCart = async (userId) => {
  let [rows] = await pool.execute('SELECT id FROM carts WHERE user_id = ?', [userId]);
  if (rows.length > 0) return rows[0].id;

  const [result] = await pool.execute(
    'INSERT INTO carts (user_id) VALUES (?)', [userId]
  );
  [rows] = await pool.execute('SELECT LAST_INSERT_ID() as id');
  return rows[0].id;
};

// GET /cart
const getCart = async (req, res) => {
  try {
    const cartId = await getOrCreateCart(req.user.id);

    const [items] = await pool.execute(
      `SELECT
         ci.id,
         ci.quantity,
         p.id AS product_id,
         p.name,
         p.price,
         p.image_url,
         p.category,
         (ci.quantity * p.price) AS subtotal
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.cart_id = ?`,
      [cartId]
    );

    const total = items.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);

    res.json({ cartId, items, total: total.toFixed(2) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// POST /cart/add
const addToCart = async (req, res) => {
  const { product_id, quantity = 1 } = req.body;

  if (!product_id) {
    return res.status(400).json({ error: 'product_id is required' });
  }

  try {
    const cartId = await getOrCreateCart(req.user.id);

    // check if item already in cart
    const [existing] = await pool.execute(
      'SELECT id, quantity FROM cart_items WHERE cart_id = ? AND product_id = ?',
      [cartId, product_id]
    );

    if (existing.length > 0) {
      // increment quantity
      const [updated] = await pool.execute(
        'UPDATE cart_items SET quantity = quantity + ? WHERE id = ?',
        [quantity, existing[0].id]
      );
      const [item] = await pool.execute('SELECT * FROM cart_items WHERE id = ?', [existing[0].id]);
      return res.json(item[0]);
    }

    // add new item
    const [result] = await pool.execute(
      'INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?)',
      [cartId, product_id, quantity]
    );
    const [newItem] = await pool.execute('SELECT * FROM cart_items WHERE id = LAST_INSERT_ID()');
    res.status(201).json(newItem[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// PUT /cart/item/:itemId — update quantity
const updateCartItem = async (req, res) => {
  const { itemId } = req.params;
  const { quantity } = req.body;

  if (!quantity || quantity < 1) {
    return res.status(400).json({ error: 'Quantity must be at least 1' });
  }

  try {
    const [result] = await pool.execute(
      'UPDATE cart_items SET quantity = ? WHERE id = ?',
      [quantity, itemId]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Cart item not found' });
    }
    const [rows] = await pool.execute('SELECT * FROM cart_items WHERE id = ?', [itemId]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// DELETE /cart/item/:itemId
const removeFromCart = async (req, res) => {
  const { itemId } = req.params;
  try {
    const [result] = await pool.execute('DELETE FROM cart_items WHERE id = ?', [itemId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Cart item not found' });
    }
    res.json({ message: 'Item removed' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// DELETE /cart/clear
const clearCart = async (req, res) => {
  try {
    const cartId = await getOrCreateCart(req.user.id);
    await pool.execute('DELETE FROM cart_items WHERE cart_id = ?', [cartId]);
    res.json({ message: 'Cart cleared' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };

