export function notFound(req, res) {
  res.status(404).json({ error: 'Ruta no encontrada' });
}

// Express reconoce el manejador de errores por sus 4 parámetros
export function errorHandler(err, req, res, next) {
  if (err.name === 'ZodError') {
    const details = err.issues.map((i) => ({ field: i.path.join('.'), message: i.message }));
    return res.status(400).json({ error: 'Datos inválidos', details });
  }
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'El registro ya existe' });
  }
  if (err.name === 'MulterError') {
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'La imagen supera 2 MB' : 'Archivo no válido';
    return res.status(400).json({ error: message });
  }
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Error interno' : err.expose && err.status ? err.message : 'Solicitud inválida' });
}
