import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

const app = express();
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

app.get('/api/products', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM products WHERE active = TRUE');
  res.json(rows);
});

app.post('/api/sales', async (req, res) => {
  const { warehouseId, productId, quantity } = req.body ?? {};
  if (![warehouseId, productId, quantity].every(n => Number.isInteger(n) && n > 0)) {
    return res.status(400).json({ error: 'Datos inválidos' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Descuenta solo si hay stock suficiente
    const [upd] = await conn.execute(
      `UPDATE stock SET quantity = quantity - ?
       WHERE product_id = ? AND warehouse_id = ? AND quantity >= ?`,
      [quantity, productId, warehouseId, quantity]
    );
    if (upd.affectedRows === 0) {
      await conn.rollback();
      return res.status(409).json({ error: 'Stock insuficiente' });
    }

    const [mov] = await conn.execute(
      "INSERT INTO movements (type, warehouse_id) VALUES ('SALE', ?)",
      [warehouseId]
    );
    // El precio sale de la base de datos, no del cliente
    await conn.execute(
      `INSERT INTO movement_items (movement_id, product_id, quantity, unit_price)
       SELECT ?, id, ?, price FROM products WHERE id = ?`,
      [mov.insertId, quantity, productId]
    );

    await conn.commit();
    res.status(201).json({ id: mov.insertId });
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
});

app.listen(3000, () => console.log('API en http://localhost:3000'));