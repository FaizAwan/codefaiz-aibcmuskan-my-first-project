require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('./db');
const { requireAuth, requireAdmin } = require('./middleware');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT) || 5000;

// Helper to build a slug from a product name
const slugify = (text) =>
  text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// ---------- Health ----------
app.get('/api/health', (req, res) => res.json({ ok: true }));

// ---------- Auth ----------
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({ message: 'Name, email and a 6+ character password are required.' });
    }
    const [exists] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (exists.length) return res.status(409).json({ message: 'This email is already registered.' });

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [name, email, hash, 'customer']
    );
    const user = { id: result.insertId, name, email, role: 'customer' };
    const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not create account.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    const row = rows[0];
    if (!row || !(await bcrypt.compare(password || '', row.password_hash))) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }
    const user = { id: row.id, name: row.name, email: row.email, role: row.role };
    const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed.' });
  }
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

// ---------- Catalog ----------
app.get('/api/categories', async (req, res) => {
  const [rows] = await pool.execute('SELECT id, name, slug FROM categories ORDER BY id');
  res.json(rows);
});

// Query params: category (slug), search, sort (price-asc|price-desc|newest), min, max
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, sort, min, max } = req.query;
    const where = [];
    const params = [];

    if (category) {
      where.push('c.slug = ?');
      params.push(category);
    }
    if (search) {
      where.push('(p.name LIKE ? OR p.description LIKE ?)');
      params.push(`%${search}%`, `%${search}%`);
    }
    if (min) {
      where.push('p.price_pkr >= ?');
      params.push(Number(min));
    }
    if (max) {
      where.push('p.price_pkr <= ?');
      params.push(Number(max));
    }

    const orderBy = {
      'price-asc': 'p.price_pkr ASC',
      'price-desc': 'p.price_pkr DESC',
      newest: 'p.created_at DESC, p.id DESC',
    }[sort] || 'p.id ASC';

    const sql = `
      SELECT p.id, p.name, p.slug, p.description, p.price_pkr, p.stock, p.image_url,
             c.name AS category_name, c.slug AS category_slug
      FROM products p
      JOIN categories c ON c.id = p.category_id
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
      ORDER BY ${orderBy}`;

    const [rows] = await pool.execute(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load products.' });
  }
});

app.get('/api/products/:slug', async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p JOIN categories c ON c.id = p.category_id
     WHERE p.slug = ?`,
    [req.params.slug]
  );
  if (!rows.length) return res.status(404).json({ message: 'Product not found.' });
  res.json(rows[0]);
});

// ---------- Orders (customer) ----------
app.post('/api/orders', requireAuth, async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const { items, customer_name, phone, shipping_address } = req.body;
    if (!Array.isArray(items) || !items.length || !customer_name || !phone || !shipping_address) {
      return res.status(400).json({ message: 'Cart and shipping details are required.' });
    }

    await conn.beginTransaction();
    let total = 0;
    const lines = [];

    for (const item of items) {
      const qty = Math.max(1, Number(item.quantity) || 1);
      const [rows] = await conn.execute(
        'SELECT id, name, price_pkr, stock FROM products WHERE id = ? FOR UPDATE',
        [item.product_id]
      );
      const product = rows[0];
      if (!product) throw new Error('A product in your cart no longer exists.');
      if (product.stock < qty) throw new Error(`Only ${product.stock} left of ${product.name}.`);

      total += product.price_pkr * qty;
      lines.push({ product, qty });
      await conn.execute('UPDATE products SET stock = stock - ? WHERE id = ?', [qty, product.id]);
    }

    const [orderResult] = await conn.execute(
      `INSERT INTO orders (user_id, total_pkr, status, customer_name, phone, shipping_address)
       VALUES (?, ?, 'pending', ?, ?, ?)`,
      [req.user.id, total, customer_name, phone, shipping_address]
    );

    for (const { product, qty } of lines) {
      await conn.execute(
        'INSERT INTO order_items (order_id, product_id, quantity, unit_price_pkr) VALUES (?, ?, ?, ?)',
        [orderResult.insertId, product.id, qty, product.price_pkr]
      );
    }

    await conn.commit();
    res.status(201).json({ orderId: orderResult.insertId, total_pkr: total });
  } catch (err) {
    await conn.rollback();
    res.status(400).json({ message: err.message || 'Could not place order.' });
  } finally {
    conn.release();
  }
});

app.get('/api/orders/mine', requireAuth, async (req, res) => {
  const [orders] = await pool.execute(
    'SELECT id, total_pkr, status, created_at FROM orders WHERE user_id = ? ORDER BY id DESC',
    [req.user.id]
  );
  res.json(orders);
});

// ---------- Admin ----------
app.get('/api/admin/stats', requireAuth, requireAdmin, async (req, res) => {
  const [[products]] = await pool.execute('SELECT COUNT(*) AS count FROM products');
  const [[orders]] = await pool.execute('SELECT COUNT(*) AS count, COALESCE(SUM(total_pkr),0) AS revenue FROM orders');
  res.json({ products: products.count, orders: orders.count, revenue: orders.revenue });
});

app.get('/api/admin/orders', requireAuth, requireAdmin, async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT o.id, o.total_pkr, o.status, o.customer_name, o.phone, o.shipping_address, o.created_at
     FROM orders o ORDER BY o.id DESC`
  );
  res.json(rows);
});

app.patch('/api/admin/orders/:id', requireAuth, requireAdmin, async (req, res) => {
  const { status } = req.body;
  const allowed = ['pending', 'shipped', 'delivered', 'cancelled'];
  if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid status.' });
  await pool.execute('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
  res.json({ ok: true });
});

app.post('/api/admin/products', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { category_id, name, description, price_pkr, stock, image_url } = req.body;
    const slug = slugify(name) + '-' + Date.now().toString(36);
    const [result] = await pool.execute(
      `INSERT INTO products (category_id, name, slug, description, price_pkr, stock, image_url)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [category_id, name, slug, description || '', price_pkr, stock || 0, image_url || '']
    );
    res.status(201).json({ id: result.insertId, slug });
  } catch (err) {
    res.status(400).json({ message: 'Could not add product. Check the fields.' });
  }
});

app.delete('/api/admin/products/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await pool.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch {
    res.status(409).json({ message: 'This product has orders and cannot be deleted.' });
  }
});

// ---------- Start ----------
app.listen(PORT, () => {
  console.log(`Belle Atelier API running on http://localhost:${PORT}`);
});