import multer from 'multer';

// La imagen queda en memoria hasta revisar su contenido
export const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1, fields: 0 },
}).single('image');
