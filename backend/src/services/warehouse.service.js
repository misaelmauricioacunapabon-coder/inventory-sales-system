import { pool } from '../config/db.js';
import { httpError } from '../utils/http-error.js';

const notFound = () => httpError(404, 'Almacén no encontrado');

export async function list() {
  const [rows] = await pool.query(
    'SELECT id, name FROM warehouses WHERE active = TRUE ORDER BY name');
  return rows;
}

export async function get(id) {
  const [rows] = await pool.execute(
    'SELECT id, name FROM warehouses WHERE id = ? AND active = TRUE', [id]);
  if (!rows[0]) throw notFound();
  return rows[0];
}

export async function create({ name }) {
  const [result] = await pool.execute('INSERT INTO warehouses (name) VALUES (?)', [name]);
  return get(result.insertId);
}

export async function update(id, { name }) {
  const [result] = await pool.execute(
    'UPDATE warehouses SET name = ? WHERE id = ? AND active = TRUE', [name, id]);
  if (!result.affectedRows) throw notFound();
  return get(id);
}

export async function deactivate(id) {
  const [result] = await pool.execute(
    'UPDATE warehouses SET active = FALSE WHERE id = ? AND active = TRUE', [id]);
  if (!result.affectedRows) throw notFound();
}
