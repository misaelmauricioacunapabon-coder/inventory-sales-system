import { pool } from '../config/db.js';
import { httpError } from '../utils/http-error.js';
import { saveImage, deleteImage } from './image.service.js';

const COLUMNS = 'id, sku, name, price, image_name';
const notFound = () => httpError(404, 'Producto no encontrado');

const toProduct = ({ image_name, ...row }) => ({
  ...row,
  price: Number(row.price),
  imageUrl: image_name ? `/uploads/${image_name}` : null,
});

async function findRow(id) {
  const [rows] = await pool.execute(
    `SELECT ${COLUMNS} FROM products WHERE id = ? AND active = TRUE`, [id]);
  if (!rows[0]) throw notFound();
  return rows[0];
}

export async function list() {
  const [rows] = await pool.query(
    `SELECT ${COLUMNS} FROM products WHERE active = TRUE ORDER BY name`);
  return rows.map(toProduct);
}

export const get = async (id) => toProduct(await findRow(id));

export async function create({ sku, name, price }) {
  const [result] = await pool.execute(
    'INSERT INTO products (sku, name, price) VALUES (?, ?, ?)', [sku, name, price]);
  return get(result.insertId);
}

export async function update(id, { sku, name, price }) {
  const [result] = await pool.execute(
    'UPDATE products SET sku = ?, name = ?, price = ? WHERE id = ? AND active = TRUE',
    [sku, name, price, id]);
  if (!result.affectedRows) throw notFound();
  return get(id);
}

// No se borra la fila: las compras y ventas antiguas la siguen usando
export async function deactivate(id) {
  const [result] = await pool.execute(
    'UPDATE products SET active = FALSE WHERE id = ? AND active = TRUE', [id]);
  if (!result.affectedRows) throw notFound();
}

export async function setImage(id, file) {
  if (!file) throw httpError(400, 'Falta el archivo en el campo "image"');
  const current = await findRow(id);
  const name = await saveImage(file.buffer);
  try {
    await pool.execute('UPDATE products SET image_name = ? WHERE id = ?', [name, id]);
  } catch (error) {
    await deleteImage(name);
    throw error;
  }
  await deleteImage(current.image_name);
  return get(id);
}
