function errorHandler(err, req, res, next) {
  console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err.message);

  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'JSON mal formado en el cuerpo de la petición' });
  }

  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: 'Datos o identificador inválidos' });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: 'El registro ya existe' });
  }

  if (typeof err.status === 'number' && err.status >= 400 && err.status < 600) {
    if(err.status === 401){
      res.set('WWW-Authenticate', 'Bearer');
    }
    
    const mensaje = err.status >= 500 ? 'Error interno del servidor' : err.message;
    return res.status(err.status).json({ error: mensaje });
  }

  return res.status(500).json({ error: 'Error interno del servidor' });
}

module.exports = errorHandler;     