class CancionServicio {
  constructor(cancionRepositorio) {
    if (!cancionRepositorio) {
      throw new Error('CancionServicio requiere un repositorio');
    }
    this.cancionRepositorio = cancionRepositorio;
  }

  _error(mensaje, status, name = 'ErrorDominio') {
    const err = new Error(mensaje);
    err.status = status;
    err.name = name;
    return err;
  }

  _validarDatos(datos, esCreacion = true) {
    if (!datos || typeof datos !== 'object') {
      throw this._error('Datos inválidos', 400, 'ValidationError');
    }

    const camposTexto = ['titulo', 'artista', 'genero'];
    for (const campo of camposTexto) {
      const valor = datos[campo];
      if (esCreacion && (valor === undefined || valor === null || String(valor).trim() === '')) {
        throw this._error(`Falta el campo ${campo}`, 400, 'ValidationError');
      }
      if (valor !== undefined && String(valor).trim() === '') {
        throw this._error(`El campo ${campo} no puede estar vacío`, 400, 'ValidationError');
      }
    }

    if (esCreacion && (datos.anio === undefined || datos.anio === null || datos.anio === '')) {
      throw this._error('Falta el campo año', 400, 'ValidationError');
    }

    if (datos.anio !== undefined && datos.anio !== null && datos.anio !== '') {
      const anio = Number(datos.anio);
      if (!Number.isInteger(anio) || anio < 1000 || anio > 9999) {
        throw this._error('El campo año debe ser válido', 400, 'ValidationError');
      }
    }
  }

  async listar() {
    return this.cancionRepositorio.obtenerTodasLasCanciones();
  }

  async obtenerPorId(id) {
    const cancion = await this.cancionRepositorio.obtenerCancionPorId(id);
    if (!cancion) {
      throw this._error('Canción no encontrada', 404, 'NotFoundError');
    }
    return cancion;
  }
  
  async crear(datos) {
    this._validarDatos(datos, true);
        const payload = {
      titulo: String(datos.titulo).trim(),
      artista: String(datos.artista).trim(),
      genero: String(datos.genero).trim(),
      anio: Number(datos.anio),
      src: datos.src ? String(datos.src).trim() : ''
    };
    return this.cancionRepositorio.crearCancion(payload);
  }

  async actualizar(id, datos) {
    this._validarDatos(datos, false);
    const payload = {};
    if (datos.titulo !== undefined) payload.titulo = String(datos.titulo).trim();
    if (datos.artista !== undefined) payload.artista = String(datos.artista).trim();
    if (datos.genero !== undefined) payload.genero = String(datos.genero).trim();
    if (datos.anio !== undefined && datos.anio !== '') payload.anio = Number(datos.anio);
    if (datos.src !== undefined) payload.src = String(datos.src).trim();

    const actualizada = await this.cancionRepositorio.actualizar(id, payload);
    if (!actualizada) {
      throw this._error('Canción no encontrada', 404, 'NotFoundError');
    }
    return actualizada;
  }

  async eliminar(id) {
    const eliminada = await this.cancionRepositorio.eliminar(id);
    if (!eliminada) {
      throw this._error('Canción no encontrada', 404, 'NotFoundError');
    }
    return eliminada;
  }
}

module.exports = CancionServicio;