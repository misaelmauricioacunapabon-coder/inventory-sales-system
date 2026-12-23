import { randomUUID } from 'node:crypto';
import { writeFile, unlink } from 'node:fs/promises';
import path from 'node:path';
import { uploadsDir } from '../config/uploads.js';
import { httpError } from '../utils/http-error.js';

// Revisa los primeros bytes (firma), no la extensión que envía el usuario
function detectExtension(b) {
  if (b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'jpg';
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
}

export async function saveImage(buffer) {
  const extension = detectExtension(buffer);
  if (!extension) throw httpError(400, 'Solo se aceptan imágenes JPG, PNG o WebP');
  const name = `${randomUUID()}.${extension}`;
  await writeFile(path.join(uploadsDir, name), buffer);
  return name;
}

export async function deleteImage(name) {
  if (!name) return;
  await unlink(path.join(uploadsDir, path.basename(name))).catch(() => {});
}
